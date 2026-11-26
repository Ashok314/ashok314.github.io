---
layout: home
title: Tools
permalink: /tools/
ui_page: tools
---

{% assign interface_lang = page.ui_lang | default: site.ui_lang | default: "en" %}
{% assign ui = site.data.ui[interface_lang] | default: site.data.ui.en %}

<p><em lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="tools_tagline">{{ ui.pages.tools_tagline }}</em></p>


<div class="tool-drawer">
  <h2 lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="browser_extensions">{{ ui.editorial.browser_extensions }}</h2>
  <article class="tool-entry">
    <div class="tool-preview tool-diff-preview" aria-hidden="true">
      <span class="tool-diff-skipped">package-lock</span><span>+ filter.ts</span><span>+ filter.test</span>
    </div>
    <div>
      <h3 lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="lazydiff_title">{{ ui.pages.lazydiff_title }}</h3>
      <p lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="lazydiff_tagline">{{ ui.pages.lazydiff_tagline }}</p>
      <div class="tool-entry-links">
        <a href="https://chromewebstore.google.com/detail/bnoohgdhbhegnpdfhneciipfgmmjejhb">Chrome Web Store</a>
        <a href="https://github.com/Ashok314/lazydiff">GitHub</a>
      </div>
    </div>
    <a class="tool-launch" href="https://ashok314.github.io/lazydiff/" lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="view_project">{{ ui.editorial.view_project }}</a>
  </article>
  <article class="tool-entry">
    <div class="tool-preview tool-word-preview" aria-hidden="true"><span lang="ja">ことば</span><small>CSV</small></div>
    <div>
      <h3>Kotoba Pocket</h3>
      <p lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="kotoba_description">{{ ui.editorial.kotoba_description }}</p>
    </div>
    <a class="tool-launch" href="https://chromewebstore.google.com/detail/kotoba-pocket/hpehpmglfocopailcfomkegdcoabpnkf">Chrome Web Store</a>
  </article>
</div>

<div class="tool-drawer">
  <h2 lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="browser_projects">{{ ui.editorial.browser_projects }}</h2>
  <article class="tool-entry">
    <pre class="tool-preview tool-portrait-preview" aria-hidden="true">  314159
 26535897
 93 238 46
 626  433
 83279502
  884197</pre>
    <div>
      <h3 lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="pi_portrait_title">{{ ui.pages.pi_portrait_title }}</h3>
      <p lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="creative_tool" class="editorial-meta">{{ ui.editorial.creative_tool }}</p>
      <p lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="pi_portrait_tagline">{{ ui.pages.pi_portrait_tagline }}</p>
    </div>
    <a class="tool-launch" href="{{ '/pi-portrait/' | relative_url }}" lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="open_tool">{{ ui.editorial.open_tool }}</a>
  </article>
  <article class="tool-entry">
    <div class="tool-preview tool-snake-preview" aria-hidden="true"><span></span><small>4</small></div>
    <div>
      <h3 lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="pi_snake_title">{{ ui.pages.pi_snake_title }}</h3>
      <p lang="{{ interface_lang }}" data-ui-section="editorial" data-ui-key="game" class="editorial-meta">{{ ui.editorial.game }}</p>
      <p lang="{{ interface_lang }}" data-ui-section="pages" data-ui-key="pi_snake_tagline">{{ ui.pages.pi_snake_tagline }}</p>
    </div>
    <a class="tool-launch" href="{{ '/pi_snake/' | relative_url }}" lang="{{ interface_lang }}" data-ui-section="pi_snake" data-ui-key="start">{{ ui.pi_snake.start }}</a>
  </article>
</div>
