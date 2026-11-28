/* Browser client only calls your own server-side endpoint. Never put provider keys here. */
(function () {
  window.ImagineCustomAI = {
    async generate(payload) {
      const endpoint = window.IMAGINE_CONFIG && window.IMAGINE_CONFIG.apiEndpoint;
      if (!endpoint || endpoint.includes('YOUR_SERVER')) {
        throw new Error('Custom AI is not connected yet. Configure apiEndpoint in config/config.example.js and implement the server route described in README.md.');
      }
      let response;
      try {
        response = await fetch(endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin', body: JSON.stringify(payload)
        });
      } catch (_) {
        throw new Error('Could not reach your image API. Check the endpoint and server availability.');
      }
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || `Image service returned HTTP ${response.status}.`);
      }
      const data = await response.json();
      if (!data.imageUrl && !data.imageBase64) throw new Error('The server response must include imageUrl or imageBase64.');
      return data.imageUrl || `data:${data.mimeType || 'image/png'};base64,${data.imageBase64}`;
    }
  };
})();
