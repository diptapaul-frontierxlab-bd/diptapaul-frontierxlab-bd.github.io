---
layout: single
title: "Adaptive Fuzzy Model Predictive Control for Autonomous Lane Keeping"
permalink: /research/adaptive-fuzzy-mpc-lane-keeping/
author_profile: false
---

<div class="research-detail" markdown="1">
  <div class="rd-update-strip"><span><i></i><strong>ONGOING RESEARCH DOSSIER</strong> · CONTINUOUSLY UPDATED</span><span>MATLAB / SIMULINK</span></div>
  <p class="rd-kicker">RESEARCH CASE STUDY · AUTONOMOUS SYSTEMS · ADAPTIVE CONTROL</p>
  <p class="rd-lead">This study presents an adaptive fuzzy model predictive control (AFMPC) architecture for autonomous lane keeping. The design combines reference-activity-aware tracking weights, fuzzy adaptation of the steering-rate penalty using estimated road friction and lateral tracking error, and a friction-dependent dynamic bicycle model. A constrained MPC optimizer calculates steering commands, while lateral error, lateral velocity, heading error and yaw rate provide feedback.</p>

  <section class="rd-visual-summary" aria-label="AFMPC workflow summary">
    <div class="rd-visual-copy"><span>THE IDEA · AT A GLANCE</span><h2>Adapt steering control as the road and path change.</h2><p>Reference-path activity and estimated friction adjust the controller weights; predictive optimization then calculates steering commands using vehicle-state feedback.</p></div>
    <div class="rd-flow"><div class="rd-flow-step"><span>01</span><strong>Reference path</strong><small>Measure path activity</small></div><div class="rd-flow-step"><span>02</span><strong>Fuzzy adaptation</strong><small>Use friction and lateral error</small></div><div class="rd-flow-step"><span>03</span><strong>Predict + optimize</strong><small>Constrained MPC steering</small></div><div class="rd-flow-step"><span>04</span><strong>Vehicle feedback</strong><small>Update states continuously</small></div></div>
    <p class="rd-visual-note">Closed-loop control concept · simulation results are reported below</p>
  </section>

  <figure class="rd-figure">
    <img src="{{ '/assets/images/research/afmpc-workflow.svg' | relative_url }}" alt="AFMPC architecture based on the supplied research diagram: reference activity calculation, adaptive Q weight, fuzzy steering-rate weight, friction-dependent bicycle model, constrained MPC optimization, steering actuator and vehicle feedback." loading="lazy">
    <figcaption>Figure 1. AFMPC control architecture redrawn from the supplied research diagram. It shows the reference-activity pathway, fuzzy friction-aware steering adaptation, predictive vehicle model, constrained optimization and closed-loop feedback.</figcaption>
  </figure>

  <div class="rd-tags"><span>Adaptive control</span><span>Fuzzy inference</span><span>Model predictive control</span><span>Dynamic bicycle model</span><span>MATLAB / Simulink</span></div>

  <section class="rd-project-overview">
    <div class="rd-section-heading"><span>01 / RESEARCH OBJECTIVE</span><h2>Adaptive lane keeping under changing conditions</h2></div>
    <p>The objective is to investigate an adaptive lane-keeping controller that responds to both desired reference-path activity and changes in estimated road friction. Rather than using fixed weights, the architecture adapts the MPC tracking penalty and steering-rate penalty across simulated driving conditions.</p>

    <div class="rd-section-heading"><span>02 / CONTROL METHODOLOGY</span><h2>How the adaptive controller works</h2></div>
    <div class="rd-overview-grid">
      <article><span class="rd-step">01</span><h3>Reference activity</h3><p>Reference lateral-path and heading rates are combined as r_act = |ẏ_ref| + |ψ̇_ref|, then normalized as A_ref = r_act / (r_act + A_th), producing an activity value between 0 and 1.</p></article>
      <article><span class="rd-step">02</span><h3>Adaptive tracking weights</h3><p>The reference activity scales Q(k), whose diagonal terms penalize lateral error, heading error and yaw-rate error. This changes tracking priorities with reference-path activity.</p></article>
      <article><span class="rd-step">03</span><h3>Fuzzy steering-rate adaptation</h3><p>Estimated road friction μ̂ and lateral tracking error e_y enter a Mamdani fuzzy inference system. Its output is the adaptive steering-rate weight W_s, within the design range shown in the architecture diagram.</p></article>
      <article><span class="rd-step">04</span><h3>Friction-dependent vehicle model</h3><p>Front and rear cornering stiffness are adjusted as C_f = μ̂ C_f0 and C_r = μ̂ C_r0. The state vector x = [e_y, v_y, e_ψ, r]ᵀ represents lateral tracking error, lateral velocity, heading error and yaw rate.</p></article>
      <article><span class="rd-step">05</span><h3>Constrained MPC and feedback</h3><p>The optimizer minimizes weighted tracking error and steering-rate effort under steering-angle and steering-rate constraints. The actuator applies the optimal steering command, while measured vehicle states close the feedback loop.</p></article>
    </div>

    <div class="rd-callout"><strong>Architecture summary</strong><p>Reference-path activity adapts tracking priorities; estimated friction and lateral error adapt the steering-rate penalty; a friction-dependent bicycle model predicts vehicle motion; and constrained MPC computes steering input in a closed feedback loop.</p></div>

    <div class="rd-section-heading"><span>03 / SIMULATION RESULTS</span><h2>Reported tracking performance</h2></div>
    <div class="rd-metric-grid">
      <div class="rd-metric"><strong>0.1459</strong><span>Dry road RMSE</span></div>
      <div class="rd-metric"><strong>0.1661</strong><span>Wet road RMSE</span></div>
      <div class="rd-metric"><strong>0.1728</strong><span>Slippery road RMSE</span></div>
    </div>
    <h3>Controller comparison</h3>
    <div class="rd-metric-grid">
      <div class="rd-metric"><strong>0.2150</strong><span>PID RMSE</span></div>
      <div class="rd-metric"><strong>0.1680</strong><span>Conventional MPC RMSE</span></div>
      <div class="rd-metric"><strong>0.1460</strong><span>AFMPC RMSE</span></div>
    </div>
    <p class="rd-caption">Lower RMSE indicates lower tracking error in the reported comparison. The RMSE unit and exact aggregation protocol are not specified in the current project record.</p>
    <p>The reported comparison shows a lower RMSE for AFMPC than for the PID and conventional MPC baselines. Within the AFMPC road-condition results, RMSE increases from dry to wet and slippery conditions. These findings are limited to the reported simulation evaluation.</p>

    <div class="rd-section-heading"><span>04 / INTERPRETATION</span><h2>What the results establish—and what remains open</h2></div>
    <p>The architecture provides a structured way to adapt tracking and steering-rate penalties to reference-path activity and estimated friction. The available project record does not yet specify the numerical vehicle parameter set, sampling interval, MPC prediction and control horizons, fuzzy membership functions, rule base, solver configuration or repeated-run variability. The reported simulation metrics alone do not establish real-vehicle safety, robustness or generalization.</p>

    <div class="rd-section-heading"><span>05 / NEXT STEPS</span><h2>Further validation and reporting</h2></div>
    <ul>
      <li>Document vehicle parameters, sampling time, MPC horizons and constraint values.</li>
      <li>Publish fuzzy membership functions, the rule base and adaptation parameters.</li>
      <li>Define the RMSE unit, error signal and evaluation interval.</li>
      <li>Add matched-condition plots and repeated-run sensitivity analysis, if available.</li>
      <li>Evaluate sensor noise, actuator delay and friction-estimation error.</li>
      <li>Consider hardware-in-the-loop validation before making real-world deployment claims.</li>
    </ul>
  </section>

  <nav class="rd-study-nav" aria-label="Previous and next research studies">
    <a class="rd-study-prev rd-study-disabled" aria-disabled="true"><span>← PREVIOUS STUDY</span><strong>First study in this collection</strong></a>
    <a class="rd-study-next" href="{{ '/research/cognitive-digital-twin-urban-mobility/' | relative_url }}"><span>NEXT STUDY →</span><strong>Cognitive Digital Twin · Urban Mobility</strong></a>
  </nav>
  <p class="rd-back"><a href="{{ '/research/' | relative_url }}">← Research overview</a> <a href="mailto:pauldiptaofficial@gmail.com">Discuss this research ↗</a></p>
</div>
