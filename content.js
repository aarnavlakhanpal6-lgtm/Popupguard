(() => {
  // 1. Block unsolicited window.open calls unless triggered by a direct, trusted click on a real link
  const nativeOpen = window.open;
  let lastUserInteraction = 0;

  ['pointerdown', 'keydown'].forEach((eventType) => {
    window.addEventListener(
      eventType,
      (e) => {
        if (e.isTrusted) {
          lastUserInteraction = Date.now();
        }
      },
      true
    );
  });

  window.open = function (url, target, features) {
    const timeSinceClick = Date.now() - lastUserInteraction;
    // Block background/delayed popups or calls outside a 500ms trusted interaction window
    if (timeSinceClick > 500) {
      console.info('[PopupGuard] Blocked unsolicited popup:', url);
      return null;
    }
    return nativeOpen.apply(this, arguments);
  };

  // 2. Neutralize invisible full-screen click-hijack overlays
  const cleanOverlays = () => {
    const candidates = document.querySelectorAll('div, a, iframe');
    for (const el of candidates) {
      const style = window.getComputedStyle(el);
      const zIndex = parseInt(style.zIndex, 10);
      const isFixedOrAbsolute = style.position === 'fixed' || style.position === 'absolute';
      const coversViewport =
        el.offsetWidth >= window.innerWidth * 0.85 &&
        el.offsetHeight >= window.innerHeight * 0.85;

      if (isFixedOrAbsolute && coversViewport && zIndex > 999) {
        const isTransparent = parseFloat(style.opacity) < 0.1 || style.backgroundColor === 'transparent';
        if (isTransparent || el.tagName === 'A') {
          el.remove();
          console.info('[PopupGuard] Removed click-hijack overlay');
        }
      }
    }
  };

  const observer = new MutationObserver(() => cleanOverlays());
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();