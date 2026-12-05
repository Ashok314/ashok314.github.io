---
layout: default
title: Music
permalink: /music/
lang: en
---

{% assign interface_lang = page.ui_lang | default: site.ui_lang | default: "en" %}
{% assign ui = site.data.ui[interface_lang] | default: site.data.ui.en %}
{% assign artist = site.data.music %}
{% assign releases = site.songs | sort: "track" %}

<section class="music-profile" aria-labelledby="music-name">
  <header class="music-intro">
    <div>
      <p class="music-stamp" lang="{{ interface_lang }}" data-ui-section="music" data-ui-key="title">{{ ui.music.title }}</p>
      <h1 id="music-name">{{ artist.name | escape }}</h1>
      <p class="music-bio">{{ artist.bio | escape }}</p>
    </div>
    <div class="music-index-mark" aria-hidden="true">
      <span>{% if releases.size < 10 %}0{% endif %}{{ releases.size }}</span>
      <span class="music-index-scale"></span>
    </div>
  </header>
  <section aria-labelledby="music-releases">
    <h2 id="music-releases" lang="{{ interface_lang }}" data-ui-section="music" data-ui-key="releases">{{ ui.music.releases }}</h2>
    <ol class="music-releases">
      {% for song in releases %}
      <li>
        <a class="music-release-row" href="{{ song.url | relative_url }}">
          <span class="music-stamp">{% if song.track < 10 %}0{% endif %}{{ song.track }}</span>
          <span class="music-release-title" lang="{{ song.title_lang | default: song.lang }}">{{ song.title | escape }}</span>
          {% if song.duration %}
          <span class="music-release-format">{{ song.duration | escape }}</span>
          {% elsif song.format %}
          <span class="music-release-format">{{ song.format | escape }}</span>
          {% endif %}
          <span aria-hidden="true">&rarr;</span>
        </a>
      </li>
      {% endfor %}
    </ol>
  </section>
</section>
