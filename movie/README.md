# 🎬 AI Movie Recommendation System

A modern web application that recommends movies based on your mood using AI.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Clone or download this repository.

2. Navigate to the project directory:
   ```
   cd movie
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Get API keys:
   - **OMDb API**: Sign up at [omdbapi.com](http://www.omdbapi.com/apikey.aspx) and get a free API key.
   - **Gemini API**: Get from Google AI Studio or Google Cloud Console.

5. Update `.env` file with your API keys:
   ```
   OMDB_API_KEY=your_omdb_api_key_here
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

6. Start the server:
   ```
   npm start
   ```

7. Open your browser and go to `http://localhost:3000`

## 🎯 Features

- Mood-based movie search
- AI-powered recommendations with explanations
- Movie comparison
- Modern, responsive UI
- Loading states and error handling

## 🧪 Testing

Test with different moods: happy, sad, stressed, bored, romantic.

## 📁 Project Structure

```
movie/
├── server.js          # Backend server
├── .env               # Environment variables
├── package.json       # Dependencies
└── public/
    ├── index.html     # Frontend HTML
    ├── style.css      # Styles
    └── script.js      # Frontend JavaScript
```

## 🔒 Security

- API keys are stored securely in `.env`
- No keys exposed in frontend
- Input validation

## 📦 Dependencies

- express: Web framework
- axios: HTTP client
- dotenv: Environment variables
- @google/generative-ai: Gemini AI API