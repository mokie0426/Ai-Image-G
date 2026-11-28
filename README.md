# Imagine AI

A responsive image-generation UI with two modes: an embedded Perchance generator and a Custom AI client that sends requests to your own server-side API. This project is static frontend code; the custom API is intentionally not bundled because provider credentials must remain server-side.

## Run locally

From this folder, run a static web server (do not open `index.html` as a `file://` URL, since browsers may block iframe/network behavior):

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Perchance mode

The Perchance tab embeds `https://perchance.org/ai-text-to-image-generator` by default. Some third-party pages may block iframe embedding or change their URLs; if the embed is unavailable, use the open-in-new-tab link. To use another public Perchance generator, edit `perchanceUrl` in `config/config.example.js`. Perchance is an external service and its terms/privacy practices apply.

## Connect Custom AI securely

1. Deploy a backend route on a server you control and configure `apiEndpoint` in `config/config.example.js` to that route (for example `/api/generate`).
2. Keep the provider API key in the backend's environment/secrets manager. **Never put it in `config.example.js`, HTML, or any browser JavaScript.**
3. Have the backend authenticate/rate-limit callers, validate inputs, enforce provider and spending limits, and call your chosen compatible image-generation provider.
4. The frontend sends this JSON via POST:

```json
{
  "prompt": "A tiny astronaut tending a garden on the moon",
  "negativePrompt": "blurry, watermark",
  "style": "anime",
  "aspect": "square"
}
```

5. Return JSON in one of these forms:

```json
{ "imageUrl": "https://your-server.example/generated/image.png" }
```

or

```json
{ "imageBase64": "...", "mimeType": "image/png" }
```

For errors, return a non-2xx response such as `{ "error": "Readable explanation" }`. For cross-origin APIs, configure restrictive CORS for your own site and appropriate authentication; same-origin hosting is recommended. Avoid returning provider credentials or private diagnostic details.

The included custom mode displays a setup message until `apiEndpoint` is changed. No image generation API, API key, or backend is bundled, so configure a provider to enable generation.

## Included features

- Dark purple responsive studio layout
- Perchance and Custom AI mode switch
- Prompt and negative prompt fields
- Anime, photorealistic, 3D and fantasy style options
- Square, portrait and landscape format options
- Recent generation gallery (up to 12, stored in this browser)
- Download action for images returned by the custom endpoint

## Notes

Images/history are held in the current page session; there is no database or cross-device history. Browser downloads of cross-origin image URLs may be subject to the remote server's CORS behavior. The project uses Google Fonts when online and falls back to system fonts offline.
