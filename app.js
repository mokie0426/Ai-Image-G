(() => {
  const tabs = [...document.querySelectorAll('.mode-tab')];
  const customPanel = document.getElementById('custom-panel');
  const perchancePanel = document.getElementById('perchance-panel');
  const note = document.getElementById('mode-note');
  const prompt = document.getElementById('prompt');
  const negativePrompt = document.getElementById('negative-prompt');
  const button = document.getElementById('generate');
  const stage = document.getElementById('preview-stage');
  const result = document.getElementById('result-image');
  const download = document.getElementById('download');
  const actions = document.getElementById('result-actions');
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const gallery = document.getElementById('gallery');
  const counter = document.getElementById('history-count');
  let mode = 'custom';
  let history = [];
  const setHidden = (element, hidden) => element.classList.toggle('hidden', hidden);

  tabs.forEach(tab => tab.addEventListener('click', () => {
    mode = tab.dataset.mode;
    tabs.forEach(item => { const active = item === tab; item.classList.toggle('active', active); item.setAttribute('aria-selected', String(active)); });
    const isCustom = mode === 'custom';
    setHidden(customPanel, !isCustom);
    setHidden(perchancePanel, isCustom);
    setHidden(note, !isCustom);
  }));

  function showImage(url, text) {
    result.src = url;
    result.alt = text ? `Generated image: ${text}` : 'Generated artwork';
    download.href = url;
    download.download = `imagine-ai-${new Date().toISOString().slice(0,10)}.png`;
    setHidden(result, false); setHidden(actions, false);
    stage.querySelector('.empty-art')?.classList.add('hidden');
    stage.querySelector('.empty-copy')?.classList.add('hidden');
    setHidden(loading, true); setHidden(error, true);
  }
  function renderGallery() {
    counter.textContent = `${history.length} / 12`;
    if (!history.length) { gallery.innerHTML = '<div class="gallery-empty">Your generated images will appear here.</div>'; return; }
    gallery.innerHTML = '';
    history.forEach(item => {
      const b = document.createElement('button'); b.className = 'gallery-item'; b.title = item.prompt || 'Generated image';
      const img = document.createElement('img'); img.src = item.url; img.alt = item.prompt || 'Generated image'; b.appendChild(img);
      b.addEventListener('click', () => showImage(item.url, item.prompt)); gallery.appendChild(b);
    });
  }
  button.addEventListener('click', async () => {
    const text = prompt.value.trim();
    if (!text) { prompt.focus(); prompt.style.borderColor = '#ed83d0'; setTimeout(() => prompt.style.borderColor = '', 1200); return; }
    button.disabled = true; setHidden(loading, false); setHidden(error, true); setHidden(result, true); setHidden(actions, true);
    stage.querySelector('.empty-art')?.classList.add('hidden'); stage.querySelector('.empty-copy')?.classList.add('hidden');
    try {
      const url = await window.ImagineCustomAI.generate({prompt:text, negativePrompt:negativePrompt.value.trim(), style:document.getElementById('style').value, aspect:document.getElementById('aspect').value});
      showImage(url, text); history.unshift({url, prompt:text}); history = history.slice(0,12); renderGallery();
    } catch (e) {
      setHidden(loading, true); error.textContent = e.message || 'Generation failed.'; setHidden(error, false);
    } finally { button.disabled = false; }
  });
  result.addEventListener('error', () => { setHidden(result, true); setHidden(actions, true); error.textContent = 'The image could not be loaded. Check the URL and server access settings.'; setHidden(error, false); });
  document.getElementById('clear-gallery').addEventListener('click', () => { history = []; renderGallery(); });
  renderGallery();
})();
