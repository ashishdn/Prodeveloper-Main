/**
 * Inline script for the root layout (src/app/layout.tsx). It runs while the
 * page is parsed (before the first paint, long before hydration) and keeps
 * <html data-header="sticky"> in step with the scroll position: on desktop,
 * past 64px of scroll, the site header switches to its solid look, and back
 * only above 24px, so a scroll that settles near the line cannot flip it to
 * and fro (see the .pd_header rules in src/app/source-interactions.css).
 *
 * Reloading (or going back / forward to) a page that was scrolled: the
 * browser only restores the scroll position after the first paint, while the
 * page's JavaScript is still loading. So the last state of each page is kept
 * in sessionStorage, and on a reload / back-forward it is applied before the
 * first paint and held until the restored position arrives (at most 4s, or
 * until the visitor scrolls / taps / presses a key). Any switch that still
 * happens during the first seconds is instant (data-header-instant turns the
 * header's transitions off for two frames) rather than animated. The key
 * follows the current path, so client-side navigation stores per page.
 */
export const HEADER_STATE_SCRIPT = `(()=>{const d=document.documentElement,m=matchMedia("(min-width: 1024px)"),k=()=>"pd-header:"+location.pathname;let s,h=0,i=1;try{const v=performance.getEntriesByType("navigation")[0];if(v&&v.type!=="navigate"&&m.matches&&sessionStorage.getItem(k())==="1"){d.setAttribute("data-header","sticky");s=!0;h=1}}catch(e){}const off=()=>{i=0;h=0};["wheel","touchstart","keydown","pointerdown"].forEach(e=>addEventListener(e,off,{passive:!0,once:!0}));const u=()=>{const n=m.matches&&scrollY>(s?24:64);if(!n&&h&&performance.now()<4e3)return;h=0;if(n===s)return;s=n;try{sessionStorage.setItem(k(),n?"1":"0")}catch(e){}if(i&&performance.now()>5e3)i=0;if(i){d.setAttribute("data-header-instant","");requestAnimationFrame(()=>requestAnimationFrame(()=>d.removeAttribute("data-header-instant")))}n?d.setAttribute("data-header","sticky"):d.removeAttribute("data-header")};u();const p=()=>{u();if(performance.now()<5e3)requestAnimationFrame(p)};requestAnimationFrame(p);addEventListener("scroll",u,{passive:!0});addEventListener("resize",u);addEventListener("pageshow",u)})()`;
