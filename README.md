# 🎓 AI-Powered Course Recommendation System

An advanced, personalized course recommendation system powered by AI that analyzes your profile, skills, and experience to provide tailored learning paths.

## ✨ Features

### 🤖 Advanced AI Recommendations
- **TF-IDF Vectorization**: Uses machine learning for semantic course matching
- **Cosine Similarity**: Calculates precise match scores between your skills and courses
- **Experience-Based Weighting**: Adjusts recommendations based on your experience level
- **AWS Bedrock Integration**: Generates personalized learning roadmaps using Claude AI

### 🎯 Personalized Matching
- Profile-based recommendations (name, qualification, experience)
- Smart skill analysis with match percentage
- 30+ curated courses across multiple platforms
- Real-time course relevance scoring

### ⚡ Performance Optimized
- LRU caching for instant repeated queries
- Parallel execution (ThreadPoolExecutor) for Gen AI + recommendations
- Pre-computed TF-IDF vectors for fast similarity calculations
- Efficient numpy operations

### 🎨 Premium UI/UX
- Modern glassmorphism design
- Smooth animations and transitions
- Responsive layout for all devices
- Interactive course cards with hover effects

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- AWS Account (optional, for AI roadmap generation)

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Configure AWS (Optional - for AI roadmap)**
```bash
aws configure
# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Default region: us-east-1
```

4. **Run the application**
```bash
python app.py
```

Server will start at `http://127.0.0.1:5000`

### Frontend Access

Open your browser and navigate to:
```
http://127.0.0.1:5000
```

## 📖 Usage Guide

1. **Enter Your Profile**
   - Full Name
   - Qualification (Student/Graduate/Professional/Expert)
   - Experience Level (Beginner/Intermediate/Advanced/Expert)

2. **Add Your Skills**
   - Enter comma-separated skills
   - Example: `python, machine learning, aws, react`

3. **Generate Recommendations**
   - Click "🚀 Generate My Learning Path"
   - View personalized roadmap
   - Browse matched courses with relevance scores

## 🏗️ System Architecture

```
┌─────────────────┐
│   Frontend      │
│   (HTML/CSS/JS) │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Flask Backend  │
│  (Python API)   │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌─────────┐ ┌──────────────┐
│ TF-IDF  │ │ AWS Bedrock  │
│ Engine  │ │ (Claude AI)  │
└─────────┘ └──────────────┘
```

## 🔧 Technical Stack

### Backend
- **Flask**: Web framework
- **scikit-learn**: ML-based recommendations (TF-IDF, cosine similarity)
- **numpy**: Efficient numerical operations
- **boto3**: AWS Bedrock integration
- **ThreadPoolExecutor**: Parallel processing

### Frontend
- **HTML5**: Structure
- **CSS3**: Modern glassmorphism design
- **Vanilla JavaScript**: Dynamic interactions
- **Fetch API**: Async communication

## 📊 Recommendation Algorithm

1. **Skill Vectorization**: Convert user skills to TF-IDF vectors
2. **Similarity Calculation**: Compute cosine similarity with course vectors
3. **Experience Weighting**: Apply multipliers based on experience level
   - Beginner: 0.8x
   - Intermediate: 1.0x
   - Advanced: 1.2x
   - Expert: 1.5x
4. **Ranking**: Sort by weighted similarity scores
5. **Filtering**: Return top 8 courses with >1% match

## 🎨 UI Features

- **Glassmorphism**: Modern frosted glass effect
- **Animated Background**: Floating gradient circles
- **Smooth Transitions**: Cubic-bezier animations
- **Hover Effects**: Interactive course cards
- **Match Badges**: Visual relevance indicators
- **Responsive Design**: Mobile-friendly layout

## 📁 Project Structure

```
project/
├── backend/
│   ├── static/
│   │   ├── style.css      # Premium UI styles
│   │   └── script.js      # Frontend logic
│   ├── templates/
│   │   └── index.html     # Main page
│   ├── app.py             # Flask application
│   ├── recommender.py     # ML recommendation engine
│   ├── genai.py           # AI roadmap generator
│   ├── courses.csv        # Course database
│   └── requirements.txt   # Python dependencies
└── README.md
```

## 🔐 AWS Configuration (Optional)

For AI-powered roadmap generation:

1. Create AWS account
2. Enable AWS Bedrock with Claude access
3. Configure credentials:
```bash
aws configure
```

Without AWS, the system uses fallback roadmap generation.

## 🚀 Performance Optimizations

- **Caching**: LRU cache (256 entries) for repeated queries
- **Vectorization**: Pre-computed TF-IDF matrix
- **Parallel Processing**: Simultaneous AI + recommendation generation
- **Efficient Algorithms**: O(n) similarity calculations with numpy

## 🎯 Future Enhancements

- [ ] User authentication and profile saving
- [ ] Course completion tracking
- [ ] Skill gap analysis
- [ ] Career path recommendations
- [ ] Integration with more course platforms
- [ ] Collaborative filtering
- [ ] Learning progress dashboard

## 📝 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions welcome! Please feel free to submit pull requests.

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ using Flask, scikit-learn, and AWS Bedrock**
