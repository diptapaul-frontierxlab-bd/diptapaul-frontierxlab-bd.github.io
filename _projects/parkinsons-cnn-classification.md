---
layout: single
title: "CNN-Based Parkinson’s Disease Image Classification"
permalink: /research/parkinsons-cnn-classification/
author_profile: false
---

<div class="research-detail" markdown="1">
  <div class="rd-update-strip"><span><i></i><strong>RESEARCH DOSSIER</strong> · CONTINUOUSLY UPDATED</span><span>VERIFIED DETAILS ONLY</span></div>

  <p class="rd-kicker">RESEARCH CASE STUDY · BIOMEDICAL AI · IMAGE CLASSIFICATION</p>
  <p class="rd-lead">A pilot CNN-based image-classification experiment for distinguishing Normal and Parkinson’s classes, with evaluation using class-sensitive metrics as well as ROC-AUC.</p>

  <section class="rd-visual-summary" aria-label="CNN classification workflow">
    <div class="rd-visual-copy"><span>THE IDEA · AT A GLANCE</span><h2>Train an image classifier and inspect more than accuracy.</h2><p>The pilot workflow uses labelled images to train a CNN, predicts the two recorded classes, and evaluates its behavior with sensitivity, specificity, F1, MCC and ROC-AUC.</p></div>
    <div class="rd-flow"><div class="rd-flow-step"><span>01</span><strong>Image dataset</strong><small>Normal and Parkinson’s labels</small></div><div class="rd-flow-step"><span>02</span><strong>CNN training</strong><small>Learn image features</small></div><div class="rd-flow-step"><span>03</span><strong>Classify</strong><small>Predict the image class</small></div><div class="rd-flow-step"><span>04</span><strong>Evaluate</strong><small>Review class-wise metrics</small></div></div>
    <p class="rd-visual-note">Pilot image-classification workflow · not a clinically validated diagnostic tool</p>
  </section>

  <div class="rd-tags"><span>Convolutional neural network</span><span>Medical AI</span><span>Binary classification</span><span>Model evaluation</span></div>

  ## 1. Research objective

  The experiment evaluates a CNN-based image classifier for two classes: **Normal** and **Parkinson’s**. The recorded dataset contains 831 images, with a larger Normal class than Parkinson’s class.

  ## 2. Dataset summary

  | Class | Number of images |
  |---|---:|
  | Normal | 610 |
  | Parkinson’s | 221 |
  | **Total** | **831** |

  The dataset source, image acquisition protocol, image dimensions, subject-level grouping and train/validation/test split counts are not included in the available project record. These details must be supplied to make the experiment reproducible and to assess possible subject-level leakage.

  ## 3. Experimental workflow

  The recorded work used a CNN image-classification workflow and CPU-based training. The available project notes confirm the dataset class counts and final evaluation metrics, but do not provide enough detail to reconstruct the exact network.

  A complete methods section should specify the CNN architecture, input resolution, image normalization, augmentation, optimizer, learning rate, batch size, number of epochs, model-selection rule and class-to-label mapping. The train/validation/test split should be stated explicitly.

  ## 4. Reported test results

  | Metric | Reported result |
  |---|---:|
  | Test loss | 0.4019 |
  | Accuracy | 76.80% |
  | Precision | 53.23% |
  | Sensitivity (recall) | 100.00% |
  | Specificity | 68.48% |
  | F1-score | 69.47% |
  | MCC | 0.6037 |
  | ROC-AUC | 0.9681 |

  <div class="rd-callout"><strong>Important interpretation</strong><p>The reported sensitivity of 100% and specificity of 68.48% indicate an asymmetric operating profile: all positive cases in the evaluated test set were reportedly detected, while a notable proportion of negative cases were classified as positive. This is a model-evaluation result, not evidence of clinical diagnostic readiness.</p></div>

  The ROC-AUC of 0.9681 suggests strong ranking discrimination in the reported evaluation. It should not be interpreted in isolation: the class imbalance, test-set size, split design, threshold selection and possible patient-level overlap all affect how reliably the result generalizes.

  ## 5. Analysis

  The dataset is imbalanced, with 610 Normal images compared with 221 Parkinson’s images. Accuracy alone therefore does not fully describe model behavior. Reporting precision, sensitivity, specificity, F1-score and MCC provides a more informative view of the classifier's errors and class-wise performance.

  The precision value of 53.23% alongside 100% sensitivity suggests that positive predictions included false positives under the reported threshold. A confusion matrix and threshold analysis would help make this trade-off transparent.

  ## 6. Limitations and information to add

  - Add the dataset's exact public source, citation and license.
  - Report subject/patient-level split methodology and per-split class counts.
  - Document the CNN architecture and all training hyperparameters.
  - Include the confusion matrix, ROC curve and precision-recall curve.
  - Report confidence intervals or repeated-run variability where available.
  - Clarify the positive class and classification threshold used for metrics.
  - Evaluate external data before making generalization claims.

  ## 7. Future work

  The next stage should prioritize leakage-safe subject-level validation, class-aware threshold selection, calibration, external validation and comparison with simpler baselines. Any future clinical use would require independent clinical validation and appropriate governance.

  ## 8. Reproducibility

  The recorded implementation was trained on CPU. The exact code, dataset citation, model architecture and split files have not yet been linked to this page.

  <nav class="rd-study-nav" aria-label="Previous and next research studies">
    <a class="rd-study-prev" href="{{ '/research/cognitive-digital-twin-urban-mobility/' | relative_url }}"><span>← PREVIOUS STUDY</span><strong>Cognitive Digital Twin · Urban Mobility</strong></a>
    <a class="rd-study-next" href="{{ '/research/intelligent-robotic-patient-monitoring/' | relative_url }}"><span>NEXT STUDY →</span><strong>Intelligent Robotic Patient Monitoring</strong></a>
  </nav>
  <p class="rd-back"><a href="{{ '/research/' | relative_url }}">← Research overview</a> <a href="mailto:pauldiptaofficial@gmail.com">Discuss this research ↗</a></p>
</div>
