/* Registers the service worker that keeps Shelf Life usable offline on this device. */
(function registerOfflineSupport() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  // Unprompted notice: styled like other toasts, but clicks pass through to the screen below.
  function notify(message) {
    const note = document.createElement('div');
    note.className = 'toast passive'; note.setAttribute('role', 'status'); note.textContent = message;
    (document.getElementById('app') || document.body).appendChild(note);
    setTimeout(() => note.remove(), 4000);
  }
  window.addEventListener('load', () => {
    // First install on this device: no worker controls the page yet.
    const firstInstall = !navigator.serviceWorker.controller;
    // A relative URL keeps the worker and its scope inside the GitHub Pages repository path.
    navigator.serviceWorker.register('sw.js', { scope: './' })
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        window.ShelfLifeOfflineReady = true;
        if (firstInstall) notify('Shelf Life is now saved for offline use on this device.');
      })
      .catch(error => console.warn('Offline support unavailable:', error?.message || error));
  });
})();
