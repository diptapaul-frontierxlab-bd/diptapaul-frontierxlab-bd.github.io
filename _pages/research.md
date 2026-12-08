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

    <h4>How the architecture works</h4>
    <div class="dp-research-steps">
      <article><span>01</span><div><strong>Reference activity calculation</strong><p>Changes in the desired lateral path and heading are combined into a reference-activity measure, which scales the MPC tracking-weight matrix Q(k).</p></div></article>
      <article><span>02</span><div><strong>Fuzzy steering-rate adaptation</strong><p>Estimated road friction (μ̂) and lateral tracking error (ey) enter a Mamdani fuzzy inference system to produce the adaptive steering-rate weight Ws.</p></div></article>
      <article><span>03</span><div><strong>Friction-dependent vehicle model</strong><p>The dynamic bicycle model adjusts front and rear cornering stiffness with estimated friction and predicts the states ey, vy, eψ and yaw rate r.</p></div></article>
      <article><span>04</span><div><strong>Constrained MPC and feedback</strong><p>The optimizer balances path-tracking error and steering-rate effort subject to steering-angle and steering-rate constraints. The steering actuator applies the command, and vehicle measurements close the feedback loop.</p></div></article>
    </div>

    <div class="dp-research-results">
      <div><span>AFMPC · DRY ROAD</span><strong>0.1459</strong><small>Reported RMSE</small></div>
      <div><span>AFMPC · WET ROAD</span><strong>0.1661</strong><small>Reported RMSE</small></div>
      <div><span>AFMPC · SLIPPERY ROAD</span><strong>0.1728</strong><small>Reported RMSE</small></div>
    </div>
    <p class="dp-research-note">The reported controller comparison gives RMSE values of 0.2150 for PID, 0.1680 for conventional MPC and 0.1460 for AFMPC. These are simulation results; they do not establish real-vehicle performance or safety.</p>
    <a class="dp-research-link" href="{{ '/research/adaptive-fuzzy-mpc-lane-keeping/' | relative_url }}">Read the full AFMPC research case study ↗</a>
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
