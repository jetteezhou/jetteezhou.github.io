<section class="sec" id="publications" tabindex="-1" aria-labelledby="pub-heading">
  <h2 id="pub-heading">Selected Works &amp; Publications</h2>

  {% assign apex = site.data.publications.apexio %}
  {% if apex %}
  <article class="featured-card" id="{{ apex.id }}">
    <div class="pub-meta">
      <span class="tag">{{ apex.venue_short }}</span>
      <span class="meta-mono">{{ apex.year }}</span>
      <span class="tag seal">{{ apex.highlight }}</span>
    </div>
    <h3 class="pub-title pub-title-lg">
      {% if apex.pdf != "" %}
      <a href="{{ apex.pdf }}" target="_blank" rel="noopener">{{ apex.title }}</a>
      {% else %}
      {{ apex.title }}
      {% endif %}
    </h3>
    <p class="pub-authors">{{ apex.authors }}</p>
    <p class="pub-insight"><em>Insight:</em> {{ apex.insight }}</p>

    {% if apex.pillars %}
    <div class="apex-pillars">
      {% for p in apex.pillars %}
      <div class="apex-pillar">
        <div class="apex-pillar-head">
          <span class="apex-pillar-title">{{ p.title }}</span>
          <span class="apex-pillar-mode">{{ p.mode }}</span>
        </div>
        <p class="apex-pillar-desc">{{ p.desc }}</p>
      </div>
      {% endfor %}
    </div>
    {% endif %}

    <div class="apex-visual" data-fig-tabs>
      <div class="fig-panels">
        {% for fig in apex.figures %}
        <div class="fig-panel" id="apex-panel-{{ fig.id }}" role="tabpanel" aria-labelledby="apex-tab-{{ fig.id }}"{% unless forloop.first %} hidden="until-found"{% endunless %}>
          <div class="fig-panel-inner">
            <button type="button" class="apex-figure-btn" data-lightbox-src="{{ fig.image }}" data-lightbox-title="{{ fig.title }}" data-lightbox-caption="{{ fig.caption }}" aria-label="Enlarge {{ fig.title }}">
              <picture>
                <source srcset="{{ fig.image | replace: '.png', '.webp' }}" type="image/webp" />
                <img src="{{ fig.image }}" alt="{{ fig.title }}"{% if forloop.first %} fetchpriority="high"{% else %} loading="lazy"{% endif %} decoding="async" />
              </picture>
            </button>
            <p class="fig-caption">{{ fig.caption }}</p>
          </div>
        </div>
        {% endfor %}
      </div>
      <div class="fig-tablist" focusgroup="tablist nomemory" role="tablist" aria-label="Hy-Embodied-Apexio-1.0 figures" data-tablist>
        {% for fig in apex.figures %}
        <button type="button" role="tab" id="apex-tab-{{ fig.id }}" class="fig-tab" data-panel="apex-panel-{{ fig.id }}" aria-selected="{% if forloop.first %}true{% else %}false{% endif %}"{% if forloop.first %} focusgroupstart{% endif %}>{{ fig.tab }}</button>
        {% endfor %}
      </div>
    </div>

    <p class="pub-summary">{{ apex.result }}</p>

    {% if apex.kpis %}
    <div class="apex-kpis">
      {% for k in apex.kpis %}
      <div class="apex-kpi">
        <span class="apex-kpi-val">{{ k.value }}</span>
        <span class="apex-kpi-label">{{ k.label }}</span>
        <span class="apex-kpi-sub">{{ k.sub }}</span>
      </div>
      {% endfor %}
    </div>
    {% elsif apex.metrics_line %}
    <p class="apex-metrics">{{ apex.metrics_line }}</p>
    {% endif %}

    <div class="pub-links">
      {% if apex.pdf != "" %}<a href="{{ apex.pdf }}" class="pub-btn" target="_blank" rel="noopener">Paper</a>{% endif %}
      {% if apex.code != "" %}<a href="{{ apex.code }}" class="pub-btn" target="_blank" rel="noopener">GitHub</a>{% endif %}
      {% if apex.hf != "" %}<a href="{{ apex.hf }}" class="pub-btn" target="_blank" rel="noopener">Hugging Face</a>{% endif %}
      {% if apex.blog and apex.blog != "" %}<a href="{{ apex.blog }}" class="pub-btn">Blog</a>{% endif %}
      {% if apex.modelscope != "" %}<a href="{{ apex.modelscope }}" class="pub-btn" target="_blank" rel="noopener">ModelScope</a>{% endif %}
      {% if apex.pdf == "" %}
      <span class="pub-pending">Paper, Code &amp; Checkpoints · Releasing Thu</span>
      {% endif %}
    </div>
  </article>
  {% endif %}

  <ol class="pub-list">
    {% for link in site.data.publications.main %}
    <li class="pub-card{% unless link.image %} pub-card-text{% endunless %}" id="{{ link.id }}">
      {% if link.bridge %}
      <div class="pub-bridge">{{ link.bridge }}</div>
      {% endif %}
      <div class="pub-row">
        {% if link.image %}
        <button type="button" class="pub-figure{% if link.dark_image %} is-dark{% endif %}" data-lightbox-src="{{ link.image }}" data-lightbox-title="{{ link.title }}" data-lightbox-caption="{{ link.insight }}" aria-label="Enlarge figure for {{ link.title }}">
          <picture>
            <source srcset="{{ link.image | replace: '.png', '.webp' }}" type="image/webp" />
            <img src="{{ link.image }}" alt="{{ link.title }}" decoding="async" />
          </picture>
        </button>
        {% endif %}
        <div class="pub-body">
          <div class="pub-meta">
            {% if link.conference_short %}<span class="tag">{{ link.conference_short }}</span>{% endif %}
            {% if link.notes %}<span class="tag{% if link.highlight %} seal{% else %} quiet{% endif %}">{{ link.notes }}</span>{% endif %}
          </div>
          <h3 class="pub-title"><a href="{{ link.pdf | default: link.hf | default: link.page }}" target="_blank" rel="noopener">{{ link.title }}</a></h3>
          <p class="pub-authors">{{ link.authors }}</p>
          <p class="pub-venue">{{ link.conference }}</p>
          {% if link.insight %}<p class="pub-insight"><em>Insight:</em> {{ link.insight }}</p>{% endif %}
          {% if link.result %}<p class="pub-summary">{{ link.result }}</p>{% endif %}
          <div class="pub-links">
            {% if link.pdf %}<a href="{{ link.pdf }}" class="pub-btn" target="_blank" rel="noopener">Paper</a>{% endif %}
            {% if link.code %}<a href="{{ link.code }}" class="pub-btn" target="_blank" rel="noopener">Code</a>{% endif %}
            {% if link.hf %}<a href="{{ link.hf }}" class="pub-btn" target="_blank" rel="noopener">Hugging Face</a>{% endif %}
            {% if link.page %}<a href="{{ link.page }}" class="pub-btn" target="_blank" rel="noopener">Project Page</a>{% endif %}
          </div>
        </div>
      </div>
    </li>
    {% endfor %}
  </ol>
</section>
