const articleSections = Array.from(document.querySelectorAll('.article-toc a[href^="#"]'), (link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
})).filter(({ section }) => section);
let activeArticleSection;
let articleFrame = 0;

function updateArticleContents() {
  articleFrame = 0;
  const next = articleSections.findLast(({ section }) => section.getBoundingClientRect().top <= 85);
  if (next === activeArticleSection) return;
  activeArticleSection?.link.removeAttribute('aria-current');
  next?.link.setAttribute('aria-current', 'location');
  activeArticleSection = next;
}

function scheduleArticleContents() {
  if (!articleFrame) articleFrame = requestAnimationFrame(updateArticleContents);
}

window.addEventListener('scroll', scheduleArticleContents, { passive: true });
window.addEventListener('resize', scheduleArticleContents);
updateArticleContents();
