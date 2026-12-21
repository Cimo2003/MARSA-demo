// The logo intro on someone's first visit to the landing page.
//
// It has to be decided before the page paints, or returning visitors would see the splash
// flash up and vanish. So a small script in <head> (INTRO_SCRIPT, added by the [lang] layout)
// decides and keeps the state on <html data-intro>; globals.css does the rest:
//   "play"  the white splash covers the page while the logo plays, and the hero waits
//   "out"   the logo sails to its place in the header while the cover clears
//   "landing" the last moments of that flight: the hero's entrance starts under it
//   "fade"  fallback when there is no header logo to land on: the splash just fades
//   (none)  nothing to show; the header logo is visible again
// Header and splash logos share one box (components/brand/geometry.ts), so the flight is a
// plain move + scale from one rectangle to the other and lands exactly. On landing the dot
// bobs once (html[data-intro-landed]). Scrolling is held during the intro and the flight so
// the header does not change shape under the logo.
// It plays once per browser, never with reduced motion or in a tab opened in the background.
// Add ?intro to the URL to play it again (for demos); /reset also forgets it.

/** localStorage key set once the intro has played. */
export const INTRO_KEY = 'marsa.intro';

/** How long the splash stays after the logo starts: the logo takes ~1.6 s, then a short hold. */
const HOLD_MS = 1850;
/** The flight to the header. The cover clears in globals.css within this time. */
const FLY_MS = 820;
/** The hero's entrance starts this long before the logo lands, once the logo is clear of it. */
const RISE_LEAD_MS = 260;
/** Fallback fade; matches globals.css. */
const FADE_MS = 450;
/** If the logo never starts animating (a broken stylesheet), the page is not left covered. */
const SAFETY_MS = 4000;

export const INTRO_SCRIPT = `(function(){try{
var d=document.documentElement,l=location,k=${JSON.stringify(INTRO_KEY)};
if(!/^\\/(en|fr|ar)\\/?$/.test(l.pathname))return;
var force=/[?&]intro(=|&|$)/.test(l.search);
if(!force&&localStorage.getItem(k))return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.visibilityState!=='visible')return;
localStorage.setItem(k,'1');
d.setAttribute('data-intro','play');
var skip=['pointerdown','keydown','wheel','touchstart'],t,ended,over;
var keys={' ':1,PageDown:1,PageUp:1,ArrowDown:1,ArrowUp:1,Home:1,End:1};
function hold(e){if(!over&&(e.type!=='keydown'||keys[e.key]))e.preventDefault()}
['wheel','touchmove','keydown'].forEach(function(e){addEventListener(e,hold,{passive:false})});
function end(){if(over)return;over=1;d.removeAttribute('data-intro');
['wheel','touchmove','keydown'].forEach(function(e){removeEventListener(e,hold,{passive:false})});
d.setAttribute('data-intro-landed','');setTimeout(function(){d.removeAttribute('data-intro-landed')},900)}
function out(){if(ended)return;ended=1;clearTimeout(t);
skip.forEach(function(e){removeEventListener(e,out,true)});removeEventListener('animationstart',go,true);
var s=document.querySelector('.intro-splash-logo'),g=document.querySelector('[data-intro-target]'),a,b;
if(s&&g&&s.animate){a=s.getBoundingClientRect();b=g.getBoundingClientRect()}
if(a&&b&&a.width>0&&b.width>0){d.setAttribute('data-intro','out');
var f=s.animate([{transform:'translate(0px,0px) scale(1)'},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale('+(b.width/a.width)+')'}],
{duration:${FLY_MS},easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'});
setTimeout(function(){if(!over)d.setAttribute('data-intro','landing')},${FLY_MS - RISE_LEAD_MS});
f.onfinish=end;setTimeout(end,${FLY_MS + 400})}
else{d.setAttribute('data-intro','fade');setTimeout(end,${FADE_MS})}}
function go(e){if(e.target&&e.target.closest&&e.target.closest('.intro-splash')){
removeEventListener('animationstart',go,true);clearTimeout(t);t=setTimeout(out,${HOLD_MS})}}
t=setTimeout(out,${SAFETY_MS});
addEventListener('animationstart',go,true);
skip.forEach(function(e){addEventListener(e,out,{capture:true,passive:true})});
}catch(e){}})();`;
