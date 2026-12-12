/**
 * Inline script for the root layout. The home hero's intro animations start
 * paused (data-hero-wait on .pd-hero__stage, see brand.css) so they never
 * play while the web fonts swap in, which made the headline jump. Once the
 * document is parsed and its fonts have loaded (at most ~1.5s), this starts
 * them all together. It does not wait for React: the animations are
 * transform / opacity only, so they stay smooth while the page hydrates.
 * HeroStage does the same on client-side navigation to the home page.
 */
export const HERO_FAILSAFE_SCRIPT = `(function(){var d=0;function go(){if(d)return;d=1;requestAnimationFrame(function(){requestAnimationFrame(function(){var s=document.querySelectorAll("[data-hero-wait]");for(var i=0;i<s.length;i++)s[i].removeAttribute("data-hero-wait")})})}function ready(){setTimeout(go,1500);requestAnimationFrame(function(){if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go()})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready);else ready()})()`;
