<section class="sec" id="publications" tabindex="-1" aria-labelledby="pub-heading">
  <h2 id="pub-heading">Selected Works &amp; Publications</h2>

  {% assign apex = site.data.publications.apexio %}
  {% if apex %}
  <article class="featured-card" id="{{ apex.id }}">
    <div class="pub-meta">
      <span class="tag">{{ apex.venue_short }}</span>
      <span class="tag seal">{{ apex.highlight }}</span>
    </div>
    <h3 class="pub-title pub-title-lg">
      <a href="{{ apex.pdf }}" target="_blank" rel="noopener">{{ apex.title }}</a>
    </h3>
    {% if apex.affiliation %}<p class="pub-venue">{{ apex.affiliation }}</p>{% endif %}
    <p class="pub-authors">{{ apex.authors }}</p>

    {% if apex.video %}
    <div class="apex-video-wrap">
      <video class="apex-video" width="1280" height="720" controls preload="metadata" playsinline{% if apex.poster %} poster="{{ apex.poster }}"{% endif %}>
        <source src="{{ apex.video }}" type="video/mp4" />
      </video>
    </div>
    {% elsif apex.image %}
    <button type="button" class="apex-figure-btn apex-figure-single" data-lightbox-src="{{ apex.image }}" data-lightbox-title="{{ apex.title }}" data-lightbox-caption="{{ apex.insight }}" aria-label="Enlarge architecture figure for {{ apex.title }}">
      <picture>
        <source srcset="{{ apex.image | replace: '.png', '.webp' }}" type="image/webp" />
        <img src="{{ apex.image }}" alt="{{ apex.title }}" fetchpriority="high" decoding="async" />
      </picture>
    </button>
    {% endif %}

    <p class="pub-insight"><em>Insight:</em> {{ apex.insight }}</p>
    {% if apex.results %}
    <ul class="apex-results" aria-label="Key results">
      {% for r in apex.results %}
      <li><span class="apex-result-key">{{ r.label }}</span><span class="apex-result-val">{{ r.detail }}</span></li>
      {% endfor %}
    </ul>
    {% elsif apex.result %}
    <p class="pub-summary"><strong>Result:</strong> {{ apex.result }}</p>
    {% endif %}

    <div class="pub-links">
      {% if apex.pdf != "" %}<a href="{{ apex.pdf }}" class="pub-btn" target="_blank" rel="noopener">Paper</a>{% endif %}
      {% if apex.code != "" %}<a href="{{ apex.code }}" class="pub-btn" target="_blank" rel="noopener">Code</a>{% endif %}
      {% if apex.hf != "" %}<a href="{{ apex.hf }}" class="pub-btn" target="_blank" rel="noopener">Hugging Face</a>{% endif %}
      {% if apex.blog and apex.blog != "" %}<a href="{{ apex.blog }}" class="pub-btn">Blog (ZH)</a>{% endif %}
    </div>
  </article>
  {% endif %}

  <ol class="pub-list">
    {% for link in site.data.publications.main %}
    <li class="pub-card{% unless link.image %} pub-card-text{% endunless %}" id="{{ link.id }}">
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
          {% if link.insight %}<p class="pub-insight"><em>Insight:</em> {{ link.insight }}</p>{% endif %}
          {% if link.result %}<p class="pub-summary"><strong>Result:</strong> {{ link.result }}</p>{% endif %}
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
