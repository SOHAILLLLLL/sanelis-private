/*
 * Sanelis: fallback for the product card "Buy Now" button (snippets/product-item.liquid).
 * GoKwik (snippets/gokwik.liquid) normally claims this button in the capture phase and
 * marks it with data-gokwik-processed; this handler only runs when it does not.
 * A cart permalink buys just this variant and leaves the shopper's existing cart untouched.
 * Loaded once (deferred) from layout/theme.liquid.
 */
(function () {
  if (window.buyNowInit) return;
  window.buyNowInit = true;

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.buy-now-btn');
    if (!btn || btn.dataset.gokwikProcessed) return;
    e.preventDefault();
    var form = btn.closest('form');
    var msg = form ? form.querySelector('.sanelis-buy-now-error') : null;
    var variantId = btn.dataset.variantId;
    if (!/^\d+$/.test(variantId || '')) {
      if (msg) {
        msg.textContent = msg.dataset.message;
        msg.hidden = false;
      }
      return;
    }
    if (msg) msg.hidden = true;
    btn.disabled = true;
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
    if (root.charAt(root.length - 1) !== '/') root += '/';
    window.location.href = root + 'cart/' + variantId + ':1';
  });

  // Re-enable buttons when the page is restored from the back/forward cache.
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    document.querySelectorAll('.buy-now-btn[disabled]').forEach(function (b) {
      if (b.dataset.variantId) b.disabled = false;
    });
  });
})();
