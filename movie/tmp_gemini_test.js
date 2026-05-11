require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = ai.getGenerativeModel({ model: 'gemini-pro' });

(async () => {
  try {
    const result = await model.generateContent('Hello world');
    console.log('OK', await result.response.text());
  } catch (err) {
    console.error('ERROR TYPE', err.constructor.name);
    console.error(err);
  }
})();