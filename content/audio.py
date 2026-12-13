import base64
import io
import json
import os
import time
from pathlib import Path
from google import genai
from pydub import AudioSegment

STYLE_PROMPT = "slow, soft, gentle, unhurried, calming Mandarin Chinese meditation voice"
MODEL_ID = "gemini-3.8-flash-lite-tts"
VOICE_NAME = "Callirrhoe"
OUT_DIR = Path("output_audio")


def main():
  api_key = os.environ.get("GEMINI_API_KEY")
  if not api_key:
    raise RuntimeError("Set GEMINI_API_KEY in your environment first.")

  OUT_DIR.mkdir(parents=True, exist_ok=True)
  client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})

  with open("guided.zh.json", "r", encoding="utf-8") as f:
    data = json.load(f)

  for topic in data["topics"]:
    topic_id = topic["id"]
    for idx, phrase in enumerate(topic["phrases"]):
      text = phrase["text"]
      out_path = OUT_DIR / f"{topic_id}-{idx}.mp3"
      if out_path.exists():
        continue

      interaction = client.interactions.create(
          model=MODEL_ID,
          input=[{
              "type": "user_input",
              "content": [{
                  "type": "text",
                  "text": text,
                  "annotations": [{
                      "type": "speech_metadata",
                      "style": STYLE_PROMPT,
                  }],
              }],
          }],
          response_format={"type": "audio"},
          generation_config={
              "speech_config": [{"voice": VOICE_NAME}],
          },
      )

      audio_b64 = interaction.output_audio.data
      wav_bytes = base64.b64decode(audio_b64)
      segment = AudioSegment.from_file(io.BytesIO(wav_bytes), format="wav")
      segment.export(out_path, format="mp3")
      print(f"Saved {out_path}")
      time.sleep(2)


if __name__ == "__main__":
  main()