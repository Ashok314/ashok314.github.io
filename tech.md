---
layout: home
title: tech.log
permalink: /tech/
ui_page: tech
---

{% assign interface_lang = page.ui_lang | default: site.ui_lang | default: "en" %}
{% assign ui = site.data.ui[interface_lang] | default: site.data.ui.en %}

{% assign entries = site.tech | sort: "date" | reverse %}
{% assign fields = entries | map: "field" | compact | uniq | sort_natural %}
<div class="tech-index-folder">
{% include editorial-filter.html groups=fields label="fields" %}
<div class="tech-log-index">
{% for post in entries %}
  {% assign minutes = post.content | number_of_words | divided_by: 200 | plus: 1 %}
  <article class="editorial-index-entry" data-genres="{% if post.field %}[{{ post.field | jsonify | escape }}]{% else %}[]{% endif %}">
    <h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
    <p class="editorial-meta">
      <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: "%b %d, %Y" }}</time>
      &middot; {{ minutes }} <span lang="{{ interface_lang }}" data-ui-section="article" data-ui-key="min_read">{{ ui.article.min_read }}</span>
      {% if post.field %} &middot; {{ post.field | escape }}{% endif %}
      {% if post.type %} &middot; {{ post.type | capitalize | escape }}{% endif %}
    </p>
    {% if post.tagline %}<p>{{ post.tagline | escape }}</p>{% endif %}
    {% if post.generated %}
      {% assign ai_key = "ai_generated" %}
      {% if post.author_note %}{% assign ai_key = "ai_author_note" %}{% endif %}
      <p class="editorial-meta" lang="{{ interface_lang }}" data-ui-section="article" data-ui-key="{{ ai_key }}">{{ ui.article[ai_key] }}</p>
    {% elsif post.ai_assisted %}
      <p class="editorial-meta" lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="ai_assisted">{{ ui.editorial.ai_assisted }}</p>
    {% endif %}
  </article>
{% endfor %}
</div>
{% if fields.size > 0 %}
<script src="{{ '/assets/js/review-genres.js' | relative_url }}" defer></script>
{% endif %}
</div>

<p><em lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="tech_tagline">{{ ui.pages.tech_tagline }}</em></p>
<p><span lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="tech_cross_posted">{{ ui.pages.tech_cross_posted }}</span> <a href="https://pi.hashnode.dev">Hashnode</a></p>

