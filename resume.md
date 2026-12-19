---
layout: default
title: "Curriculum Vitae"
sitemap: false
permalink: /resume/
body_class: page-standard
---

<div class="cv-actions">
  <a class="button-link" href="{{ '/assets/docs/Arunava_Nag_Resume.pdf' | relative_url }}" download><i class="fas fa-download" aria-hidden="true"></i>Download PDF</a>
</div>

<article class="cv">
  <header class="cv-head">
    <h1 class="cv-name">Arunava Nag, Ph.D.</h1>
    <p class="cv-contact">
      <span>Chicago, IL</span>
      <span>Email: <a href="mailto:arunava.nag@bsd.uchicago.edu">arunava.nag@bsd.uchicago.edu</a></span>
      <span>Phone: <a href="tel:+17754378668">775-437-8668</a></span>
      <span>Linkedin: <a href="https://www.linkedin.com/in/arunavanag" target="_blank" rel="noreferrer">arunavanag</a></span>
      <span>Github: <a href="https://github.com/arunavanag591" target="_blank" rel="noreferrer">arunavanag591</a></span>
    </p>
  </header>

  <section class="cv-section">
    <h2>Research Profile</h2>
    <p class="cv-summary">Bioinformatician with a Ph.D. in Computer Science specializing in machine learning for tissue imaging, spatial transcriptomics, and single-cell genomics. My research integrates multimodal data to investigate lupus nephritis progression, T-cell clonal expansion in ulcerative colitis, and infant T-cell development.</p>
  </section>

  <section class="cv-section">
    <h2>Research Experience</h2>

    <div class="cv-entry">
      <div class="cv-entry-head">
        <h3 class="cv-entry-title">Bioinformatician, University of Chicago</h3>
        <span class="cv-entry-date">Dec 2026 – Present</span>
      </div>
      <ul class="cv-list">
        <li>Developing disease trajectory models for lupus nephritis from biopsy measurements of tubular damage and the density of nearby immune cells.</li>
        <li>Combined H&amp;E and PAS images to distinguish proximal from distal nephron segments. The model reached 87.8% balanced accuracy on 34,823 held-out tubules with CODEX marker labels.</li>
        <li>Mapped 4.8 million RNA transcripts inside and outside tubules in six kidney sections using Xenium spatial transcriptomics and a segmentation model trained on CODEX images.</li>
        <li>Analyzing single-cell RNA and T-cell receptor (TCR) sequences to study clonal expansion in ulcerative colitis and γδ T-cell development in infants.</li>
      </ul>
    </div>

    <div class="cv-entry">
      <div class="cv-entry-head">
        <h3 class="cv-entry-title">Postdoctoral Scholar, University of Chicago</h3>
        <span class="cv-entry-date">May 2025 – Dec 2026</span>
      </div>
      <ul class="cv-list">
        <li>Built models to classify cells and segment tubules in CODEX images from 60 patients with lupus nephritis. The 125 biopsy regions included 1.57 million cells and over 71,000 tubules. The multi-view DINOv3 classifier agreed with pathologists’ cell type annotations in 93% of cases.</li>
        <li>Cut processing time per biopsy by 92% with Python workflows for segmentation, cell phenotyping and spatial analysis across five studies and 269 biopsies.</li>
      </ul>
    </div>
  </section>

  <section class="cv-section">
    <h2>Selected Publications</h2>
    <ul class="cv-list">
      <li><strong>Nag A</strong>, Ai J, Cao T, Li J, Torcasso MS, Clark MR. “TAPER-HE: Robust whole-slide registration of post-CODEX H&amp;E to same-section high-plex CODEX images.” <em>Bioinformatics</em> [Under review].</li>
      <li>Hara S, Ai J, Cao T, Torcasso M, Walsh B, <strong>Nag A</strong>, et al. “<a href="https://www.sciencedirect.com/science/article/pii/S2468024926034571" target="_blank" rel="noreferrer">Complex spatial immune cell architectures in IgG4-related tubulointerstitial nephritis</a>.” <em>Kidney International Reports</em> (2026), 107224.</li>
      <li><strong>Nag A</strong>, van Breugel F. “<a href="https://doi.org/10.1109/ACCESS.2025.3627889" target="_blank" rel="noreferrer">COSMOS: A Data-Driven Approach to Simulating Odor Encounters for Agents Moving Through Chemical Plumes of Various Scales</a>.” <em>IEEE Access</em> (2025).</li>
      <li><strong>Nag A</strong>, van Breugel F. “<a href="https://doi.org/10.1098/rsif.2024.0169" target="_blank" rel="noreferrer">Odour source distance is predictable from a time history of odour statistics for large scale outdoor plumes</a>.” <em>Journal of the Royal Society Interface</em> (2024).</li>
    </ul>
  </section>

  <section class="cv-section">
    <h2>Intellectual Property</h2>
    <ul class="cv-list">
      <li>Method to identify and quantify renal damage and immune states on routine histological sections. <strong>Approved invention disclosure</strong> | Invention ID 27-D-081</li>
    </ul>
  </section>

  <section class="cv-section">
    <h2>Additional Research Experience</h2>

    <div class="cv-entry">
      <div class="cv-entry-head">
        <h3 class="cv-entry-title">Graduate Research Assistant, University of Nevada, Reno</h3>
        <span class="cv-entry-date">Jan 2020 – May 2025</span>
      </div>
      <ul class="cv-list">
        <li>Used regression, Bayesian models and Kalman filters to estimate distance to an odor source from fluctuations in odor concentration across 15 million sensor readings.</li>
        <li>Developed and released COSMOS, an open-source Python and C++ simulator of odor encounters in chemical plumes. It uses autoregressive models, Gaussian processes and Bayesian optimization.</li>
      </ul>
    </div>
  </section>

  <section class="cv-section">
    <h2>Selected Research Projects</h2>

    <div class="cv-entry">
      <div class="cv-entry-head">
        <h3 class="cv-entry-title">4D Cell Tracking and Lineage Inference — Independent research, Biohub Kaggle challenge</h3>
        <span class="cv-entry-date">2026</span>
      </div>
      <ul class="cv-list">
        <li>Traced 98.6% of linking errors in 4D microscopy to 11.5% of tracking targets by examining cell motion, crowding and the number of possible parent cells.</li>
        <li>Tested how well transformers and image features linked cells across frames in held-out embryos. Verified the baseline score in all 49 graph optimization runs with the official scorer.</li>
      </ul>
    </div>

    <div class="cv-entry">
      <div class="cv-entry-head">
        <h3 class="cv-entry-title">Single-Cell CAR-T Response Modeling — Independent research</h3>
        <span class="cv-entry-date">2025</span>
      </div>
      <ul class="cv-list">
        <li>Predicted CAR-T response with 81% accuracy from scRNA-seq profiles of about 18,000 genes. Analyzed the data in Scanpy and tested random forests, CNNs and scGPT embeddings.</li>
        <li>Identified candidate gene pairs associated with treatment response.</li>
      </ul>
    </div>
  </section>

  <section class="cv-section">
    <h2>Education</h2>
    <ul class="cv-list cv-edu">
      <li><span><strong>Ph.D., Computer Science</strong> | University of Nevada, Reno</span><span class="cv-gpa">2025</span></li>
      <li><span><strong>M.S., Electrical Engineering</strong> | North Carolina State University</span><span class="cv-gpa">2016</span></li>
      <li><span><strong>B.E., Electronics &amp; Communication Engineering</strong> | VTU</span><span class="cv-gpa">2013</span></li>
    </ul>
  </section>

  <section class="cv-section">
    <h2>Computational Skills and Methods</h2>
    <ul class="cv-list">
      <li><strong>Single-cell analysis:</strong> Scanpy, scverse, PyDESeq2, VDJdb, IEDB, TCR repertoire and diversity analysis</li>
      <li><strong>Spatial biology:</strong> Xenium, SpatialData, CODEX (Akoya PhenoCycler), QuPath, multiplex immunofluorescence, tissue network analysis, and cross-modality image registration</li>
      <li><strong>Modeling:</strong> PyTorch, TensorFlow, scikit-learn, transformers, CNNs, Bayesian inference, Gaussian processes</li>
      <li><strong>Research software:</strong> Python, C++, NumPy, pandas, SciPy, Git, Docker, HPC, cloud computing</li>
    </ul>
  </section>
</article>
