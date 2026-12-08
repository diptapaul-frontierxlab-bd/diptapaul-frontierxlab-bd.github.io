---
layout: single
title: "Contact"
permalink: /contact/
classes: dp-section-page
author_profile: false
---

<div class="dp-contact-page">
  <header class="dp-contact-heading">
    <span class="dp-contact-kicker">CONTACT / COLLABORATE</span>
    <h1>Let’s connect.</h1>
    <p>For research collaboration, academic inquiries, project discussions or speaking invitations.</p>
  </header>

  <div class="dp-contact-layout">
    <section class="dp-contact-details" aria-labelledby="dp-contact-get-in-touch">
      <h2 id="dp-contact-get-in-touch">Get in touch</h2>
      <dl class="dp-contact-meta">
        <div>
          <dt>Email</dt>
          <dd><a href="mailto:pauldiptaofficial@gmail.com">pauldiptaofficial@gmail.com</a></dd>
        </div>
        <div>
          <dt>Affiliation</dt>
          <dd>Electrical &amp; Electronic Engineering<br>American International University–Bangladesh (AIUB)</dd>
        </div>
      </dl>

      <h3 class="dp-contact-subhead">ACADEMIC &amp; PROFESSIONAL PROFILES</h3>
      <nav class="dp-contact-links" aria-label="Academic and professional profiles">
        <a href="https://scholar.google.com/citations?user=BWGkojYAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar <span>↗</span></a>
        <a href="https://orcid.org/0009-0001-2693-8449" target="_blank" rel="noopener">ORCID <span>↗</span></a>
        <a href="https://www.researchgate.net/profile/Dipta-Paul-2?ev=hdr_xprf" target="_blank" rel="noopener">ResearchGate <span>↗</span></a>
        <a href="https://www.linkedin.com/in/dipta-paul/" target="_blank" rel="noopener">LinkedIn <span>↗</span></a>
        <a href="https://github.com/diptapaul-frontierxlab-bd" target="_blank" rel="noopener">GitHub <span>↗</span></a>
      </nav>
    </section>

    <section class="dp-contact-form-card" aria-labelledby="dp-contact-form-title">
      <h2 id="dp-contact-form-title">Send a message</h2>
      <form id="dp-contact-form" action="https://formsubmit.co/pauldiptaofficial@gmail.com" method="POST">
        <input type="hidden" name="_next" value="https://diptapaul-frontierxlab-bd.github.io/contact/?sent=1">
        <input type="hidden" name="_subject" value="New message from Dipta Paul's portfolio">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_url" value="https://diptapaul-frontierxlab-bd.github.io/contact/">
        <div class="dp-contact-fields">
          <label>Name
            <input type="text" name="name" autocomplete="name" placeholder="Your name" maxlength="120" required>
          </label>
          <label>Email
            <input type="email" name="email" autocomplete="email" placeholder="you@example.com" maxlength="180" required>
          </label>
        </div>
        <label>Subject <span>(optional)</span>
          <input type="text" name="subject" placeholder="What would you like to discuss?" maxlength="180">
        </label>
        <label>Message
          <textarea name="message" rows="7" placeholder="Write your message here..." maxlength="6000" required></textarea>
        </label>
        <label class="dp-contact-honeypot" aria-hidden="true">Leave this field empty
          <input type="text" name="_honey" tabindex="-1" autocomplete="off">
        </label>
        <button id="dp-contact-submit" type="submit">Send message <span aria-hidden="true">↗</span></button>
        <p class="dp-contact-form-note" id="dp-contact-form-note" role="status" aria-live="polite">Your message will be sent to my inbox. You will return to this page after submitting.</p>
      </form>/form>
    </section>
  </div>
</div>

<script>
(function(){
  var params=new URLSearchParams(window.location.search);
  var note=document.getElementById('dp-contact-form-note');
  var form=document.getElementById('dp-contact-form');
  if(params.get('sent')==='1' && note){
    note.className='dp-contact-form-note is-success';
    note.textContent='Your message has been submitted. Thank you for reaching out — I will get back to you by email.';
    if(form) form.reset();
    window.history.replaceState({},document.title,window.location.pathname);
  }
})();
</script>
