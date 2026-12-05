---
layout: homepage
---

<section class="sec" id="about" tabindex="-1" aria-labelledby="about-heading">
  <h2 id="about-heading">About</h2>
  <p>I am a fourth-year Ph.D. student in a joint program between Beijing Jiaotong University (BJTU) and the Institute of Automation, Chinese Academy of Sciences (CASIA), advised by Prof. <a href="https://nlpr.ia.ac.cn/iva/homepage/jqwang/index.htm" target="_blank" rel="noopener">Jinqiao Wang</a>, Prof. <a href="https://faculty.bjtu.edu.cn/8022/" target="_blank" rel="noopener">Honghui Dong</a>, and Dr. <a href="https://ia.cas.cn/rcdw/fyjy/202404/t20240422_7129867.html" target="_blank" rel="noopener">Chaoyang Zhao</a>. At <strong>Tencent Robotics X Lab</strong> (Project UP <span class="nowrap">/ 青云计划</span>, supervised by Dr. <a href="https://zh.wikipedia.org/wiki/%E5%BC%A0%E6%AD%A3%E5%8F%8B" target="_blank" rel="noopener">Zhengyou Zhang</a>), I serve as <strong>Project Leader and First Contributor of Hy-Embodied-Apexio-1.0</strong> and previously led the training of the open-source <strong>HY-Embodied-0.5-X</strong>.</p>
  <p>My research aims to take embodied agents from executing isolated commands to <strong>continuous, goal-directed autonomy in open environments</strong>—building <strong>stratified embodied architectures</strong> (<a href="#pub-hy-embodied-apexio-1-0">Hy-Embodied-Apexio-1.0</a>) where an <strong>always-on perception–action–prediction core (PerAction)</strong> runs continuously while <strong>fast and slow cognition (Sys1 / Sys2)</strong> intervenes on demand.</p>
</section>

<section class="sec" id="research-line" tabindex="-1" aria-labelledby="arc-heading">
  <h2 id="arc-heading">Research Line</h2>
  <p class="arc-intro">Two parallel tracks—embodied cognition and real-world robot systems—converging into a stratified embodied architecture in <strong>Hy-Embodied-Apexio-1.0</strong>: always-on perception–action–prediction paired with on-demand fast and slow cognition.</p>

  {% assign rl = site.data.publications.research_line %}
  <div class="arc-map">
    <div class="arc-tracks">
      <div class="arc-row">
        <span class="arc-lane">Cognition</span>
        <div class="arc-chain">
          {% for n in rl.brain %}
          <a class="arc-node" href="{{ n.target }}">
            <span class="arc-node-title">{{ n.label }}</span>
            <span class="arc-node-sub">{{ n.sub }}</span>
          </a>
          {% unless forloop.last %}<span class="arc-arrow" aria-hidden="true">→</span>{% endunless %}
          {% endfor %}
        </div>
      </div>

      <div class="arc-row">
        <span class="arc-lane">Policy &amp; Systems</span>
        <div class="arc-chain">
          {% for n in rl.systems %}
          <a class="arc-node" href="{{ n.target }}">
            <span class="arc-node-title">{{ n.label }}</span>
            <span class="arc-node-sub">{{ n.sub }}</span>
          </a>
          {% unless forloop.last %}<span class="arc-arrow" aria-hidden="true">→</span>{% endunless %}
          {% endfor %}
        </div>
      </div>
    </div>

    <div class="arc-merge">
      <span class="arc-merge-label">Now ↳</span>
      <a class="arc-node arc-node-capstone" href="{{ rl.convergence.target }}">
        <span class="arc-capstone-top">
          <span class="arc-node-title">{{ rl.convergence.label }}</span>
          <span class="meta-mono">{{ rl.convergence.year }}</span>
        </span>
        <span class="arc-node-sub">{{ rl.convergence.sub }}</span>
      </a>
    </div>
  </div>
</section>

{% include_relative _includes/publications.md %}

<section class="sec" id="writing" tabindex="-1" aria-labelledby="writing-heading">
<h2 id="writing-heading">Writing</h2>
<p>Long-form technical essays on my own work and on embodied AI more broadly. <a href="/blog/">Browse all writing</a></p>
<div class="entry-list">
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/apexio-1-0/">从动作生成到持续自主：具身智能需要怎样的系统架构？</a></div>
  <div class="entry-sub">The problem, design and evidence behind Hy-Embodied-Apexio-1.0: why perception and action stay always on while cognition runs on demand. In Chinese, about 60 minutes.</div>
  </div>
  </div>
</div>
</section>

<section class="sec" id="experience" tabindex="-1" aria-labelledby="exp-heading">
  <h2 id="exp-heading">Experience</h2>
  <div class="exp-list">
    <article class="exp-item">
      <div class="exp-head">
        <span class="entry-date">2026.03 – Present</span>
        <div>
          <h3 class="exp-org">Tencent Robotics X Lab <span class="exp-role">Research Intern · Project UP</span></h3>
          <div class="exp-loc">Shenzhen</div>
        </div>
      </div>
      <ul class="exp-bullets">
        <li><strong>Hy-Embodied-Apexio-1.0 (Project Leader &amp; First Contributor):</strong> Proposed the Stratified Embodied Architecture (On-Demand Fast/Slow Cognition + Always-On PerAction + Reflexive Execution) and led pre-training of the 0.47B–3.26B native MoT family on 30.6k hours of cross-embodiment data through 30-minute reset-free real-robot deployment.</li>
        <li><strong>HY-Embodied-0.5-X (Training Lead):</strong> Designed the standardized heterogeneous data pipeline and progressive scaling recipe through public open-source release.</li>
      </ul>
    </article>

    <article class="exp-item">
      <div class="exp-head">
        <span class="entry-date">2025.03 – 2025.10</span>
        <div>
          <h3 class="exp-org">Tencent Robotics X Lab <span class="exp-role">Research Intern</span></h3>
          <div class="exp-loc">Shenzhen</div>
        </div>
      </div>
      <ul class="exp-bullets">
        <li><strong>Real-Robot Platform Deployment (TAIROS):</strong> Integrated embodied planning onto Unitree G1 and Tencent Xiaowu ROS stacks across 4+ live public events including WAIC 2025.</li>
        <li><strong>Map-Free Multi-Agent Memory:</strong> Built a streaming perception and on-demand spatiotemporal keyframe cloud memory supporting asynchronous long-horizon multi-agent reasoning.</li>
      </ul>
    </article>

    <article class="exp-item" id="exp-casia-umi">
      <div class="exp-head">
        <span class="entry-date">2024.11 – 2025.03</span>
        <div>
          <h3 class="exp-org">CASIA Foundation Model Research Center <span class="exp-role">Research Assistant</span></h3>
          <div class="exp-loc">Beijing</div>
        </div>
      </div>
      <ul class="exp-bullets">
        <li><strong>Teleoperation + UMI Dual Data Rig:</strong> Led mechanical, software, and calibration design achieving 1.5 mm RMS positioning error, &lt;100 ms latency, and 1/3 lower build cost; deployed across 3 institutions in Beijing and Foshan for VLA/WAM data collection.</li>
      </ul>
    </article>
  </div>
</section>

<section class="sec" id="honors" tabindex="-1" aria-labelledby="honors-heading">
  <h2 id="honors-heading">Selected Honors</h2>
  <div class="entry-list">
    <div class="entry-row">
      <span class="entry-date">2026</span>
      <div class="entry-body">
        <div class="entry-title">Tencent Project UP <span class="nowrap">(腾讯青云计划)</span></div>
        <div class="entry-sub">Top-tier research talent fellowship at Tencent</div>
      </div>
    </div>
    <div class="entry-row">
      <span class="entry-date">2025–2026</span>
      <div class="entry-body">
        <div class="entry-title">Outstanding Intern (2026 H1, 2025 H2 &amp; H1)</div>
        <div class="entry-sub">Tencent Robotics X Lab</div>
      </div>
    </div>
    <div class="entry-row">
      <span class="entry-date">2025</span>
      <div class="entry-body">
        <div class="entry-title">Academic Scholarship &amp; Merit Student</div>
        <div class="entry-sub">Beijing Jiaotong University</div>
      </div>
    </div>
    <div class="entry-row">
      <span class="entry-date">2024</span>
      <div class="entry-body">
        <div class="entry-title">Featured in CCTV 2024 Top 10 Science News</div>
        <div class="entry-sub">Embodied task planning on CASIA Q-series humanoid robot (LightPlanner)</div>
      </div>
    </div>
    <div class="entry-row">
      <span class="entry-date">2024</span>
      <div class="entry-body">
        <div class="entry-title">3rd Place, Embodied Large Model Track</div>
        <div class="entry-sub">Zhongguancun Bionic Robot Competition</div>
      </div>
    </div>
  </div>
</section>
