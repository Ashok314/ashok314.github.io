---
layout: home
title: Cooking
permalink: /cooking/
ui_page: cooking
---

{% assign interface_lang = page.ui_lang | default: site.ui_lang | default: "en" %}
{% assign ui = site.data.ui[interface_lang] | default: site.data.ui.en %}

<p><em lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="cooking_tagline">{{ ui.pages.cooking_tagline }}</em></p>

{% assign recipes = site.cooking | sort: "date" | reverse %}
{% assign cuisines = recipes | map: "cuisine" | compact | uniq | sort_natural %}
{% include editorial-filter.html groups=cuisines label="cuisines" %}
<div class="recipe-index">
{% for recipe in recipes %}
  <article class="editorial-index-entry" data-genres="{% if recipe.cuisine %}[{{ recipe.cuisine | jsonify | escape }}]{% else %}[]{% endif %}">
    <h2 class="editorial-index-title"><a href="{{ recipe.url | relative_url }}">{{ recipe.title | escape }}</a></h2>
    <p class="editorial-meta editorial-index-stamp">
      <time datetime="{{ recipe.date | date: '%Y-%m-%d' }}">{{ recipe.date | date: "%b %d, %Y" }}</time>
      {% if recipe.cuisine %}<span>{{ recipe.cuisine | escape }}</span>{% endif %}
    </p>
    {% if recipe.tagline %}<p class="editorial-index-copy">{{ recipe.tagline | escape }}</p>{% endif %}
    {% if recipe.tags.size > 0 %}<p class="editorial-meta editorial-index-copy">{{ recipe.tags | join: " · " | escape }}</p>{% endif %}
  </article>
{% endfor %}
</div>
{% if cuisines.size > 0 %}
<script src="{{ '/assets/js/review-genres.js' | relative_url }}" defer></script>
{% endif %}
