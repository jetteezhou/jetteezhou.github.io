<section class="sec" id="publications" tabindex="-1" aria-labelledby="pub-heading">
<h2 id="pub-heading">Selected Works &amp; Publications</h2>

{% if site.data.publications.featured %}
<div class="featured-list">
{% for item in site.data.publications.featured %}
<article class="featured-card">
  <div class="pub-meta">
  <span class="tag">{{ item.venue_short }}</span>
  {% if item.year %}<span class="meta-mono">{{ item.year }}</span>{% endif %}
  {% if item.highlight %}<span class="tag seal">{{ item.highlight }}</span>{% endif %}
  </div>
  <h3 class="pub-title"><a href="{{ item.hf | default: item.code }}" target="_blank" rel="noopener">{{ item.title }}</a></h3>
  <p class="pub-authors">{{ item.authors }}</p>
  {% if item.summary %}<p class="pub-summary">{{ item.summary }}</p>{% endif %}
  <div class="pub-links">
  {% if item.hf %}<a href="{{ item.hf }}" class="pub-btn" target="_blank" rel="noopener">Hugging Face</a>{% endif %}
  {% if item.code %}<a href="{{ item.code }}" class="pub-btn" target="_blank" rel="noopener">GitHub</a>{% endif %}
  {% if item.pdf %}<a href="{{ item.pdf }}" class="pub-btn" target="_blank" rel="noopener">Paper</a>{% endif %}
  {% if item.page %}<a href="{{ item.page }}" class="pub-btn" target="_blank" rel="noopener">Project Page</a>{% endif %}
  </div>
</article>
{% endfor %}
</div>
{% endif %}

<ol class="pub-list">
{% for link in site.data.publications.main %}
<li class="pub-card">
  {% if link.image %}
  <a href="{{ link.pdf | default: link.page }}" target="_blank" rel="noopener" class="pub-figure{% if link.dark_image %} is-dark{% endif %}" tabindex="-1" aria-hidden="true">
  <picture>
  <source srcset="{{ link.image | replace: '.png', '.webp' }}" type="image/webp" />
  <img src="{{ link.image }}" alt="{{ link.title }}" loading="lazy" decoding="async" />
  </picture>
  </a>
  {% endif %}
  <div class="pub-body">
  <div class="pub-meta">
  {% if link.conference_short %}<span class="tag">{{ link.conference_short }}</span>{% endif %}
  {% if link.notes %}<span class="tag{% if link.highlight %} seal{% else %} quiet{% endif %}">{{ link.notes }}</span>{% endif %}
  </div>
  <h3 class="pub-title"><a href="{{ link.pdf | default: link.page }}" target="_blank" rel="noopener">{{ link.title }}</a></h3>
  <p class="pub-authors">{{ link.authors }}</p>
  <p class="pub-venue">{{ link.conference }}</p>
  {% if link.summary %}<p class="pub-summary">{{ link.summary }}</p>{% endif %}
  <div class="pub-links">
  {% if link.pdf %}<a href="{{ link.pdf }}" class="pub-btn" target="_blank" rel="noopener">Paper</a>{% endif %}
  {% if link.code %}<a href="{{ link.code }}" class="pub-btn" target="_blank" rel="noopener">Code</a>{% endif %}
  {% if link.page %}<a href="{{ link.page }}" class="pub-btn" target="_blank" rel="noopener">Project Page</a>{% endif %}
  {% if link.bibtex %}<a href="{{ link.bibtex }}" class="pub-btn" target="_blank" rel="noopener">BibTeX</a>{% endif %}
  {% if link.others %}{{ link.others }}{% endif %}
  </div>
  </div>
</li>
{% endfor %}
</ol>
</section>
