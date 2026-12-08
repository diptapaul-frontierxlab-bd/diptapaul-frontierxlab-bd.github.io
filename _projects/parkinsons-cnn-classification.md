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

  <section class="rd-content-section">
    <span class="rd-section-index">01 / RESEARCH OBJECTIVE</span>
    <h2>Research objective</h2>
    <p>The experiment evaluates a CNN-based image classifier for two classes: <strong>Normal</strong> and <strong>Parkinson’s</strong>. The recorded dataset contains 831 images, with a larger Normal class than Parkinson’s class.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">02 / DATASET</span>
    <h2>Dataset summary</h2>
    <div class="rd-data-table-wrap"><table class="rd-data-table"><thead><tr><th>Class</th><th>Number of images</th></tr></thead><tbody><tr><td>Normal</td><td>610</td></tr><tr><td>Parkinson’s</td><td>221</td></tr><tr><th>Total</th><th>831</th></tr></tbody></table></div>
    <p>The dataset source, image acquisition protocol, image dimensions, subject-level grouping and train/validation/test split counts are not included in the available project record. These details must be supplied to make the experiment reproducible and to assess possible subject-level leakage.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">03 / EXPERIMENTAL WORKFLOW</span>
    <h2>Experimental workflow</h2>
    <p>The recorded work used a CNN image-classification workflow and CPU-based training. The available project notes confirm the dataset class counts and final evaluation metrics, but do not provide enough detail to reconstruct the exact network.</p>
    <p>A complete methods section should specify the CNN architecture, input resolution, image normalization, augmentation, optimizer, learning rate, batch size, number of epochs, model-selection rule and class-to-label mapping. The train/validation/test split should be stated explicitly.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">04 / REPORTED RESULTS</span>
    <h2>Reported test results</h2>
    <div class="rd-data-table-wrap"><table class="rd-data-table"><thead><tr><th>Metric</th><th>Reported result</th></tr></thead><tbody>
      <tr><td>Test loss</td><td>0.4019</td></tr><tr><td>Accuracy</td><td>76.80%</td></tr><tr><td>Precision</td><td>53.23%</td></tr><tr><td>Sensitivity (recall)</td><td>100.00%</td></tr><tr><td>Specificity</td><td>68.48%</td></tr><tr><td>F1-score</td><td>69.47%</td></tr><tr><td>MCC</td><td>0.6037</td></tr><tr><td>ROC-AUC</td><td>0.9681</td></tr>
    </tbody></table></div>
    <div class="rd-callout"><strong>Important interpretation</strong><p>The reported sensitivity of 100% and specificity of 68.48% indicate an asymmetric operating profile: all positive cases in the evaluated test set were reportedly detected, while a notable proportion of negative cases were classified as positive. This is a model-evaluation result, not evidence of clinical diagnostic readiness.</p></div>
    <p>The ROC-AUC of 0.9681 suggests strong ranking discrimination in the reported evaluation. It should not be interpreted in isolation: the class imbalance, test-set size, split design, threshold selection and possible patient-level overlap all affect how reliably the result generalizes.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">05 / ANALYSIS</span>
    <h2>Analysis</h2>
    <p>The dataset is imbalanced, with 610 Normal images compared with 221 Parkinson’s images. Accuracy alone therefore does not fully describe model behavior. Reporting precision, sensitivity, specificity, F1-score and MCC provides a more informative view of the classifier's errors and class-wise performance.</p>
    <p>The precision value of 53.23% alongside 100% sensitivity suggests that positive predictions included false positives under the reported threshold. A confusion matrix and threshold analysis would help make this trade-off transparent.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">06 / LIMITATIONS</span>
    <h2>Limitations and information to add</h2>
    <ul class="rd-action-list">
      <li>Add the dataset's exact public source, citation and license.</li>
      <li>Report subject/patient-level split methodology and per-split class counts.</li>
      <li>Document the CNN architecture and all training hyperparameters.</li>
      <li>Include the confusion matrix, ROC curve and precision-recall curve.</li>
      <li>Report confidence intervals or repeated-run variability where available.</li>
      <li>Clarify the positive class and classification threshold used for metrics.</li>
      <li>Evaluate external data before making generalization claims.</li>
    </ul>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">07 / FUTURE WORK</span>
    <h2>Future work</h2>
    <p>The next stage should prioritize leakage-safe subject-level validation, class-aware threshold selection, calibration, external validation and comparison with simpler baselines. Any future clinical use would require independent clinical validation and appropriate governance.</p>
  </section>

  <section class="rd-content-section">
    <span class="rd-section-index">08 / REPRODUCIBILITY</span>
    <h2>Reproducibility</h2>
    <p>The recorded implementation was trained on CPU. The exact code, dataset citation, model architecture and split files have not yet been linked to this page.</p>
  </section>

  <nav class="rd-study-nav" aria-label="Previous and next research studies">
    <a class="rd-study-prev" href="{{ '/research/cognitive-digital-twin-urban-mobility/' | relative_url }}"><span>← PREVIOUS STUDY</span><strong>Cognitive Digital Twin · Urban Mobility</strong></a>
    <a class="rd-study-next" href="{{ '/research/intelligent-robotic-patient-monitoring/' | relative_url }}"><span>NEXT STUDY →</span><strong>Intelligent Robotic Patient Monitoring</strong></a>
  </nav>
  <p class="rd-back"><a href="{{ '/research/' | relative_url }}">← Research overview</a> <a href="mailto:pauldiptaofficial@gmail.com">Discuss this research ↗</a></p>
</div>
