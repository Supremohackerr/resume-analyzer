require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const Groq = require('groq-sdk');
const mongoose = require('mongoose');
const authRoutes = require('./auth');
const { extractText } = require('./utils/parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log('MongoDB error:', err));

app.use('/auth', authRoutes);

const upload = multer({ storage: multer.memoryStorage() });
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/analyze', upload.single('resume'), async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'No resume file uploaded.' });
    }
    if (!jobDescription) {
      return res.status(400).json({ error: 'Job description is required.' });
    }

    const resumeText = await extractText(req.file);

    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'user',
          content: `You are an expert ATS (Applicant Tracking System) and resume analyzer. Analyze this resume against the job description very carefully and return ONLY a JSON object with no extra text, no markdown, no backticks.

Resume:
${resumeText}

Job Description:
${jobDescription}

Calculate the following carefully:

1. overall_score (0-100): Overall resume quality score
2. match_percentage (0-100): How well resume matches job description
3. ats_score (0-100): Real ATS score calculated by:
   - Keyword match percentage (40% weight)
   - Presence of standard sections like Experience, Education, Skills (20% weight)
   - Measurable achievements with numbers (20% weight)
   - Job title relevance (20% weight)
4. ats_breakdown: Object with individual ATS checks
5. strengths: Array of 3-4 specific strengths
6. weaknesses: Array of 3-4 specific weaknesses
7. missing_keywords: Array of important keywords from job description missing in resume
8. suggestions: Array of 4-5 specific actionable improvements
9. sections_found: Array of resume sections detected
10. sections_missing: Array of important sections not found

Return this exact JSON format:
{
  "score": 75,
  "match_percentage": 70,
  "ats_score": 68,
  "ats_breakdown": {
    "keyword_match": 72,
    "sections_present": 80,
    "measurable_achievements": 60,
    "job_title_relevance": 65
  },
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2", "weakness 3"],
  "missing_keywords": ["keyword1", "keyword2", "keyword3"],
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3", "suggestion 4"],
  "sections_found": ["Experience", "Education", "Skills"],
  "sections_missing": ["Summary", "Certifications"]
}`
        }
      ],
      temperature: 0.5,
      max_tokens: 1024,
    });

    const rawText = completion.choices[0].message.content;
    const cleaned = rawText.replace(/```json|```/g, '').trim();
    const analysis = JSON.parse(cleaned);

    res.json(analysis);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});