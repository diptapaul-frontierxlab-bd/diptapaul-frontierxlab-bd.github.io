---
layout: single
title: "Contact"
permalink: /contact/
classes: dp-section-page
author_profile: false
---

<div class="dp-contact-page">
  <header class="dp-contact-heading">
    <span class="dp-contact-kicker">CONTACT</span>
    <h1>Contact</h1>
    <p>For research collaboration, academic inquiries or speaking invitations.</p>
  </header>

  <div class="dp-contact-layout">
    <section class="dp-contact-details" aria-labelledby="dp-contact-get-in-touch">
      <h2 id="dp-contact-get-in-touch">Get in touch</h2>
      <dl class="dp-contact-meta">
        <div><dt>Email</dt><dd><a href="mailto:pauldiptaofficial@gmail.com">pauldiptaofficial@gmail.com</a></dd></div>
        <div><dt>Affiliation</dt><dd>Electrical &amp; Electronic Engineering<br>American International University–Bangladesh (AIUB)</dd></div>
      </dl>

      <h3 class="dp-contact-subhead">ACADEMIC PROFILES</h3>
      <nav class="dp-contact-links" aria-label="Academic profiles">
        <a href="https://scholar.google.com/citations?user=BWGkojYAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar <span>↗</span></a>
        <a href="https://orcid.org/0009-0001-2693-8449" target="_blank" rel="noopener">ORCID <span>↗</span></a>
        <a href="https://www.researchgate.net/profile/Dipta-Paul-2?ev=hdr_xprf" target="_blank" rel="noopener">ResearchGate <span>↗</span></a>
        <a href="https://www.linkedin.com/in/dipta-paul/" target="_blank" rel="noopener">LinkedIn <span>↗</span></a>
        <a href="https://github.com/diptapaul-frontierxlab-bd" target="_blank" rel="noopener">GitHub <span>↗</span></a>
      </nav>
    </section>

    <section class="dp-contact-form-card" aria-labelledby="dp-contact-form-title">
      <h2 id="dp-contact-form-title">Send a message</h2>
      <form id="dp-contact-form">
        <div class="dp-contact-fields">
          <label>Name<input type="text" name="name" autocomplete="name" required></label>
          <label>Email<input type="email" name="email" autocomplete="email" required></label>
        </div>
        <label>Subject <span>(optional)</span><input type="text" name="subject"></label>
        <label>Message<textarea name="message" rows="7" required></textarea></label>
        <button type="submit">Send message</button>
        <p class="dp-contact-form-note" id="dp-contact-form-note" aria-live="polite">Your email app will open with your message ready to send.</p>
      </form>
    </section>
  </div>
</div>

<script>
(function(){
  var form=document.getElementById('dp-contact-form');
  if(!form || form.dataset.ready) return;
  form.dataset.ready='1';
  form.addEventListener('submit',function(event){
    event.preventDefault();
    if(!form.reportValidity()) return;
    var data=new FormData(form);
    var name=String(data.get('name')||'').trim();
    var email=String(data.get('email')||'').trim();
    var subject=String(data.get('subject')||'').trim() || 'Portfolio enquiry from '+name;
    var message=String(data.get('message')||'').trim();
    var body='Name: '+name+'\nEmail: '+email+'\n\n'+message;
    var note=document.getElementById('dp-contact-form-note');
    note.textContent='Opening your email app… If it does not open, email pauldiptaofficial@gmail.com directly.';
    window.location.href='mailto:pauldiptaofficial@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
})();
</script>
