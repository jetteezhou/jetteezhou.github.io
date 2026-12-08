---
layout: homepage
---

<section class="sec" id="about" tabindex="-1" aria-labelledby="about-heading">
  <h2 id="about-heading">About</h2>
  <p>I am a Ph.D. student at <strong>Beijing Jiaotong University (BJTU)</strong> and the <strong>Institute of Automation, Chinese Academy of Sciences (CASIA)</strong> (advised by Prof. <a href="https://nlpr.ia.ac.cn/iva/homepage/jqwang/index.htm" target="_blank" rel="noopener">Jinqiao Wang</a>, Prof. <a href="https://faculty.bjtu.edu.cn/8022/" target="_blank" rel="noopener">Honghui Dong</a>, and Dr. <a href="https://ia.cas.cn/rcdw/fyjy/202404/t20240422_7129867.html" target="_blank" rel="noopener">Chaoyang Zhao</a>) and a Research Intern at <strong>Tencent Robotics X Lab</strong> (supervised by Dr. <a href="https://scholar.google.com/citations?user=1I-DKy8AAAAJ" target="_blank" rel="noopener">Zhengyou Zhang</a>). My research aims to build <strong>continuously autonomous intelligent robots</strong> at the intersection of <strong>embodied AI, multimodal foundation models, and world models</strong>. I serve as Project Leader &amp; First Contributor of <a href="#pub-hy-embodied-apexio-1-0">Hy-Embodied-Apexio-1.0</a> and Training Lead of <a href="#pub-hy-embodied">HY-Embodied-0.5-X</a>.</p>
</section>

<section class="sec" id="research-line" tabindex="-1" aria-labelledby="arc-heading">
  <h2 id="arc-heading">Research Line</h2>
  <p class="arc-intro">Embodied cognition and policy systems converging toward continuously autonomous intelligent robots in <strong>Hy-Embodied-Apexio-1.0</strong>.</p>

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
  <div class="entry-title"><a href="/blog/beyond-the-humanoid-island/">从一枚 15 元的门磁出发：当互联网、联网终端与具身智能走向大一统</a></div>
  <div class="entry-sub">Starting from a 15-RMB door sensor: why robots need not keep all sensors inside a humanoid shell, how Internet agents, IoT devices, and embodied manipulators converge on one event stream, and what ambient intelligence looks like in daily life. In Chinese, about 20 minutes.</div>
  </div>
  </div>
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/apexio-stream-os/">从 Apexio 的 Stream 设计出发：VLA / WAM 时代的具身智能，究竟需要一套什么样的“操作系统”？</a></div>
  <div class="entry-sub">Starting from Apexio's out-of-band, step-indexed time-series bus: five first-principle systems laws for real-robot continuous autonomy, why classic robotics middleware breaks under probabilistic foundation models, and six kernel primitives for a next-generation Embodied OS. In Chinese, about 25 minutes.</div>
  </div>
  </div>
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/apexio-dsh/">当 Agent 长出身体：从 Apexio × DeepSeek Harness 看通用 Agent 与具身智能的汇流</a></div>
  <div class="entry-sub">Connecting Hy-Embodied-Apexio-1.0 to DeepSeek Harness via Mind Gateway: what changes when general agent harnesses like CodeBuddy and dsh grow real bodies, and where embodied systems go next. In Chinese, about 25 minutes.</div>
  </div>
  </div>
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/clean-to-random-generalization/">从干净桌面到杂乱场景：具身策略泛化掉点的本质与破局</a></div>
  <div class="entry-sub">Why Clean-to-Random drops 30 points: twin-rendering causal attribution, shortcut collapse on unambiguous demos, and making verifiable target anchors a first-class cross-layer interface. In Chinese, about 20 minutes.</div>
  </div>
  </div>
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/what-does-sla-actually-solve/">隐式 3D 监督的边界：SLA 本质上在解决什么问题？</a></div>
  <div class="entry-sub">What Spatial Forcing / SLA actually solves in 2D VLAs, why seven post-training ablations yielded ~0 net effect on a mature multi-view WAM, and five empirical pitfalls in 3D distillation. In Chinese, about 15 minutes.</div>
  </div>
  </div>
  <div class="entry-row">
  <span class="entry-date">2026.12</span>
  <div class="entry-body">
  <div class="entry-title"><a href="/blog/apexio-1-0/">从动作生成到持续自主：具身智能需要怎样的系统架构？</a></div>
  <div class="entry-sub">The problem, design, and evidence behind Hy-Embodied-Apexio-1.0: why perception and action stay always on while cognition runs on demand. In Chinese, about 60 minutes.</div>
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
        <li><strong>Hy-Embodied-Apexio-1.0 (Project Leader &amp; First Contributor):</strong> Led the stratified embodied architecture and 30.6k-hour cross-embodiment MoT pre-training through real-robot continuous operation.</li>
        <li><strong>HY-Embodied-0.5-X (Training Lead):</strong> Led data standardization and progressive scaling for the open-source embodied VLM.</li>
      </ul>
    </article>

    <article class="exp-item">
      <div class="exp-head">
        <span class="entry-date">2025.03 – 2026.03</span>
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
        <div class="entry-title">3× Outstanding Intern (2025 H1, 2025 H2, 2026 H1)</div>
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
