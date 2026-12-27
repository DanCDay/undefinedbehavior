// Adds a copy button to every code block. Without JavaScript or clipboard
// access there is simply no button.
if (navigator.clipboard) {
  for (const pre of document.querySelectorAll('.post-content pre')) {
    const box = document.createElement('div');
    box.className = 'code-box';
    pre.replaceWith(box);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'copy';
    button.setAttribute('aria-live', 'polite');

    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.replace(/\n$/, ''));
        button.textContent = 'copied';
      } catch {
        button.textContent = 'failed';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = 'copy'; }, 2000);
    });

    box.append(pre, button);
  }
}
