<div align="center">

# ✨ Prompt Enhancer

**Improve AI prompts, get a quality score, and understand what makes a prompt effective.**

A lightweight browser extension with an Express API powered by Groq.

[Explore the extension](extension/) · [Explore the API](backend/) · [Report an issue](https://github.com/Jatinjain1802/prompt-enhancer/issues)

</div>

---

## Overview

Prompt Enhancer helps turn an initial prompt into a clearer, more specific instruction. From the extension popup, a prompt is sent to a local Node.js backend, which asks a Groq-hosted language model to return:

- **Enhanced prompt** — a revised version of the input.
- **Quality score** — a 0–100 assessment of prompt effectiveness.
- **Explanation** — a short reason behind the score.

> **Project status:** The extension is configured to call a locally running backend. This repository is a development setup, not a hosted service.

## Technology

| Layer | Stack |
| --- | --- |
| Browser extension | Chrome-compatible Manifest V3, HTML, CSS, JavaScript |
| API | Node.js, Express 5 |
| AI provider | Groq chat completions API |
| HTTP / configuration | Axios, CORS, dotenv |

## Project structure

```text
prompt-enhancer/
├── backend/
│   ├── server.js           # Express endpoint and Groq integration
│   ├── package.json
│   └── package-lock.json
├── extension/
│   ├── manifest.json       # Manifest V3 configuration
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
└── LICENSE
```

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/Jatinjain1802/prompt-enhancer.git
cd prompt-enhancer
```

### 2. Configure and start the API

Install backend dependencies:

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```dotenv
GROQ_API_KEY=your_groq_api_key
PORT=5000
```

Then start the backend:

```bash
node server.js
```

The server listens on `http://localhost:5000` by default. A valid Groq API key and network access to Groq are required for enhancements.

### 3. Load the extension

1. Open `chrome://extensions` in a Chromium-based browser.
2. Enable **Developer mode**.
3. Select **Load unpacked** and choose the repository's `extension` folder.
4. Open the extension popup and try a prompt with the backend running.

The extension manifest grants access to `http://localhost:5000/*`. If the backend moves to another host, update the extension configuration accordingly.

## API

### `POST /enhance`

Send a JSON request:

```bash
curl -X POST http://localhost:5000/enhance \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Write a product description"}'
```

The successful response is designed to contain:

```json
{
  "enhanced_prompt": "A clearer and more detailed version of the prompt",
  "score": 78,
  "reason": "Brief explanation of the evaluation"
}
```

The model generates the score, so treat it as qualitative feedback rather than a benchmark. If the model returns invalid JSON, the backend returns the raw generated text in `enhanced_prompt` and sets `score` to `null`. A missing prompt receives HTTP 400, while a Groq request failure returns HTTP 500.

## Development notes

- The backend currently uses the Groq model identifier `openai/gpt-oss-120b`.
- The backend's `package.json` does not currently define a working test script.
- Never commit real API keys or `.env` values.
- Keep the backend running while using the browser extension.

## Possible next steps

- Add automated tests for the API and response parsing.
- Add user-friendly loading and error feedback in the popup.
- Make the API base URL configurable.
- Add deployment guidance once a hosted backend is available.

## License

See [LICENSE](LICENSE) for the repository's license terms.
