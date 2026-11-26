---
layout: home
title: Films
permalink: /films/
ui_page: films
---

{% assign movies = site.films | where_exp: "entry", "entry.format != 'series'" %}
{% assign series = site.films | where: "format", "series" %}
{% assign interface_lang = page.ui_lang | default: site.ui_lang | default: "en" %}
{% assign ui = site.data.ui[interface_lang] | default: site.data.ui.en %}

<div class="film-tabs" role="tablist" aria-label="{{ ui.pages.films_title | escape }}" data-ui-aria-section="pages" data-ui-aria-key="films_title" hidden>
  <button type="button" id="films-tab" role="tab" aria-controls="films" lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="films_title">{{ ui.pages.films_title }}</button>
  <button type="button" id="series-tab" role="tab" aria-controls="series" lang="{{ interface_lang }}" data-ui-section="reviews" data-ui-key="series">{{ ui.reviews.series }}</button>
</div>

<section class="film-tab-panel" id="films">

{% include review-shelf.html entries=movies kind="films" date_key="watched_on" %}

</section>

<section class="film-tab-panel" id="series">

<h2 class="film-series-heading" lang="{{ interface_lang }}" data-ui-section="reviews" data-ui-key="series">{{ ui.reviews.series }}</h2>

{% include review-shelf.html entries=series kind="films" date_key="watched_on" series=true %}

</section>

<script src="{{ '/assets/js/film-tabs.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/review-filters.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/review-disc.js' | relative_url }}" defer></script>
