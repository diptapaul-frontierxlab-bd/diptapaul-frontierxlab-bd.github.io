---
layout: single
title: "Adaptive Fuzzy Model Predictive Control for Autonomous Lane Keeping"
permalink: /research/adaptive-fuzzy-mpc-lane-keeping/
author_profile: false
---

<div class="research-detail">
  <div class="rd-update-strip"><span><i></i><strong>ONGOING RESEARCH DOSSIER</strong> · Architecture and reported simulation results</span><span>MATLAB / SIMULINK</span></div>
  <p class="rd-kicker">RESEARCH CASE STUDY · AUTONOMOUS SYSTEMS · ADAPTIVE CONTROL</p>
  <p class="rd-lead">This study presents an adaptive fuzzy model predictive control (AFMPC) architecture for autonomous lane keeping. The design combines reference-activity-aware tracking weights, fuzzy adaptation of the steering-rate penalty using estimated road friction and lateral tracking error, and a friction-dependent dynamic bicycle model. A constrained MPC optimizer calculates steering commands, while lateral error, lateral velocity, heading error and yaw rate provide feedback.</p>

  <figure class="rd-figure">
    <img src="{{ '/assets/images/research/afmpc-workflow.svg' | relative_url }}" alt="AFMPC architecture based on the supplied research diagram: reference activity calculation, adaptive Q weight, fuzzy steering-rate weight, friction-dependent bicycle model, constrained MPC optimization, steering actuator and vehicle feedback." loading="lazy">
    <figcaption>Figure 1. AFMPC control architecture redrawn from the supplied research diagram. It shows the reference-activity pathway, fuzzy friction-aware steering adaptation, predictive vehicle model, constrained optimization and closed-loop feedback.</figcaption>
  </figure>

  <div class="rd-tags"><span>Adaptive control</span><span>Fuzzy inference</span><span>Model predictive control</span><span>Dynamic bicycle model</span><span>MATLAB / Simulink</span></div>

  ## 1. Research objective

  The objective is to investigate an adaptive lane-keeping controller that responds to both the activity of the desired reference path and changes in estimated road friction. The architecture adjusts the MPC tracking penalty and steering-rate penalty rather than relying on one fixed set of weights for every simulated driving condition.

  ## 2. Methodology represented in the diagram

  1. **Reference activity calculation:** the desired lateral path and heading rates are combined as r_act = |ẏ_ref| + |ψ̇_ref|. The activity measure is normalized as A_ref = r_act / (r_act + A_th), with A_ref between 0 and 1.
  2. **Reference-activity-aware Q adaptation:** the activity measure scales the MPC tracking-weight matrix Q(k), whose diagonal terms represent lateral error, heading error and yaw-rate penalties.
  3. **Fuzzy steering-rate weight adaptation:** estimated friction μ̂ and lateral tracking error e_y are supplied to a Mamdani fuzzy inference system. Its output is the adaptive steering-rate weight W_s, within the design range shown in the diagram.
  4. **Friction-dependent dynamic bicycle model:** front and rear cornering stiffness are adjusted as C_f = μ̂ C_f0 and C_r = μ̂ C_r0. The state vector is x = [e_y, v_y, e_ψ, r]ᵀ, representing lateral tracking error, lateral velocity, heading error and yaw rate.
  5. **Constrained MPC optimization and feedback:** the optimizer minimizes weighted tracking error and steering-rate effort, subject to steering-angle and steering-rate constraints. The optimal steering command is applied through the actuator, and vehicle measurements are fed back into the model and controller.

  <div class="rd-callout"><strong>Architecture summary</strong><p>Reference-path activity adapts the tracking priorities; road friction and lateral error adapt the steering-rate penalty; the friction-dependent bicycle model predicts vehicle motion; constrained MPC computes the steering input; and measured vehicle states close the loop.</p></div>

  ## 3. Reported simulation results

  ### AFMPC across road conditions

  | Road condition | Reported RMSE |
  |---|---:|
  | Dry | 0.1459 |
  | Wet | 0.1661 |
  | Slippery | 0.1728 |

  ### Controller comparison

  | Controller | Reported RMSE |
  |---|---:|
  | PID | 0.2150 |
  | Conventional MPC | 0.1680 |
  | AFMPC | 0.1460 |

  <p class="rd-caption">Lower RMSE indicates lower tracking error in the reported comparison. The RMSE unit and exact aggregation protocol are not specified in the current project record.</p>

  The reported comparison shows a lower RMSE for AFMPC than for the PID and conventional MPC baselines. Within the AFMPC road-condition results, RMSE increases from dry to wet and slippery conditions. These results are limited to the reported simulation evaluation.

  ## 4. Interpretation and limitations

  The architecture provides a structured way to adapt tracking and steering-rate penalties to reference-path activity and estimated friction. The available record does not yet specify the numerical vehicle parameter set, sampling interval, MPC prediction and control horizons, fuzzy membership functions, rule base, solver configuration or repeated-run variability. The reported simulation metrics alone do not establish real-vehicle safety, robustness or generalization.

  ## 5. Next research steps

  - Document the vehicle parameters, sampling time, MPC horizons and constraint values.
  - Publish the fuzzy membership functions, rule base and adaptation parameters.
  - Define the RMSE unit, error signal and evaluation interval.
  - Add matched-condition plots and repeated-run sensitivity analysis, if available.
  - Evaluate sensor noise, actuator delay and friction-estimation error.
  - Consider hardware-in-the-loop validation before any real-world deployment claims.

  <p class="rd-back"><a href="{{ '/research/' | relative_url }}">← Back to research overview</a> <a href="mailto:pauldiptaofficial@gmail.com">Discuss this research ↗</a></p>
</div>
