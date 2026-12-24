# OmniVoice Urdu voice service

OmniVoice (k2-fsa/OmniVoice, Apache-2.0) is a Python/PyTorch TTS model. It cannot run inside GitHub Pages or a Vercel serverless function; it needs a GPU host.

1. On a CUDA GPU machine: install PyTorch for your CUDA version, then `pip install -r requirements.txt`
2. Run: `uvicorn app:app --host 0.0.0.0 --port 8001`
3. Put it behind HTTPS, then set `OMNIVOICE_URL=https://your-gpu-host` in Vercel env and redeploy.
4. The app calls `/api/tts`; until the service is live it falls back to the browser Urdu voice.

No API keys are stored in this repo.
