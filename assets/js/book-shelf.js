function fitSpineText(book) {
  const available = book.querySelector('svg').viewBox.baseVal.height - 16;
  for (const label of book.querySelectorAll('.review-spine-title, .review-spine-author')) {
    const length = label.getComputedTextLength();
    if (length > available) {
      const size = Number(label.getAttribute('font-size'));
      label.setAttribute('font-size', Math.max(size * .75, size * available / length));
      if (label.getComputedTextLength() > available) {
        label.setAttribute('textLength', available);
        label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
    }
  }
}

for (const book of document.querySelectorAll('.review-shelf-books .review-book-link')) {
  fitSpineText(book);
}
