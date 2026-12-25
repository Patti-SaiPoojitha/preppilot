import json
import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")


class GeminiService:

    @staticmethod
    def generate(prompt: str):

        response = client.models.generate_content(
            model=MODEL,
            contents=prompt
        )

        return response.text

    @staticmethod
    def generate_json(prompt: str):

        response = client.models.generate_content(
            model=MODEL,
            contents=prompt
        )

        text = response.text.strip()

        if text.startswith("```json"):
            text = text.replace("```json", "")
            text = text.replace("```", "")

        return json.loads(text)