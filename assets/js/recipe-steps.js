const methodHeading = document.getElementById('recipe-method');
const methodList = methodHeading?.nextElementSibling;

if (methodList?.tagName === 'OL' && methodList.children.length > 0) {
  const markers = Array.from(methodList.children, (step, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'recipe-step-marker';
    button.id = `recipe-step-${index + 1}`;
    button.textContent = String(index + 1).padStart(2, '0');
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-labelledby', `${methodHeading.id} ${button.id}`);
    const instruction = document.createElement('div');
    instruction.append(...step.childNodes);
    step.append(button, instruction);
    return button;
  });
  methodList.classList.add('recipe-method-list');

  for (const marker of markers) {
    marker.addEventListener('click', () => {
      const active = marker.getAttribute('aria-pressed') !== 'true';
      for (const button of markers) {
        button.setAttribute('aria-pressed', String(button === marker && active));
      }
    });
  }
}
