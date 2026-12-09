---
layout: single
title: "Gallery"
permalink: /gallery/
classes: dp-section-page
author_profile: false
---

<div class="dp-section-shell dp-gallery-page">
  <h1 class="dp-gallery-heading">Gallery</h1>
  <p class="dp-gallery-intro">Selected research, academic recognition, peer-review contributions and project highlights.</p>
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
        <div class="dp-reviewer-monogram">DP</div>
        <span class="dp-reviewer-spark dp-spark-one">✦</span>
        <span class="dp-reviewer-spark dp-spark-two">✧</span>
        <span class="dp-reviewer-label">PEER REVIEWER</span>
      </div>
      <div class="dp-gallery-card-content">
        <div class="dp-gallery-kicker">REVIEWER PROFILE · RSIS INTERNATIONAL</div>
        <h2>Research & Peer-Review Profile</h2>
        <p class="dp-gallery-journal">International Journal of Research and Innovation in Social Science (IJRISS)</p>
        <p>Explore the reviewer profile, professional biography, research interests and listed reviewing experience on RSIS International.</p>
        <a class="dp-gallery-action" href="https://rsis.international/reviewers/dipta-paul/" target="_blank" rel="noopener">View RSIS reviewer profile <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  </section>
</div>

<style>
.dp-gallery-page{overflow:hidden}
.dp-gallery-heading{animation:dpGalleryRise .7s cubic-bezier(.2,.75,.25,1) both}
.dp-gallery-intro{animation:dpGalleryRise .8s .08s both}
.dp-gallery-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:1.5rem;margin:2rem 0}
.dp-gallery-card{position:relative;overflow:hidden;border:1px solid rgba(127,127,127,.28);border-radius:18px;background:var(--global-card-background-color,rgba(127,127,127,.045));box-shadow:0 12px 36px rgba(0,0,0,.07);animation:dpGalleryRise .8s .12s both;transition:transform .35s ease,box-shadow .35s ease,border-color .35s ease}
.dp-gallery-card:hover{transform:translateY(-7px);box-shadow:0 22px 48px rgba(0,0,0,.14);border-color:rgba(100,160,230,.65)}
.dp-gallery-image-link{display:block;background:rgba(127,127,127,.08);padding:clamp(.65rem,2vw,1.25rem);text-align:center}
.dp-gallery-image-link img{display:block;width:100%;height:auto;max-height:680px;object-fit:contain;margin:0 auto;border-radius:5px;transition:transform .55s cubic-bezier(.2,.75,.25,1),filter .4s ease}
.dp-gallery-certificate:hover .dp-gallery-image-link img{transform:scale(1.018);filter:saturate(1.05)}
.dp-gallery-card-content{padding:1.25rem clamp(1rem,3vw,1.75rem) 1.5rem}
.dp-gallery-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:750;opacity:.72}
.dp-gallery-card-content h2{margin:.55rem 0 .35rem;font-size:clamp(1.25rem,3vw,1.7rem)}
.dp-gallery-journal{font-weight:650;margin:.2rem 0 .65rem}
.dp-gallery-card-content p{margin-bottom:.65rem}
.dp-gallery-action{display:inline-flex;align-items:center;gap:.45rem;margin-top:.35rem;font-weight:750;text-decoration:none;transition:gap .25s ease,color .25s ease}
.dp-gallery-action:hover{gap:.75rem;text-decoration:none}
.dp-reviewer-visual{position:relative;min-height:245px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,rgba(65,130,220,.25),transparent 58%),linear-gradient(135deg,rgba(22,35,64,.98),rgba(10,15,29,.98));color:#fff}
.dp-reviewer-monogram{z-index:2;display:grid;place-items:center;width:104px;height:104px;border:1px solid rgba(255,255,255,.55);border-radius:50%;font-size:2rem;font-weight:800;letter-spacing:.08em;background:rgba(255,255,255,.09);box-shadow:0 0 42px rgba(90,160,255,.28);backdrop-filter:blur(8px);animation:dpReviewerPulse 4s ease-in-out infinite}
.dp-reviewer-orbit{position:absolute;width:205px;height:205px;border:1px solid rgba(145,190,255,.38);border-radius:50%;animation:dpReviewerSpin 16s linear infinite}
.dp-orbit-two{width:280px;height:280px;border-style:dashed;animation-duration:28s;animation-direction:reverse}
.dp-reviewer-label{position:absolute;bottom:20px;font-size:.68rem;letter-spacing:.28em;font-weight:750;color:rgba(255,255,255,.72)}
.dp-reviewer-spark{position:absolute;color:#b9d8ff;font-size:1.5rem;animation:dpSpark 3s ease-in-out infinite}
.dp-spark-one{top:22%;left:27%}.dp-spark-two{right:25%;bottom:24%;animation-delay:1.2s}
.dp-gallery-reviewer .dp-gallery-card-content{background:linear-gradient(120deg,rgba(70,125,210,.07),transparent 65%)}
@keyframes dpGalleryRise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes dpReviewerSpin{to{transform:rotate(360deg)}}
@keyframes dpReviewerPulse{0%,100%{transform:scale(1);box-shadow:0 0 28px rgba(90,160,255,.2)}50%{transform:scale(1.06);box-shadow:0 0 55px rgba(90,160,255,.48)}}
@keyframes dpSpark{0%,100%{opacity:.35;transform:scale(.8) rotate(0)}50%{opacity:1;transform:scale(1.25) rotate(20deg)}}
@media(min-width:900px){.dp-gallery-card{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(260px,.75fr);align-items:center}.dp-gallery-card-content{padding:2rem}.dp-gallery-reviewer{grid-template-columns:minmax(260px,.85fr) minmax(0,1.15fr)}.dp-gallery-reviewer .dp-gallery-card-content{padding:2rem}}
@media(hover:none){.dp-gallery-card:hover{transform:none}.dp-gallery-card:hover .dp-gallery-image-link img{transform:none}}
@media(prefers-reduced-motion:reduce){.dp-gallery-page *, .dp-gallery-page *::before,.dp-gallery-page *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
</style>
