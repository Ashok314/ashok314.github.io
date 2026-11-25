const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const button of document.querySelectorAll('.review-disc-button')) {
  const disc = button.querySelector('.review-dvd');
  button.disabled = false;
  button.addEventListener('click', () => {
    if (reducedMotion.matches) return;

    for (const animation of disc.getAnimations()) animation.cancel();
    disc.animate(
      { transform: ['rotate(0turn)', 'rotate(2turn)'] },
      { duration: 850, easing: 'cubic-bezier(.2,.7,.25,1)' }
    );
  });
}
