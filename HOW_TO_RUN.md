# 🎓 AI Course Recommendation System

## What This Does:
- Takes your **name, qualification, experience, and skills**
- Uses **AI + Machine Learning** to recommend personalized courses
- Shows **match percentages** for each course
- Generates a **custom learning roadmap**

## How to Run (3 Steps):

### Option 1: Double-Click (Easiest)
1. Double-click **START_HERE.bat**
2. Wait for browser to open
3. Done!

### Option 2: Manual
1. Open PowerShell in project folder
2. Run: `cd backend`
3. Run: `pip install flask flask-cors scikit-learn numpy boto3`
4. Run: `python app.py`
5. Open browser: http://127.0.0.1:5000

## How to Use:

1. **Enter your details:**
   - Name: John Doe
   - Qualification: Professional
   - Experience: Advanced
   - Skills: python, machine learning, aws

2. **Click:** "🚀 Generate My Learning Path"

3. **Get Results:**
   - Personalized learning roadmap (6 steps)
   - 8 recommended courses with match %
   - Direct links to courses

## Features:

✅ **Smart Matching** - TF-IDF + Cosine Similarity algorithm
✅ **Experience Weighting** - Adjusts based on your level
✅ **30+ Courses** - Python, Java, AWS, React, ML, etc.
✅ **Match Scores** - See relevance percentage
✅ **Premium UI** - Modern glassmorphism design
✅ **Fast** - Cached results, parallel processing

## Tech Stack:
- Backend: Flask + scikit-learn + numpy
- Frontend: HTML5 + CSS3 + JavaScript
- AI: AWS Bedrock (optional)

---

**That's it! Your system is ready to use! 🚀**
