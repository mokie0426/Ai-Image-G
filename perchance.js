/* Perchance is hosted by a third party. Set window.IMAGINE_CONFIG.perchanceUrl
   in config/config.example.js if you prefer a different public generator. */
(function () {
  const cfg = window.IMAGINE_CONFIG || {};
  const frame = document.getElementById('perchance-frame');
  const link = document.querySelector('.external-link');
  const url = cfg.perchanceUrl || 'https://perchance.org/ai-text-to-image-generator';
  if (frame) frame.src = url;
  if (link) link.href = url;
})();
