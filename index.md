---
layout: default
title: Arunava Nag
body_class: page-home
---
<section class="band band-hero">
  <canvas id="hero-graph" class="hero-graph" aria-hidden="true"></canvas>
  <div class="band-inner hero">
    <div class="hero-text">
      <span class="eyebrow">Bioinformatician · University of Chicago</span>
      <h1 class="hero-title">Computational spatial biology, multiplex imaging, and quantitative tissue modeling.</h1>
      <p class="hero-lead">
        I am a bioinformatician at the University of Chicago specializing in machine learning for tissue imaging, spatial transcriptomics, and single-cell genomics. My work focuses on quantitative modeling of tissue architecture, cell neighborhoods, and immune microenvironment organization.
      </p>
      <p class="hero-lead">
        I build scalable analysis pipelines for cell segmentation, phenotyping, spatial network modeling, and inflammation trajectory analysis to uncover spatial biomarkers and disease-associated tissue states.
      </p>
      <p class="hero-lead">
        I am particularly interested in translating spatial data into mechanistic insights and therapeutic hypotheses in immunology and inflammatory disease. My Ph.D. research leveraged large noisy real-world datasets to develop predictive models using statistical analysis, machine learning, and deep learning methods.
      </p>
      <div class="hero-actions">
        <a class="button-link" href="{{ site.baseurl }}/publications/">View Publications</a>
        <a class="button-link" href="{{ site.baseurl }}/resume/">CV</a>
      </div>
    </div>
    <aside class="hero-aside">
      <img class="portrait" src="{{ '/assets/img/4S0A1047-2.jpg' | relative_url }}" alt="Arunava Nag" />
      <div class="badges">
        <span>CODEX</span>
        <span>Spatial Omics</span>
        <span>Immunology</span>
      </div>
    </aside>
  </div>
</section>

<section class="band band-alt">
  <div class="band-decor decor-microscope" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  </div>
  <div class="band-inner" data-reveal>
    <div class="section-heading">
      <h2>Experience</h2>
      <p>A short path through the research and engineering work that shaped this site.</p>
    </div>
    <div class="experience-list" data-timeline>
      <article class="experience-item" data-expand>
        <div class="timeline-meta"><span class="timeline-label">Now</span><span class="timeline-date">Dec 2026 – Present</span></div>
        <h3><button type="button" class="expand-toggle" aria-expanded="false">Bioinformatician, University of Chicago<span class="expand-chevron" aria-hidden="true"></span></button></h3>
        <p>Disease trajectory modeling for lupus nephritis, Xenium spatial transcriptomics, and single-cell RNA and TCR analysis of T-cell clonal expansion and development.</p>
        <div>
          <div class="expand-panel">
            <div class="expand-inner">
              <ul class="timeline-details">
              <li>Developing disease trajectory models for lupus nephritis from biopsy measurements of tubular damage and the density of nearby immune cells.</li>
              <li>Combined H&amp;E and PAS images to distinguish proximal from distal nephron segments, reaching 87.8% balanced accuracy on 34,823 held-out tubules.</li>
              <li>Mapped 4.8 million RNA transcripts inside and outside tubules in six kidney sections using Xenium spatial transcriptomics.</li>
              <li>Analyzing single-cell RNA and TCR sequences to study clonal expansion in ulcerative colitis and γδ T-cell development in infants.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
      <article class="experience-item" data-expand>
        <div class="timeline-meta"><span class="timeline-label">Postdoc</span><span class="timeline-date">May 2025 – Dec 2026</span></div>
        <h3><button type="button" class="expand-toggle" aria-expanded="false">Postdoctoral Scholar, University of Chicago<span class="expand-chevron" aria-hidden="true"></span></button></h3>
        <p>Computational spatial biology focused on multiplex imaging, tissue architecture, cell neighborhoods, and immune microenvironment modeling.</p>
        <div>
          <div class="expand-panel">
            <div class="expand-inner">
              <ul class="timeline-details">
              <li>Built models to classify cells and segment tubules in CODEX images from 60 patients with lupus nephritis: 125 biopsy regions, 1.57 million cells and over 71,000 tubules.</li>
              <li>The multi-view DINOv3 classifier agreed with pathologists’ cell type annotations in 93% of cases.</li>
              <li>Cut processing time per biopsy by 92% with Python workflows across five studies and 269 biopsies.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
      <article class="experience-item" data-expand>
        <div class="timeline-meta"><span class="timeline-label">Ph.D.</span><span class="timeline-date">Jan 2020 – May 2025</span></div>
        <h3><button type="button" class="expand-toggle" aria-expanded="false">Computer Science, University of Nevada, Reno<span class="expand-chevron" aria-hidden="true"></span></button></h3>
        <p>Developed predictive models from large noisy real-world datasets using statistical analysis, machine learning, deep learning, and physically grounded simulation.</p>
        <div>
          <div class="expand-panel">
            <div class="expand-inner">
              <ul class="timeline-details">
              <li>Used regression, Bayesian models and Kalman filters to estimate distance to an odor source across 15 million sensor readings.</li>
              <li>Developed and released COSMOS, an open-source Python and C++ simulator of odor encounters in chemical plumes.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
      <article class="experience-item" data-expand>
        <div class="timeline-meta"><span class="timeline-label">Industry</span><span class="timeline-date">Sep 2017 – Dec 2019</span></div>
        <h3><button type="button" class="expand-toggle" aria-expanded="false">Senior Research Engineer, ROS-Industrial Asia Pacific<span class="expand-chevron" aria-hidden="true"></span></button></h3>
        <p>Built industrial robotics applications spanning computer vision, autonomous navigation, machine learning, and virtual reality-enabled training systems.</p>
        <div>
          <div class="expand-panel">
            <div class="expand-inner">
              <ul class="timeline-details">
              <li>Built computer-vision, deep-learning (YOLO) and virtual-reality tools that mapped virtual to real-world space for non-technical operators, improving training efficiency by 85%.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
      <article class="experience-item" data-expand>
        <div class="timeline-meta"><span class="timeline-label">M.S.</span><span class="timeline-date">2016</span></div>
        <h3><button type="button" class="expand-toggle" aria-expanded="false">Electrical Engineering, North Carolina State University<span class="expand-chevron" aria-hidden="true"></span></button></h3>
        <p>Worked on vision-guided collaborative robotics and motion planning for manufacturing systems using point cloud processing and computer vision.</p>
        <div>
          <div class="expand-panel">
            <div class="expand-inner">
              <ul class="timeline-details">
              <li>Thesis: <a href="https://repository.lib.ncsu.edu/handle/1840.16/11399">A Vision-Based Odometry Model for Adaptive Human-Robot Systems</a>.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="band">
  <div class="band-decor decor-dna" aria-hidden="true">{% include dna-helix.svg %}</div>
  <div class="band-inner" data-reveal>
    <div class="section-heading">
      <h2>Selected projects</h2>
      <p>Current spatial-biology research, earlier modeling work, and open-source tooling.</p>
    </div>
    <div class="filter-bar" data-filter-group data-filter-scope="#projects" role="group" aria-label="Filter projects by topic">
      <button type="button" class="chip is-active" data-filter="all" aria-pressed="true">All</button>
      <button type="button" class="chip" data-filter="spatial" aria-pressed="false">Spatial biology</button>
      <button type="button" class="chip" data-filter="singlecell" aria-pressed="false">Single-cell</button>
      <button type="button" class="chip" data-filter="olfaction" aria-pressed="false">Olfaction</button>
      <button type="button" class="chip" data-filter="tools" aria-pressed="false">Tools</button>
      <span class="filter-count" data-filter-count aria-live="polite"></span>
    </div>
    <div class="feature-grid" id="projects">
      <article class="section-card" data-topic="spatial" data-expand>
        <span class="meta-pill">Current research · CODEX</span>
        <h3>Lupus nephritis tissue atlas</h3>
        <p>Models that classify cells and segment tubules in CODEX images from 60 patients with lupus nephritis.</p>
        <div class="stat-row">
          <div class="stat"><b data-count="1.57" data-decimals="2" data-suffix="M">1.57M</b><span>cells</span></div>
          <div class="stat"><b data-count="71000" data-suffix="+">71,000+</b><span>tubules</span></div>
          <div class="stat"><b data-count="93" data-suffix="%">93%</b><span>pathologist agreement</span></div>
        </div>
        <div class="expand-panel">
          <div class="expand-inner">
            <ul>
              <li>A multi-view DINOv3 classifier matched pathologists’ cell type annotations in 93% of cases.</li>
              <li>Python workflows for segmentation, phenotyping and spatial analysis cut processing time per biopsy by 92% across five studies and 269 biopsies.</li>
            </ul>
          </div>
        </div>
        <button type="button" class="expand-toggle card-toggle" aria-expanded="false"><span class="when-closed">More detail</span><span class="when-open">Less detail</span><span class="expand-chevron" aria-hidden="true"></span></button>
      </article>
      <article class="section-card" data-topic="spatial" data-expand>
        <span class="meta-pill">Current research · H&amp;E, PAS, Xenium</span>
        <h3>Nephron segments from routine stains</h3>
        <p>Combining H&amp;E and PAS images to tell proximal from distal nephron segments, checked against CODEX marker labels.</p>
        <div class="stat-row">
          <div class="stat"><b data-count="87.8" data-decimals="1" data-suffix="%">87.8%</b><span>balanced accuracy</span></div>
          <div class="stat"><b data-count="34823">34,823</b><span>held-out tubules</span></div>
        </div>
        <div class="expand-panel">
          <div class="expand-inner">
            <ul>
              <li>Mapped 4.8 million RNA transcripts inside and outside tubules in six kidney sections using Xenium and a segmentation model trained on CODEX images.</li>
              <li>Feeds disease trajectory models built from tubular damage and nearby immune cell density.</li>
            </ul>
          </div>
        </div>
        <button type="button" class="expand-toggle card-toggle" aria-expanded="false"><span class="when-closed">More detail</span><span class="when-open">Less detail</span><span class="expand-chevron" aria-hidden="true"></span></button>
      </article>
      <article class="section-card is-featured" data-topic="spatial tools">
        <h3>TAPER-HE</h3>
        <p>Robust whole-slide registration of post-CODEX H&amp;E to same-section high-plex CODEX images.</p>
        <figure class="card-figure">
          <a href="{{ '/assets/img/taper_fig3.jpg' | relative_url }}" target="_blank" rel="noreferrer"><img src="{{ '/assets/img/taper_fig3.jpg' | relative_url }}" loading="lazy" alt="MUC1 signal and its outline overlaid on registered H&amp;E for TAPER-HE, PALOM, VALIS and DeeperHistReg, with the boxed region enlarged in the lower row."></a>
          <figcaption>MUC1 outlines over the registered H&amp;E for TAPER-HE, PALOM, VALIS and DeeperHistReg. The lower row enlarges the boxed region.</figcaption>
        </figure>
      </article>
      <article class="section-card is-featured" data-topic="olfaction tools">
        <span class="meta-pill">Publication · Open source</span>
        <h3>COSMOS simulator</h3>
        <p>A data-driven probabilistic simulator for chemical plumes across spatial scales, designed as a test bed for plume tracing algorithms and embodied sensing research.</p>
        <figure class="card-figure">
          <img src="{{ '/assets/img/algorithm.jpg' | relative_url }}" alt="COSMOS modeling overview: a data-driven spatial prior feeds whiff duration, concentration, standard deviation, and intermittency models that generate a simulated odor time series.">
          <figcaption>Spatial priors drive whiff duration, concentration, and intermittency models to generate realistic odor time series.</figcaption>
        </figure>
        <div class="card-links">
          <a href="https://ieeexplore.ieee.org/abstract/document/11223626" class="project-link">IEEE publication</a>
          <a href="https://github.com/arunavanag591/COSMOS" class="project-link">Open repository</a>
        </div>
      </article>
      <article class="section-card is-featured card-with-media" data-topic="olfaction">
        <img class="card-media" src="{{ '/assets/img/me.png' | relative_url }}" alt="Field deployment of odor sensors on a desert playa for large-scale outdoor plume data collection.">
        <div class="card-body">
          <span class="meta-pill">Publication</span>
          <h3>Prediction from real-world odor statistics</h3>
          <p>Statistical models and Kalman filtering on 15 million rows of sensor data, reaching 82% prediction accuracy from noisy real-world plume measurements.</p>
          <a href="https://royalsocietypublishing.org/doi/full/10.1098/rsif.2024.0169" class="project-link">Journal of the Royal Society Interface</a>
        </div>
      </article>
      <article class="section-card" data-topic="singlecell" data-expand>
        <span class="meta-pill">Independent research · 2026</span>
        <h3>4D cell tracking and lineage inference</h3>
        <p>Error analysis and cell linking for 4D microscopy in the Biohub Kaggle challenge.</p>
        <div class="stat-row">
          <div class="stat"><b data-count="98.6" data-decimals="1" data-suffix="%">98.6%</b><span>of linking errors</span></div>
          <div class="stat"><b data-count="11.5" data-decimals="1" data-suffix="%">11.5%</b><span>of tracking targets</span></div>
        </div>
        <div class="expand-panel">
          <div class="expand-inner">
            <ul>
              <li>Traced almost all linking errors to a small share of targets by examining cell motion, crowding and the number of possible parent cells.</li>
              <li>Tested transformers and image features for linking cells across frames in held-out embryos.</li>
            </ul>
          </div>
        </div>
        <button type="button" class="expand-toggle card-toggle" aria-expanded="false"><span class="when-closed">More detail</span><span class="when-open">Less detail</span><span class="expand-chevron" aria-hidden="true"></span></button>
      </article>
      <article class="section-card" data-topic="singlecell">
        <span class="meta-pill">Open source</span>
        <h3>Single-cell CAR T response modeling</h3>
        <p>Patient response modeling with Scanpy workflows, random forests, and convolutional neural networks.</p>
        <a href="https://github.com/arunavanag591/single-cell-car-t-response-modeling.git" class="project-link">Open repository</a>
      </article>
      <article class="section-card" data-topic="tools">
        <span class="meta-pill">Open source</span>
        <h3>GPTalkTerminal</h3>
        <p>A command-line assistant interface built around the ChatGPT API.</p>
        <a href="https://github.com/arunavanag591/GPTalkTerminal.git" class="project-link">Open repository</a>
      </article>
      <article class="section-card" data-topic="tools">
        <span class="meta-pill">Open source</span>
        <h3>Gemini YouTube Summarizer</h3>
        <p>A YouTube summarization tool powered by Google Gemini models.</p>
        <a href="https://github.com/arunavanag591/GeminiYoutubeSummarizer.git" class="project-link">Open repository</a>
      </article>
    </div>
  </div>
</section>
