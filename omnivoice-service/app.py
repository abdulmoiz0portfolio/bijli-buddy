"""OmniVoice Urdu TTS service. Run on a GPU host (CUDA), not Vercel/Pages.
pip install -r requirements.txt && uvicorn app:app --host 0.0.0.0 --port 8001
Then set OMNIVOICE_URL=https://your-gpu-host in Vercel env for api/tts.js.
"""
import io, os
import soundfile as sf
import torch
from fastapi import FastAPI, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel, Field
from omnivoice import OmniVoice

app = FastAPI(title="Watt Saver OmniVoice")
_model = None

def model():
    global _model
    if _model is None:
        device = os.getenv("OMNIVOICE_DEVICE", "cuda:0" if torch.cuda.is_available() else "cpu")
        _model = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map=device, dtype=torch.float16)
    return _model

class TTSIn(BaseModel):
    text: str = Field(min_length=1, max_length=1200)
    language: str = "ur"

@app.get("/health")
def health():
    return {"ok": True, "cuda": torch.cuda.is_available()}

@app.post("/tts")
def tts(body: TTSIn):
    if body.language != "ur":
        raise HTTPException(400, "Only Urdu (ur) is enabled.")
    audio = model().generate(text=body.text, instruct="female, low pitch")
    buf = io.BytesIO()
    sf.write(buf, audio[0], 24000, format="WAV")
    return Response(buf.getvalue(), media_type="audio/wav")
