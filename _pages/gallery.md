---
layout: single
title: "Gallery"
permalink: /gallery/
classes: dp-section-page
author_profile: false
---

<div class="dp-section-shell dp-gallery-page">
  <header class="dp-gallery-header">
    <div class="dp-gallery-heading-wrap">
      <span class="dp-gallery-eyebrow">RESEARCH · RECOGNITION · REVIEW</span>
      <h1 class="dp-gallery-heading">Gallery</h1>
      <p class="dp-gallery-intro">Selected research, academic recognition, peer-review contributions and project highlights.</p>
    </div>
    <div class="dp-gallery-orb" aria-hidden="true"><i></i><b></b><span></span></div>
  </header>
  <div class="dp-section-rule"><span></span></div>

  <section class="dp-gallery-grid" aria-label="Academic and research gallery">
    <article class="dp-gallery-card dp-gallery-certificate">
      <a class="dp-gallery-image-link" href="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}" target="_blank" rel="noopener" aria-label="Open full-size Certificate of Reviewing">
        <img src="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}" alt="Certificate of Reviewing awarded to Dipta Paul by the Journal of Electronic Science and Technology for one review in October 2026" loading="lazy">
      </a>
      <div class="dp-gallery-card-content">
        <div class="dp-gallery-kicker">ACADEMIC RECOGNITION · OCTOBER 2026</div>
        <h2>Certificate of Reviewing</h2>
        <p class="dp-gallery-journal">Journal of Electronic Science and Technology · Elsevier</p>
        <p>Recognised for contributing one peer review to the journal in October 2026.</p>
        <a class="dp-gallery-action" href="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}" target="_blank" rel="noopener">View certificate <span aria-hidden="true">↗</span></a>
      </div>
    </article>

    <article class="dp-gallery-card dp-gallery-reviewer">
      <div class="dp-reviewer-visual" aria-hidden="true">
        <div class="dp-reviewer-orbit dp-orbit-one"></div>
        <div class="dp-reviewer-orbit dp-orbit-two"></div>
        <div class="dp-reviewer-orbit dp-orbit-three"></div>
        <div class="dp-reviewer-monogram">DP</div>
        <span class="dp-reviewer-spark dp-spark-one">✦</span>
        <span class="dp-reviewer-spark dp-spark-two">✧</span>
        <span class="dp-reviewer-label">PEER REVIEWER</span>
      </div>
      <div class="dp-gallery-card-content">
        <div class="dp-gallery-kicker">REVIEWER PROFILE · RSIS INTERNATIONAL</div>
        <h2>Research &amp; Peer-Review Profile</h2>
        <p class="dp-gallery-journal">International Journal of Research and Innovation in Social Science (IJRISS)</p>
        <p>Explore the reviewer profile, professional biography, research interests and listed reviewing experience on RSIS International.</p>
        <a class="dp-gallery-action" href="https://rsis.international/reviewers/dipta-paul/" target="_blank" rel="noopener">View RSIS reviewer profile <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  </section>
</div>

<style>
/* Gallery-only layout correction: reclaim the theme's narrow content column. */
.dp-section-page .page{float:none!important;width:100%!important;max-width:none!important;padding-right:0!important}
.dp-section-page .page__inner-wrap{width:100%;max-width:1440px;margin-inline:auto}
.dp-section-page .page__content{max-width:none!important}
.dp-section-page .page__title{display:none!important}
.dp-gallery-page{position:relative;isolation:isolate;box-sizing:border-box;width:100%;max-width:1240px;margin:0 auto!important;padding:clamp(1rem,2.2vw,2rem)!important;overflow:hidden;border:1px solid rgba(100,190,165,.24);border-radius:20px;background:radial-gradient(ellipse at 82% 8%,rgba(56,130,125,.14),transparent 34%),linear-gradient(145deg,rgba(15,35,40,.82),rgba(8,18,24,.94));}
.dp-gallery-header{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:170px;overflow:hidden}
.dp-gallery-heading-wrap{position:relative;z-index:2;max-width:650px;padding:.35rem 0}
.dp-gallery-eyebrow{display:block;margin-bottom:.6rem;color:#70d9b2;font-size:.68rem;font-weight:800;letter-spacing:.19em}
.dp-gallery-heading{margin:0 0 .45rem!important;font-size:clamp(2.8rem,6vw,4.4rem)!important;line-height:1!important;letter-spacing:-.045em;animation:dpGalleryRise .7s both}
.dp-gallery-intro{max-width:620px;margin:.6rem 0 0!important;font-size:.98rem;line-height:1.55;opacity:.82;animation:dpGalleryRise .8s .08s both}
.dp-gallery-orb{position:absolute;right:3%;top:-115px;width:300px;height:300px;border:1px solid rgba(100,220,190,.22);border-radius:50%;animation:dpOrbDrift 12s ease-in-out infinite}
.dp-gallery-orb:before,.dp-gallery-orb:after{content:"";position:absolute;inset:24px;border:1px solid rgba(100,220,190,.15);border-radius:50%;transform:rotate(35deg) scaleX(.55)}
.dp-gallery-orb:after{inset:48px;transform:rotate(-35deg) scaleX(.7)}
.dp-gallery-orb i,.dp-gallery-orb b,.dp-gallery-orb span{position:absolute;width:7px;height:7px;border-radius:50%;background:#76e3bd;box-shadow:0 0 16px #76e3bd}
.dp-gallery-orb i{left:28px;top:75px}.dp-gallery-orb b{right:34px;bottom:72px}.dp-gallery-orb span{left:50%;bottom:12px}
.dp-section-rule{height:1px;margin:.6rem 0 1rem;background:linear-gradient(90deg,rgba(100,220,180,.55),rgba(100,220,180,.08),transparent)}
.dp-section-rule span{display:block;width:44px;height:2px;background:#70d9b2;box-shadow:0 0 14px #70d9b2}
.dp-gallery-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:.7rem;margin:.7rem 0 0}
.dp-gallery-card{position:relative;min-width:0;overflow:hidden;border:1px solid rgba(150,180,185,.2);border-radius:15px;background:linear-gradient(125deg,rgba(255,255,255,.055),rgba(255,255,255,.018));box-shadow:0 8px 24px rgba(0,0,0,.12);animation:dpGalleryRise .75s .12s both;transition:transform .35s ease,box-shadow .35s ease,border-color .35s ease}
.dp-gallery-card:hover{transform:translateY(-4px);box-shadow:0 17px 38px rgba(0,0,0,.22);border-color:rgba(112,217,178,.55)}
.dp-gallery-image-link{display:flex;align-items:center;justify-content:center;min-width:0;background:rgba(255,255,255,.035);padding:clamp(.45rem,1.1vw,.8rem);overflow:hidden}
.dp-gallery-image-link img{display:block;width:100%;height:auto;max-height:440px;object-fit:contain;margin:0 auto;border-radius:4px;transition:transform .6s cubic-bezier(.2,.75,.25,1),filter .4s ease}
.dp-gallery-certificate:hover .dp-gallery-image-link img{transform:scale(1.025);filter:saturate(1.08)}
.dp-gallery-card-content{min-width:0;padding:1.05rem clamp(.9rem,2vw,1.5rem) 1.15rem}
.dp-gallery-kicker{font-size:.68rem;line-height:1.45;letter-spacing:.11em;font-weight:800;opacity:.72}
.dp-gallery-card-content h2{margin:.45rem 0 .35rem!important;font-size:clamp(1.2rem,2.2vw,1.65rem)!important;line-height:1.2}
.dp-gallery-journal{font-weight:700;margin:.2rem 0 .5rem!important}
.dp-gallery-card-content p{margin-bottom:.5rem;line-height:1.55}
.dp-gallery-action{display:inline-flex;align-items:center;gap:.4rem;margin-top:.25rem;color:#70d9b2!important;font-weight:800;text-decoration:none;transition:gap .25s ease,text-shadow .25s ease}
.dp-gallery-action:hover{gap:.7rem;text-decoration:none;text-shadow:0 0 14px rgba(112,217,178,.55)}
.dp-reviewer-visual{position:relative;min-height:225px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,rgba(65,150,155,.27),transparent 58%),linear-gradient(135deg,#122c36,#09141f);color:#fff}
.dp-reviewer-monogram{z-index:2;display:grid;place-items:center;width:94px;height:94px;border:1px solid rgba(255,255,255,.55);border-radius:50%;font-size:1.9rem;font-weight:850;letter-spacing:.08em;background:rgba(255,255,255,.09);box-shadow:0 0 38px rgba(90,210,180,.28);backdrop-filter:blur(8px);animation:dpReviewerPulse 4s ease-in-out infinite}
.dp-reviewer-orbit{position:absolute;width:175px;height:175px;border:1px solid rgba(145,220,205,.4);border-radius:50%;animation:dpReviewerSpin 16s linear infinite}
.dp-orbit-two{width:245px;height:245px;border-style:dashed;animation-duration:26s;animation-direction:reverse}
.dp-orbit-three{width:310px;height:115px;border-color:rgba(145,220,205,.2);transform:rotate(-28deg);animation:dpReviewerSpin 22s linear infinite}
.dp-reviewer-label{position:absolute;bottom:15px;font-size:.63rem;letter-spacing:.28em;font-weight:800;color:rgba(255,255,255,.72)}
.dp-reviewer-spark{position:absolute;color:#b9f3df;font-size:1.35rem;animation:dpSpark 3s ease-in-out infinite}
.dp-spark-one{top:22%;left:27%}.dp-spark-two{right:25%;bottom:24%;animation-delay:1.2s}
.dp-gallery-reviewer .dp-gallery-card-content{background:linear-gradient(120deg,rgba(70,175,160,.07),transparent 65%)}
@keyframes dpGalleryRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes dpOrbDrift{0%,100%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(-18px,16px,0) rotate(18deg)}}
@keyframes dpReviewerSpin{to{transform:rotate(360deg)}}
@keyframes dpReviewerPulse{0%,100%{transform:scale(1);box-shadow:0 0 24px rgba(90,210,180,.2)}50%{transform:scale(1.055);box-shadow:0 0 52px rgba(90,210,180,.48)}}
@keyframes dpSpark{0%,100%{opacity:.35;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.25) rotate(20deg)}}
@media(min-width:900px){
 .dp-gallery-card{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.75fr);align-items:stretch}
 .dp-gallery-image-link{min-height:300px}
 .dp-gallery-image-link img{max-height:380px}
 .dp-gallery-card-content{display:flex;flex-direction:column;justify-content:center;padding:1.35rem 1.6rem}
 .dp-gallery-reviewer{grid-template-columns:minmax(280px,.8fr) minmax(0,1.2fr)}
 .dp-gallery-reviewer .dp-reviewer-visual{min-height:250px}
}
@media(max-width:600px){
 .dp-gallery-page{padding:.85rem!important;border-radius:14px}
 .dp-gallery-header{min-height:135px}
 .dp-gallery-orb{right:-130px;opacity:.55}
 .dp-gallery-grid{gap:.6rem}
 .dp-gallery-card{border-radius:12px}
 .dp-reviewer-visual{min-height:190px}
}
@media(hover:none){.dp-gallery-card:hover{transform:none}.dp-gallery-card:hover .dp-gallery-image-link img{transform:none}}
@media(prefers-reduced-motion:reduce){.dp-gallery-page *, .dp-gallery-page *::before,.dp-gallery-page *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}

/* Full-viewport gallery: break out of the theme's centered/narrow content column. */
body.dp-section-page .initial-content,
body.dp-section-page #main,
body.dp-section-page .page,
body.dp-section-page .page__inner-wrap,
body.dp-section-page .page__content{box-sizing:border-box}
body.dp-section-page #main{width:100%;max-width:none}
body.dp-section-page .page{float:none!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
body.dp-section-page .page__inner-wrap{position:relative;width:100vw!important;max-width:none!important;margin-left:calc(50% - 50vw)!important;padding:0 clamp(14px,4vw,64px)!important}
body.dp-section-page .page__content{width:100%;max-width:none!important;margin:0!important;padding:0!important}
body.dp-section-page .dp-gallery-page{width:100%!important;max-width:none!important;margin:0!important;padding:clamp(1rem,2vw,2rem)!important;border-radius:0 0 18px 18px}
body.dp-section-page .page__footer{max-width:none;width:100%}
@media(min-width:900px){body.dp-section-page .dp-gallery-page{min-height:calc(100vh - 66px)}}
@media(max-width:600px){body.dp-section-page .page__inner-wrap{padding-inline:12px!important}body.dp-section-page .dp-gallery-page{padding:.8rem!important}}

</style>
