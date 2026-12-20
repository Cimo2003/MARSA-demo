// Converts the MARSA design canvas files (design/*.dc.html) into Next.js client pages.
// Each design file holds: <helmet> (fonts + CSS), the <x-dc> markup template, and a
// `class Component extends DCLogic` script with all copy (EN/FR/AR) and behaviour.
// The script is kept as-is (with small demo hooks); the template becomes JSX.
//
// Run: npm run convert
import { parseDocument } from 'htmlparser2';
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'design');

const ROUTES = {
  'Main.dc.html': '/',
  'SignUp.dc.html': '/signup',
  'SignIn.dc.html': '/signin',
  'ForgotPassword.dc.html': '/forgot-password',
  'StoreSetup.dc.html': '/store-setup',
  'PlanBilling.dc.html': '/plan',
  'StorePicker.dc.html': '/stores',
};
const OUT = {
  'Main.dc.html': 'app/page.js',
  'SignUp.dc.html': 'app/signup/page.js',
  'SignIn.dc.html': 'app/signin/page.js',
  'ForgotPassword.dc.html': 'app/forgot-password/page.js',
  'StoreSetup.dc.html': 'app/store-setup/page.js',
  'PlanBilling.dc.html': 'app/plan/page.js',
  'StorePicker.dc.html': 'app/stores/page.js',
};

const imgExt = {};
for (const f of fs.readdirSync(path.join(ROOT, 'public/img'))) imgExt[f.replace(/\.\w+$/, '')] = f;

function fixUrls(s) {
  s = s.replace(/\/_blob\/([a-f0-9]+)/g, (m, id) => (imgExt[id] ? '/img/' + imgExt[id] : m));
  for (const [k, v] of Object.entries(ROUTES)) s = s.split(k).join(v);
  return s;
}

const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', autocomplete: 'autoComplete', novalidate: 'noValidate',
  maxlength: 'maxLength', inputmode: 'inputMode', readonly: 'readOnly', crossorigin: 'crossOrigin', spellcheck: 'spellCheck',
  autocapitalize: 'autoCapitalize', charset: 'charSet', viewbox: 'viewBox', gradientunits: 'gradientUnits',
};
const EVENTS = {
  onclick: 'onClick', onchange: 'onChange', onsubmit: 'onSubmit', onpointermove: 'onPointerMove', onpointerleave: 'onPointerLeave',
  onkeydown: 'onKeyDown', oninput: 'onInput', onfocus: 'onFocus', onblur: 'onBlur', onpointerenter: 'onPointerEnter',
};
const camel = (s) => s.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
const NO_WS = new Set(['svg', 'g', 'defs', 'mask', 'radialGradient', 'linearGradient', 'ul', 'ol', 'dl', 'table', 'tr', 'tbody', 'thead', 'select', 'details']);

// {{ a.b }} -> V.a.b or loopVar.b
function expr(e, scope) {
  e = e.trim();
  if (/^(true|false|null|\d+(\.\d+)?)$/.test(e)) return e;
  const first = e.split(/[.[(]/)[0];
  return scope.has(first) || first === 'Demo' ? e : 'V.' + e;
}
const HOLE = /\{\{([^}]*)\}\}/g;
function onlyHole(s) {
  const m = s.match(/^\s*\{\{([^}]*)\}\}\s*$/);
  return m ? m[1] : null;
}
function strExpr(s, scope) {
  // a string with holes -> JS expression
  const h = onlyHole(s);
  if (h !== null) return expr(h, scope);
  if (!s.includes('{{')) return JSON.stringify(s);
  return '`' + s.replace(/[`\\$]/g, (c) => '\\' + c).replace(HOLE, (m, e) => '${' + expr(e, scope) + '}') + '`';
}

function styleObj(s, scope) {
  const parts = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  parts.push(cur);
  const props = [];
  for (const p of parts) {
    const i = p.indexOf(':');
    if (i < 0) continue;
    let k = p.slice(0, i).trim();
    const v = p.slice(i + 1).trim();
    if (!k) continue;
    if (k.startsWith('--')) k = JSON.stringify(k);
    else {
      k = k.replace(/^-(webkit|moz|ms)-/, (m, pre) => pre[0].toUpperCase() + pre.slice(1) + '-');
      k = camel(k);
    }
    props.push(`${k}: ${strExpr(v, scope)}`);
  }
  return '{{' + props.join(', ') + '}}';
}

function attrsToJsx(tag, attribs, scope) {
  const out = [];
  const hasOnChange = Object.keys(attribs).some((k) => k.toLowerCase() === 'onchange');
  for (let [k, v] of Object.entries(attribs)) {
    const lk = k.toLowerCase();
    if (lk.startsWith('hint-')) continue;
    v = fixUrls(v);
    if (lk === 'style') { out.push(`style=${styleObj(v, scope)}`); continue; }
    if (EVENTS[lk]) { const h = onlyHole(v); out.push(`${EVENTS[lk]}={${h !== null ? expr(h, scope) : 'undefined'}}`); continue; }
    let name = ATTR[lk] || k;
    if (!lk.startsWith('aria-') && !lk.startsWith('data-') && name.includes('-')) name = camel(name);
    if (name.includes(':')) name = name.replace(/:([a-z])/, (m, c) => c.toUpperCase());
    if ((tag === 'input' || tag === 'textarea') && name === 'value' && !hasOnChange) name = 'defaultValue';
    if (tag === 'input' && name === 'checked' && !hasOnChange) name = 'defaultChecked';
    if (['checked', 'disabled', 'noValidate', 'readOnly', 'open', 'required', 'selected', 'hidden', 'defaultChecked', 'multiple', 'autoFocus'].includes(name)) {
      const h = onlyHole(v);
      out.push(h !== null ? `${name}={!!(${expr(h, scope)})}` : `${name}={true}`);
      continue;
    }
    if (name === 'tabIndex' || name === 'maxLength') { const h = onlyHole(v); out.push(`${name}={${h !== null ? expr(h, scope) : Number(v)}}`); continue; }
    if (name === 'spellCheck') { out.push(`spellCheck={${v === 'true'}}`); continue; }
    if (v.includes('{{')) out.push(`${name}={${strExpr(v, scope)}}`);
    else out.push(`${name}=${JSON.stringify(v)}`);
  }
  return out.join(' ');
}

function textToJsx(t, scope, parentTag) {
  if (!t) return '';
  if (/^\s*$/.test(t)) return NO_WS.has(parentTag) ? '' : '{" "}';
  const collapsed = t.replace(/\s+/g, ' ');
  const pieces = [];
  let last = 0;
  collapsed.replace(HOLE, (m, e, idx) => {
    if (idx > last) pieces.push(JSON.stringify(collapsed.slice(last, idx)));
    pieces.push(expr(e, scope));
    last = idx + m.length;
  });
  if (last < collapsed.length) pieces.push(JSON.stringify(collapsed.slice(last)));
  return pieces.map((p) => `{${p}}`).join('');
}

const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'wbr']);
let loopId = 0;
function nodeToJsx(n, scope, parentTag) {
  if (n.type === 'text') return textToJsx(n.data, scope, parentTag);
  if (n.type === 'comment' || n.type === 'directive') return '';
  if (n.type !== 'tag' && n.type !== 'script' && n.type !== 'style') return '';
  const tag = n.name;
  const kids = () => n.children.map((c) => nodeToJsx(c, scope, tag)).join('');
  if (tag === 'sc-for') {
    const list = expr(onlyHole(n.attribs.list), scope);
    const as = n.attribs.as;
    const inner = new Set(scope); inner.add(as);
    const i = '_i' + loopId++;
    const body = n.children.map((c) => nodeToJsx(c, inner, parentTag)).join('');
    return `{(${list} || []).map((${as}, ${i}) => (<Fragment key={${i}}>${body}</Fragment>))}`;
  }
  if (tag === 'sc-if') {
    const v = expr(onlyHole(n.attribs.value), scope);
    return `{(${v}) ? (<>${n.children.map((c) => nodeToJsx(c, scope, parentTag)).join('')}</>) : null}`;
  }
  const realTag = tag === 'a' ? 'A' : tag;
  const attrs = attrsToJsx(tag, n.attribs, scope);
  const open = `<${realTag}${attrs ? ' ' + attrs : ''}`;
  if (VOID.has(tag)) return open + ' />';
  const inner = kids();
  return inner ? `${open}>${inner}</${realTag}>` : `${open}></${realTag}>`;
}

function find(n, name) {
  if (n.name === name) return n;
  for (const c of n.children || []) { const r = find(c, name); if (r) return r; }
  return null;
}

// Demo hooks injected into each script (see lib/demo.js).
function patchScript(name, s) {
  s = fixUrls(s);
  // This is a working demo, not a design preview.
  s = s.split('Design preview:').join('Demo:').split('Aperçu de design :').join('Démo :').split('معاينة تصميم:').join('عرض تجريبي:');
  if (name !== 'Main.dc.html') {
    // Personalise the sample merchant "Lina" with the signed-up user's first name.
    const store = name === 'PlanBilling.dc.html' ? 'Demo.currentStore().name' : 'null';
    s = s.replace(/(for \(const k in C\) c\[k\] = [^\n]*\n)/, `$1    Demo.personalize(c, ${store});\n`);
  }
  const rep = (a, b) => {
    if (!s.includes(a)) throw new Error(`${name}: patch anchor not found: ${a.slice(0, 60)}`);
    s = s.replace(a, b);
  };
  if (name === 'SignUp.dc.html') {
    rep("this.setState({ sent: true, verify: false }); }", "Demo.createAccount(V); this.setState({ sent: true, verify: false }); }");
  }
  if (name === 'SignIn.dc.html') {
    rep("this.setState(miss.length ? { err: miss } : { err: [], sent: true });", "if (!miss.length) Demo.signIn(id); this.setState(miss.length ? { err: miss } : { err: [], sent: true });");
  }
  if (name === 'StoreSetup.dc.html') {
    rep("const TAKEN = [", "const TAKEN = [...Demo.takenSlugs(), ");
    rep("this.setState(miss.length ? { err: miss } : { err: [], sent: true });", "if (!miss.length) Demo.addStore(name.trim(), slug); this.setState(miss.length ? { err: miss } : { err: [], sent: true });");
  }
  if (name === 'PlanBilling.dc.html') {
    rep("bName: 'Lina Haddad'", "bName: null");
    rep("const st = this.state, isCo", "const st = { ...this.state, bName: this.state.bName == null ? Demo.fullName() : this.state.bName }, isCo");
    rep("const REF = 'MARSA-ATELIER-LINA';", "const CUR = Demo.currentStore(); const REF = 'MARSA-' + CUR.slug.toUpperCase();");
    rep("storeAddr: 'atelier-lina' + DOMAIN,", "storeAddr: CUR.slug + DOMAIN,");
    rep("this.setState({ stage: 'done', err: '', bErr: [] });", "Demo.setPlan(CUR.slug, NAMES[sel][0], 'checking'); this.setState({ stage: 'done', err: '', bErr: [] });");
  }
  if (name === 'StorePicker.dc.html') {
    rep("const ST = [", "const ST = Demo.stores(PLAN, PI, [");
    rep("    ];\n    const stores", "    ]);\n    const stores");
    rep("href: s.status === 'noplan' ? '/plan' : '#'", "href: s.status === 'noplan' ? '/plan?store=' + s.slug : '#'");
  }
  return s;
}

for (const file of Object.keys(ROUTES)) {
  let html = fs.readFileSync(path.join(SRC, file), 'utf8');
  // Markup hooks: show the signed-up person and their store instead of the sample merchant.
  html = html.replace(/ title="Lina Haddad"/g, ' title="{{Demo.fullName()}}"').replace(/>LH<\/span>/g, '>{{Demo.initials()}}</span>');
  if (file === 'PlanBilling.dc.html') {
    html = html.replace('<b style="font-weight: 500">Atelier Lina</b>', '<b style="font-weight: 500">{{Demo.currentStore().name}}</b>');
    html = html.replace('class="btn" href="#"', 'class="btn" href="/stores"');
  }
  if (file === 'StorePicker.dc.html') html = html.replace('class="ghost" href="SignIn.dc.html"', 'class="ghost" href="SignIn.dc.html" onClick="{{Demo.signOut}}"');
  const scriptSrc = html.match(/<script type="text\/x-dc" data-dc-script[^>]*>([\s\S]*?)<\/script>/)[1];
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || 'MARSA';
  const doc = parseDocument(html, { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true, decodeEntities: true });
  const xdc = find(doc, 'x-dc');
  const helmet = find(xdc, 'helmet');
  const styleNode = find(helmet, 'style');
  const css = fixUrls(styleNode.children.map((c) => c.data).join(''));
  loopId = 0;
  const body = xdc.children.filter((c) => c !== helmet).map((c) => nodeToJsx(c, new Set(), 'x-dc')).join('');
  const script = patchScript(file, scriptSrc);
  const out = `'use client';
// Generated from design/${file} by scripts/convert-design.mjs. Edit the design file and re-run \`npm run convert\`.
/* eslint-disable */
import { Fragment } from 'react';
import { DCLogic, useDC, A } from '@/components/dc';
import { Demo } from '@/lib/demo';

const CSS = ${JSON.stringify(css)};

${script.trim()}

export default function Page() {
  const V = useDC(Component, ${JSON.stringify(title)});
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      ${body}
    </>
  );
}
`;
  const dest = path.join(ROOT, OUT[file]);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out);
  console.log('wrote', OUT[file], Math.round(out.length / 1024) + ' KB');
}
