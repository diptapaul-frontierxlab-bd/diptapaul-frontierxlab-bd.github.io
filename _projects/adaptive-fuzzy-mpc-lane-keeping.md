---
layout: single
title: "Adaptive Fuzzy Model Predictive Control for Autonomous Lane Keeping"
permalink: /research/adaptive-fuzzy-mpc-lane-keeping/
author_profile: false
---

<div class="research-detail">
  <div class="rd-update-strip"><span><i></i><strong>ONGOING RESEARCH DOSSIER</strong> · ধাপে ধাপে আপডেট হচ্ছে</span><span>VERIFIED DETAILS ONLY</span></div>

  <p class="rd-kicker">RESEARCH CASE STUDY · AUTONOMOUS SYSTEMS · MATLAB / SIMULINK</p>
  <p class="rd-lead">A simulation study of adaptive fuzzy model predictive control (AFMPC) for autonomous lane keeping, with evaluation across changing road-friction conditions and comparison against conventional PID and MPC controllers.</p>

  <figure class="rd-figure">
    <img src="{{ '/assets/images/research/afmpc-workflow.svg' | relative_url }}" alt="Conceptual AFMPC lane-keeping workflow showing scenario inputs, vehicle simulation, adaptive fuzzy MPC, steering response, feedback and baseline comparison." loading="lazy">
    <figcaption>Figure 1. Conceptual AFMPC methodology and evaluation workflow. This schematic summarizes the documented project components; it is not a measured simulation output.</figcaption>
  </figure>

  <div class="rd-tags"><span>Adaptive control</span><span>Fuzzy logic</span><span>Model predictive control</span><span>Vehicle dynamics</span></div>

  ## 1. Research objective

  The project investigates whether an adaptive fuzzy MPC strategy can improve lane-keeping tracking performance relative to conventional PID and MPC controllers. The evaluation considers three road conditions—dry, wet and slippery—to examine how the controller performs as the simulated driving environment changes.

  ## 2. Methodology

  The reported workflow is organized around the following stages:

  1. **Vehicle and lane-keeping simulation:** establish the autonomous lane-keeping simulation environment in MATLAB.
  2. **Baseline controllers:** evaluate PID and conventional MPC as comparison methods.
  3. **Adaptive fuzzy MPC:** implement the AFMPC controller and evaluate its tracking response.
  4. **Road-condition evaluation:** assess the AFMPC response under dry, wet and slippery conditions.
  5. **Quantitative comparison:** compare the reported root mean square error (RMSE) values across controllers and conditions.

  <div class="rd-callout"><strong>Implementation scope</strong><p>The recorded project environment is MATLAB simulation. The exact vehicle parameter set, prediction/control horizons, fuzzy membership functions, rule base, solver settings and sampling interval have not yet been added to this public case study.</p></div>

  ## 3. Reported results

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

  <p class="rd-caption">Lower RMSE indicates lower tracking error for the reported evaluation. The RMSE unit and the precise aggregation protocol were not specified in the available project record.</p>

  The reported controller comparison places AFMPC below the PID and conventional MPC RMSE values. The road-condition results also show an increase in RMSE from dry to wet and slippery conditions, indicating that the more challenging simulated surfaces remain harder tracking cases.

  ## 4. Interpretation

  The recorded results support the use of AFMPC as a promising simulation-level lane-keeping controller in this comparison. They do not, by themselves, establish real-vehicle safety or generalization to all road surfaces, vehicle platforms or operating speeds.

  ## 5. Limitations and information to add

  - Define the RMSE unit, error signal and evaluation interval.
  - Report the vehicle model, tire/road assumptions and controller sampling time.
  - Document the MPC prediction and control horizons and constraints.
  - Include the fuzzy inputs, membership functions, rule base and adaptation mechanism.
  - Provide repeated-run or statistical variability analysis, if performed.
  - Add the simulation figures, MATLAB scripts and a reproducible parameter file.

  ## 6. Future work

  A stronger next evaluation would include matched simulation conditions for all controllers, sensitivity analysis across friction coefficients, steering constraints, actuator delay and sensor noise, followed by hardware-in-the-loop testing before any real-world claims.

  ## 7. Reproducibility

  <p>MATLAB is the recorded simulation environment. Source code, exact model parameters and publication/DOI metadata have not yet been linked to this page.</p>

  <p class="rd-back"><a href="{{ '/projects/' | relative_url }}">← Back to project archive</a> <a href="mailto:pauldiptaofficial@gmail.com">Discuss this project ↗</a></p>
</div>
