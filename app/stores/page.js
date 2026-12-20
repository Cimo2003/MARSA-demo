'use client';
// Generated from design/StorePicker.dc.html by scripts/convert-design.mjs. Edit the design file and re-run `npm run convert`.
/* eslint-disable */
import { Fragment } from 'react';
import { DCLogic, useDC, A } from '@/components/dc';
import { Demo } from '@/lib/demo';

const CSS = "\nbody{margin:0;background:#F6F7FB}\n.m *{box-sizing:border-box}.m :focus-visible{outline:2px solid #2F5BFF;outline-offset:3px}\n.sc{transition:border-color .15s,box-shadow .15s,transform .15s}.sc:hover{border-color:#2F5BFF !important;box-shadow:0 14px 30px -18px rgb(11 21 51 / .35)}\n.sc:hover .flip{stroke:#2F5BFF}.add:hover{border-color:#2F5BFF !important;background:#F3F6FF !important}\n.ghost:hover{color:#0B1533 !important}.lsw button:hover{color:#0B1533 !important}[dir=rtl] .flip{transform:scaleX(-1)}\n.dots{background-image:radial-gradient(#D3DAEA 1px,transparent 1.3px);background-size:16px 16px}\n[lang=ar],[lang=ar] *{letter-spacing:0 !important}.m .wm{letter-spacing:.1em !important}.m[lang=ar] h1{line-height:1.3 !important}\n@media (max-width:560px){.sc{flex-wrap:wrap;row-gap:12px}.sc > .flip{display:none}.scr{order:3;width:100%;flex-direction:row !important;justify-content:space-between;align-items:center !important;padding-top:12px;border-top:1px solid #EEF1FA}}\n@media (prefers-reduced-motion:reduce){.sc{transition:none}}\n";

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { pl: 'en' };
  }
  renderVals() {
    // PLACEHOLDER: the store address domain is not decided yet. Change it here.
    const DOMAIN = '.marsa.dz';
    const P = this.state.pl, PI = { en: 0, fr: 1, ar: 2 }[P];
    const C = {
      langAria: ['Page language', 'Langue de la page', 'لغة الصفحة'],
      h1: ['Welcome back, Lina. Which store?', 'Content de vous revoir, Lina. Quelle boutique ?', 'مرحبًا بعودتك يا لينا. أيّ متجر؟'],
      lede: ['Each store has its own products, orders, customers and plan.', 'Chaque boutique a ses propres produits, commandes, clients et formule.', 'لكل متجر منتجاته وطلباته وزبائنه وباقته.'],
      count: ['{n} of 5 stores', '{n} boutiques sur 5', '{n} من 5 متاجر'],
      open: ['Open', 'Ouverte', 'مفتوح'], checking: ['Payment being checked', 'Paiement en vérification', 'الدفع قيد التحقق'], noPlan: ['No plan yet', 'Pas encore de formule', 'بدون باقة بعد'],
      pickPlan: ['Pick a plan', 'Choisir une formule', 'اختر باقة'],
      lastOpened: ['Last opened', 'Dernière utilisée', 'آخر متجر فتحته'],
      add: ['Add a store', 'Ajouter une boutique', 'أضف متجرًا'], addS: ['Set up a new store with its own plan.', 'Créez une nouvelle boutique avec sa propre formule.', 'أنشئ متجرًا جديدًا بباقته الخاصة.'],
      full: ['You have 5 stores, the most one account can have.', 'Vous avez 5 boutiques, le maximum pour un compte.', 'لديك 5 متاجر، وهو الحد الأقصى للحساب الواحد.'],
      logout: ['Log out', 'Se déconnecter', 'تسجيل الخروج'],
      remember: ['Next time, open my last store directly', 'La prochaine fois, ouvrir directement ma dernière boutique', 'في المرة القادمة افتح آخر متجر مباشرة']
    };
    const c = {};
    for (const k in C) c[k] = PI === 1 ? C[k][1].replace(/ ([?!:;»])/g, '\u202f$1') : C[k][PI];
    Demo.personalize(c, null);
    const PLANGS = [{ code: 'en', short: 'EN', name: 'English' }, { code: 'ar', short: 'ع', name: 'العربية' }, { code: 'fr', short: 'FR', name: 'Français' }];
    const PLAN = { growth: ['Growth', 'Growth', 'النمو'], starter: ['Starter', 'Starter', 'البداية'] };
    const ST = Demo.stores(PLAN, PI, [
      { name: 'Atelier Lina', slug: 'atelier-lina', ini: 'AL', tint: '#0B1533', plan: PLAN.growth[PI], status: 'open', last: true },
      { name: 'Lina Beauté', slug: 'lina-beaute', ini: 'LB', tint: '#2F5BFF', plan: PLAN.starter[PI], status: 'checking' },
      { name: 'Maison Lina', slug: 'maison-lina', ini: 'ML', tint: '#5B6787', plan: '', status: 'noplan' }
    ]);
    const stores = ST.map((s) => ({
      ...s, addr: s.slug + DOMAIN, isLast: !!s.last, hasPlan: !!s.plan,
      stText: { open: c.open, checking: c.checking, noplan: c.noPlan }[s.status],
      stColor: { open: '#1F8A4C', checking: '#B26A00', noplan: '#5B6787' }[s.status],
      stBg: { open: '#E8F5EE', checking: '#FFF4E0', noplan: '#EEF1FA' }[s.status],
      needsPlan: s.status === 'noplan',
      href: s.status === 'noplan' ? '/plan?store=' + s.slug : '#'
    }));
    const canAdd = ST.length < 5;
    return {
      c, pl: P, pdir: P === 'ar' ? 'rtl' : 'ltr', plh: P === 'ar' ? '1.75' : '1.5',
      pageLangs: PLANGS.map((x) => ({ ...x, pressed: x.code === P ? 'true' : 'false', bg: x.code === P ? '#FFFFFF' : 'transparent', fg: x.code === P ? '#0B1533' : '#5B6787', sh: x.code === P ? '0 1px 3px rgb(11 21 51 / .15)' : 'none', pick: () => this.setState({ pl: x.code }) })),
      stores, canAdd, isFull: !canAdd, countText: c.count.replace('{n}', ST.length)
    };
  }
}

export default function Page() {
  const V = useDC(Component, "MARSA: choose a store");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {" "}{" "}<div className="m dots" dir={V.pdir} lang={V.pl} style={{fontFamily: "'Alexandria', 'Noto Kufi Arabic', system-ui, sans-serif", color: "#0B1533", backgroundColor: "#F6F7FB", WebkitFontSmoothing: "antialiased", fontSize: "17px", lineHeight: V.plh, minHeight: "100vh", display: "flex", flexDirection: "column"}}>{" "}<header style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "14px clamp(20px, 3vw, 40px)", background: "#FFFFFF", borderBottom: "1px solid #E3E7F1"}}>{" "}<span style={{display: "inline-flex", alignItems: "center", gap: "12px"}}><svg viewBox="18 64 220 122" width="40" height="22" aria-hidden="true"><path fill="#0B1533" d="M146.87 72.71C148.86 69.26 152.54 67.13 156.53 67.13C160.52 67.13 164.21 69.26 166.2 72.71L208.73 146.37C200.89 150.37 195.52 158.53 195.52 167.93C195.52 170.41 195.89 172.8 196.58 175.05H95.84C94.18 175.05 92.64 174.16 91.81 172.72C90.98 171.29 90.98 169.51 91.81 168.07ZM76.16 72.71C78.15 69.26 81.84 67.13 85.83 67.13C89.82 67.13 93.5 69.26 95.5 72.71L115.81 107.9L77.04 175.05H25.13C23.47 175.05 21.93 174.16 21.1 172.72C20.27 171.29 20.27 169.51 21.1 168.07Z"></path><circle cx="219.7" cy="167.93" r="15.8" fill="#2F5BFF"></circle></svg><span className="wm" style={{fontWeight: "500", letterSpacing: "0.1em", fontSize: "17px"}}>{"MARSA"}</span></span>{" "}<div style={{display: "flex", alignItems: "center", gap: "14px"}}>{" "}<div className="lsw" role="group" aria-label={V.c.langAria} style={{display: "flex", gap: "2px", padding: "3px", borderRadius: "10px", background: "#EEF1FA"}}>{(V.pageLangs || []).map((l, _i0) => (<Fragment key={_i0}><button type="button" onClick={l.pick} aria-pressed={l.pressed} aria-label={l.name} style={{font: "inherit", fontSize: "14px", fontWeight: "500", minWidth: "40px", minHeight: "34px", padding: "0 10px", border: "0", borderRadius: "8px", cursor: "pointer", background: l.bg, color: l.fg, boxShadow: l.sh}}>{l.short}</button></Fragment>))}</div>{" "}<span title={Demo.fullName()} style={{width: "36px", height: "36px", borderRadius: "50%", background: "#0B1533", color: "#FFFFFF", display: "grid", placeItems: "center", fontSize: "13.5px", fontWeight: "500"}}>{Demo.initials()}</span>{" "}</div>{" "}</header>{" "}<main style={{flex: "1", display: "flex", justifyContent: "center", padding: "clamp(36px, 7vw, 96px) 20px"}}>{" "}<div style={{width: "100%", maxWidth: "620px", display: "flex", flexDirection: "column", gap: "28px"}}>{" "}<div style={{display: "flex", flexDirection: "column", gap: "10px"}}>{" "}<h1 style={{margin: "0", fontSize: "clamp(30px, 2.8vw, 40px)", fontWeight: "600", letterSpacing: "-0.03em", lineHeight: "1.15"}}>{V.c.h1}</h1>{" "}<p style={{margin: "0", color: "#5B6787"}}>{V.c.lede}</p>{" "}</div>{" "}<div style={{display: "flex", flexDirection: "column", gap: "10px"}}>{" "}<span style={{fontSize: "14px", color: "#5B6787"}}>{V.countText}</span>{" "}{(V.stores || []).map((s, _i1) => (<Fragment key={_i1}><A className="sc" href={s.href} style={{display: "flex", alignItems: "center", gap: "16px", padding: "18px 20px", borderRadius: "14px", background: "#FFFFFF", border: "1px solid #E3E7F1", color: "#0B1533", textDecoration: "none"}}>{" "}<span aria-hidden="true" style={{width: "48px", height: "48px", borderRadius: "12px", background: s.tint, color: "#FFFFFF", display: "grid", placeItems: "center", fontWeight: "600", fontSize: "16px", letterSpacing: "0.02em", flex: "none"}}>{s.ini}</span>{" "}<span style={{flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px"}}>{" "}<span style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap"}}><span style={{fontWeight: "600", fontSize: "18px"}}>{s.name}</span>{(s.isLast) ? (<><span style={{fontSize: "12.5px", color: "#5B6787", padding: "2px 8px", borderRadius: "6px", background: "#EEF1FA"}}>{V.c.lastOpened}</span></>) : null}</span>{" "}<span dir="ltr" style={{fontSize: "14px", color: "#5B6787", alignSelf: "flex-start", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>{s.addr}</span>{" "}</span>{" "}<span className="scr" style={{display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", textAlign: "end"}}>{" "}<span style={{display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "500", color: s.stColor, background: s.stBg, padding: "3px 10px", borderRadius: "999px", whiteSpace: "nowrap"}}><span style={{width: "6px", height: "6px", borderRadius: "50%", background: s.stColor}}></span>{s.stText}</span>{" "}{(s.hasPlan) ? (<><span style={{fontSize: "13.5px", color: "#5B6787"}}>{s.plan}</span></>) : null}{" "}{(s.needsPlan) ? (<><span style={{fontSize: "13.5px", color: "#2F5BFF", fontWeight: "500"}}>{V.c.pickPlan}</span></>) : null}{" "}</span><svg className="flip" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9AA4BF" strokeWidth="2" aria-hidden="true" style={{flex: "none"}}><path d="M9 5l7 7-7 7"></path></svg></A></Fragment>))}{" "}{(V.canAdd) ? (<><A className="add" href="/store-setup" style={{display: "flex", alignItems: "center", gap: "16px", padding: "18px 20px", borderRadius: "14px", border: "1.5px dashed #B7C0D6", background: "transparent", color: "#0B1533", textDecoration: "none"}}>{" "}<span aria-hidden="true" style={{width: "48px", height: "48px", borderRadius: "12px", background: "#EEF1FA", display: "grid", placeItems: "center", flex: "none"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F5BFF" strokeWidth="2.2"><path d="M12 5v14M5 12h14"></path></svg></span>{" "}<span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px"}}><span style={{fontWeight: "600", fontSize: "18px", color: "#2F5BFF"}}>{V.c.add}</span><span style={{fontSize: "14px", color: "#5B6787"}}>{V.c.addS}</span></span></A></>) : null}{" "}{(V.isFull) ? (<><p style={{margin: "0", padding: "14px 16px", borderRadius: "12px", background: "#EEF1FA", fontSize: "14.5px", color: "#33405F"}}>{V.c.full}</p></>) : null}{" "}</div>{" "}<div style={{display: "flex", justifyContent: "center"}}><A className="ghost" href="/signin" onClick={Demo.signOut} style={{fontSize: "15px", color: "#5B6787", textDecoration: "none", padding: "8px 12px"}}>{V.c.logout}</A></div>{" "}</div>{" "}</main>{" "}</div>{" "}
    </>
  );
}
