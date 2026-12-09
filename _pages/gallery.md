---
layout: single
title: "Gallery"
permalink: /gallery/
classes: dp-section-page
author_profile: false
---

<div class="dp-section-shell">
  <div class="dp-section-index">PORTFOLIO SECTION / 08</div>
  <h1>Gallery</h1>
  <p>Selected research, academic recognition, laboratory and project highlights.</p>
  <div class="dp-section-rule"><span></span></div>

  <section class="dp-gallery-grid" aria-label="Academic and research gallery">
    <article class="dp-gallery-card">
      <a class="dp-gallery-image-link" href="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}" target="_blank" rel="noopener" aria-label="Open full-size Certificate of Reviewing">
        <img
          src="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}"
          alt="Certificate of Reviewing awarded to Dipta Paul by the Journal of Electronic Science and Technology for one review in October 2026"
          loading="lazy"
        >
      </a>
      <div class="dp-gallery-card-content">
        <div class="dp-gallery-kicker">ACADEMIC RECOGNITION · OCTOBER 2026</div>
        <h2>Certificate of Reviewing</h2>
        <p class="dp-gallery-journal">Journal of Electronic Science and Technology · Elsevier</p>
        <p>Recognised for contributing one peer review to the journal in October 2026.</p>
        <a class="dp-gallery-open" href="{{ '/assets/images/Certificate_JNLEST_Recognised_page-0001.jpg' | relative_url }}" target="_blank" rel="noopener">View certificate <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  </section>
</div>

<style>
.dp-gallery-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:1.5rem;margin:2rem 0}
.dp-gallery-card{overflow:hidden;border:1px solid rgba(127,127,127,.28);border-radius:16px;background:var(--global-card-background-color,rgba(127,127,127,.045));box-shadow:0 12px 36px rgba(0,0,0,.07)}
.dp-gallery-image-link{display:block;background:rgba(127,127,127,.08);padding:clamp(.65rem,2vw,1.25rem);text-align:center}
.dp-gallery-image-link img{display:block;width:100%;height:auto;max-height:680px;object-fit:contain;margin:0 auto;border-radius:5px}
.dp-gallery-card-content{padding:1.25rem clamp(1rem,3vw,1.75rem) 1.5rem}
.dp-gallery-kicker{font-size:.72rem;letter-spacing:.12em;font-weight:700;opacity:.72}
.dp-gallery-card-content h2{margin:.55rem 0 .35rem;font-size:clamp(1.25rem,3vw,1.7rem)}
.dp-gallery-journal{font-weight:650;margin:.2rem 0 .65rem}
.dp-gallery-card-content p{margin-bottom:.65rem}
.dp-gallery-open{display:inline-block;margin-top:.35rem;font-weight:700;text-decoration:none}
.dp-gallery-open:hover{text-decoration:underline}
@media(min-width:900px){.dp-gallery-card{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(260px,.75fr);align-items:center}.dp-gallery-card-content{padding:2rem}}
</style>
