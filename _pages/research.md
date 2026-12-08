---
layout: single
title: "Research"
permalink: /research/
classes: dp-section-page
author_profile: false
---

<div class="dp-research-overview">
  <div class="dp-research-kicker">RESEARCH OVERVIEW · CONTROL SYSTEMS &amp; INTELLIGENT ENGINEERING</div>
  <h2>From research questions to engineering evidence.</h2>
  <p class="dp-research-intro">My research explores data-driven and intelligent methods for real-world engineering challenges, with current work spanning adaptive autonomous control, biomedical intelligence, machine learning, robotics and connected systems.</p>

  <section class="dp-research-feature">
    <div class="dp-research-feature-head">
      <span>FEATURED STUDY / 01</span>
      <span>ONGOING RESEARCH · MATLAB / SIMULINK</span>
    </div>
    <h3>Adaptive Fuzzy Model Predictive Control for Autonomous Lane Keeping</h3>
    <p class="dp-research-summary">This study develops an adaptive lane-keeping control architecture in which reference-path activity adjusts the MPC tracking weights, while a fuzzy inference system adapts the steering-rate penalty using estimated road friction and lateral tracking error. A friction-dependent dynamic bicycle model represents vehicle response, and constrained MPC optimization computes the steering command.</p>

    <figure class="dp-research-diagram">
      <img src="{{ '/assets/images/research/afmpc-workflow.svg' | relative_url }}" alt="AFMPC architecture: reference activity calculation, adaptive Q weighting, fuzzy steering-rate weight adaptation, friction-dependent bicycle model, constrained MPC optimization, steering actuator and vehicle feedback." loading="lazy">
      <figcaption>Figure 1. Adaptive fuzzy MPC architecture, redrawn from the supplied research diagram. Arrows distinguish signal flow, adaptive weighting, fuzzy-inference output and feedback.</figcaption>
    </figure>

    <p class="dp-research-summary">In this framework, reference-path activity adjusts the MPC tracking priorities, while estimated road friction and lateral error guide fuzzy adaptation of the steering-rate penalty. A friction-aware vehicle model predicts motion, and constrained MPC generates steering commands using feedback from the vehicle states.</p>

  </section>

  <section class="dp-research-directions">
    <div class="dp-research-kicker">RESEARCH DIRECTIONS</div>
    <h3>Connected themes across intelligent engineering</h3>
    <div class="dp-research-theme-grid">
      <article><strong>Healthcare AI &amp; Medical Imaging</strong><p>Machine learning and explainable methods for image-based screening, prediction and clinical decision support.</p></article>
      <article><strong>Autonomous Systems &amp; Robotics</strong><p>Adaptive control, intelligent robotic systems, UAV applications and simulation-driven autonomy.</p></article>
      <article><strong>AI, RAG &amp; Explainable Learning</strong><p>Evidence-grounded retrieval, interpretable machine learning and reliable AI-assisted analysis.</p></article>
      <article><strong>IoT &amp; Smart Energy</strong><p>Connected sensing, embedded intelligence, renewable energy and data-driven monitoring.</p></article>
    </div>
  </section>
</div>
