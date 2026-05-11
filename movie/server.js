const express = require('express');
const axios = require('axios');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

console.log("OMDB:", process.env.OMDB_API_KEY ? "Loaded" : "Missing");
console.log("Gemini:", process.env.GEMINI_API_KEY ? "Loaded" : "Missing");

// ---------------- MOVIES API ----------------
app.post('/api/movies', async (req, res) => {
  const { mood } = req.body;

  if (!mood) {
    return res.status(400).json({ error: "Mood required" });
  }

  const moodMap = {
    happy: 'comedy',
    sad: 'drama',
    stressed: 'feel good',
    bored: 'action',
    romantic: 'romance'
  };

  const keyword = moodMap[mood.toLowerCase()] || mood;

  try {
    const searchRes = await axios.get(
      `http://www.omdbapi.com/?s=${keyword}&apikey=${process.env.OMDB_API_KEY}`
    );

    if (!searchRes.data.Search) return res.json([]);

    const movies = await Promise.all(
      searchRes.data.Search.slice(0, 6).map(async (movie) => {
        const details = await axios.get(
          `http://www.omdbapi.com/?i=${movie.imdbID}&apikey=${process.env.OMDB_API_KEY}`
        );

        return {
          title: details.data.Title,
          year: details.data.Year,
          poster:
            details.data.Poster !== 'N/A'
              ? details.data.Poster
              : 'https://via.placeholder.com/250x300',
          rating: details.data.imdbRating,
          plot: details.data.Plot
        };
      })
    );

    res.json(movies);

  } catch (err) {
    console.error("OMDB ERROR:", err.message);

    res.json([
      {
        title: "Error Movie",
        year: "2024",
        poster: "https://via.placeholder.com/250x300",
        rating: "N/A",
        plot: "Failed to fetch movies"
      }
    ]);
  }
});


// ---------------- AI RECOMMEND ----------------
app.post('/api/recommend', async (req, res) => {
  const { mood, movies } = req.body;

  if (!movies || movies.length === 0) {
    return res.json({ recommendation: "Get movies first." });
  }

  if (!genAI) {
    return res.json({
      recommendation: `Recommended: ${movies[0].title} 👍`
    });
  }

  const prompt = `
User mood: ${mood}

Movies:
${movies.map((m, i) =>
  `${i + 1}. ${m.title} | Rating: ${m.rating} | Plot: ${m.plot}`
).join('\n')}

IMPORTANT:
- You MUST give full structured output
- Do NOT give only one line
- Minimum 5 lines required

Format EXACTLY:

Best Movie: <name>

Reason:
<2-3 lines explanation>

Comparison:
- Movie 1: <text>
- Movie 2: <text>

Genre & Emotion:
- Movie 1: <genre + emotion>
- Movie 2: <genre + emotion>

Final Verdict:
<clear conclusion>
`;

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-flash-latest'
    });

    const result = await Promise.race([
      model.generateContent(prompt),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), 10000)
      )
    ]);

    const text = result.response.text();

    console.log("FULL AI OUTPUT:\n", text); // 🔥 DEBUG

    res.json({ recommendation: text });

  } catch (err) {
    console.error("AI ERROR:", err.message);

    res.json({
      recommendation: `Recommended: ${movies[0].title}`
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running: http://localhost:3000");
});