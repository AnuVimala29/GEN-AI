# 🚀 Quick Installation Guide

## Step 1: Install Dependencies

Open Command Prompt in the project folder and run:

```bash
cd backend
pip install -r requirements.txt
```

This installs:
- Flask (web framework)
- scikit-learn (ML engine)
- numpy (fast calculations)
- boto3 (AWS integration - optional)
- flask-cors (API support)

## Step 2: Start the Server

### Option A: Double-click START.bat (Easiest)
Just double-click the `START.bat` file in the project root.

### Option B: Command Line
```bash
cd backend
python app.py
```

You should see:
```
 * Running on http://127.0.0.1:5000
```

## Step 3: Open in Browser

Navigate to: **http://127.0.0.1:5000**

## Step 4: Test the System

1. **Fill in your profile**:
   - Name: Your Name
   - Qualification: Select one (Student/Graduate/Professional/Expert)
   - Experience: Select one (Beginner/Intermediate/Advanced/Expert)

2. **Enter skills** (comma-separated):
   ```
   python, machine learning, aws
   ```

3. **Click**: "🚀 Generate My Learning Path"

4. **View results**:
   - Your personalized profile card
   - AI-generated learning roadmap (6 steps)
   - 8 recommended courses with match percentages

## Troubleshooting

### Error: "Module not found"
**Solution**: Install dependencies
```bash
pip install -r backend/requirements.txt
```

### Error: "Port already in use"
**Solution**: Change port in `backend/app.py`:
```python
app.run(debug=True, port=5001)  # Change 5000 to 5001
```

### AWS Bedrock not working
**Solution**: System works without AWS! It uses fallback roadmap generation.

To enable AWS Bedrock (optional):
```bash
aws configure
# Enter your AWS credentials
```

## System Requirements

- **Python**: 3.8 or higher
- **RAM**: 2GB minimum
- **Disk**: 500MB for dependencies
- **Browser**: Chrome, Firefox, Edge, Safari (latest versions)

## What to Expect

### Performance
- First query: ~2-3 seconds (AI generation)
- Cached queries: <100ms (instant)
- Parallel processing for speed

### Recommendations
- 8 courses per query
- Match scores: 1-100%
- Sorted by relevance

### UI Features
- Smooth animations
- Glassmorphism design
- Responsive layout
- Interactive hover effects

## Next Steps

1. ✅ Install dependencies
2. ✅ Start server
3. ✅ Test with sample data
4. ✅ Explore different skill combinations
5. ✅ Check match percentages
6. ✅ View personalized roadmaps

## Need Help?

Check these files:
- `README.md` - Full documentation
- `ENHANCEMENTS.md` - What's new
- `backend/courses.csv` - Available courses

---

**Enjoy your AI-powered course recommendations! 🎓✨**
