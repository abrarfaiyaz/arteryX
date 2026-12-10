(() => {
  const copyIcon = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
  const checkIcon = '<path d="m5 12 4 4L19 6"/>';
  const icon = paths => '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  const timers = new WeakMap();

  document.querySelectorAll('pre[data-copy-label]').forEach(pre => {
    const block = document.createElement('div');
    block.className = 'copy-command';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-command__button';
    button.setAttribute('data-copy-command', '');
    button.setAttribute('aria-label', pre.dataset.copyLabel);
    button.title = pre.dataset.copyLabel;
    button.innerHTML = icon(copyIcon);
    const status = document.createElement('span');
    status.className = 'copy-command__status';
    status.setAttribute('role', 'status');
    pre.replaceWith(block);
    block.append(pre, button, status);
  });

  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-copy-command]');
    if (!button) return;

    const block = button.closest('.copy-command');
    const command = block.querySelector('code').textContent;
    const status = block.querySelector('[role="status"]');
    clearTimeout(timers.get(button));
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(command);
      button.innerHTML = icon(checkIcon);
      button.setAttribute('data-copied', '');
      status.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(block.querySelector('code'));
      selection.removeAllRanges();
      selection.addRange(range);
      button.innerHTML = icon(copyIcon);
      button.removeAttribute('data-copied');
      status.textContent = 'Could not copy automatically. Copy the selected command.';
    }
    timers.set(button, setTimeout(() => {
      button.innerHTML = icon(copyIcon);
      button.removeAttribute('data-copied');
      status.textContent = '';
    }, 2500));
  });
})();
