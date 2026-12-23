# Free AI without an account: what is already connected

The application can answer without any subscription thanks to AI services that are **really free, without an account or key**, connected in each of your OmniRoute instances.

## What is available

| Service | What for | Limit (per Internet address of this PC) |
|---|---|---|
| **Kilo Gateway** | chat (Nemotron 3 Super 120B, automatic selection “kilo-auto/free”) | 200 requests per hour |
| **OVHcloud AI Endpoints** | chat (Llama 3.3 70B, gpt-oss-120b, Qwen 3.5 397B, Mistral), **image analysis** (Qwen2.5-VL), **images** (Stable Diffusion XL), **transcription** (Whisper) | 2 requests per minute and per model |
| **UncloseAI** | chat (one Qwen model), slower | not published |

The limits apply to the whole computer: all instances share them. When one is reached, the application automatically moves to another model or another resource.

## Where to see it

- **Settings › OmniRoute › Free providers without an account**: state in each instance, button to connect or reconnect.
- **Settings › Control centre**: 🆓 card (active connections, problems).
- Below a response: “actual provider” shows which service answered.

## Good to know

- These services receive the text (and attached images) of your requests: **do not send them anything confidential**. A temporary chat prevents traces on your computer and in OmniRoute, not at the service.
- OVHcloud images are **square** (1024 × 1024): for a banner or a phone wallpaper, another engine is tried first.
- For more quota, create free accounts yourself (Pollinations, NVIDIA, Gemini…): the list and the steps are in `ACTIONS-MANUELLES-FOURNISSEURS.md` (in French).
