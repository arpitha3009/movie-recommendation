
import google.generativeai as genai

# 🔑 Paste your Gemini API key here
genai.configure(api_key="AIzaSyAijPIDZy-U6DwpdOesTWr3EdGdlVv_9-Q")

print("Available Models:\n")

try:
    models = genai.list_models()

    for m in models:
        print(f"Name: {m.name}")
        print(f"Supported methods: {m.supported_generation_methods}")
        print("-" * 50)

except Exception as e:
    print("Error:", e)