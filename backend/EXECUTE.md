# ✅ CORRECT EXECUTION STEPS

## You are currently here:
```
C:\Users\anusv\OneDrive\Desktop\project\backend
```

## Execute in 3 simple steps:

### Step 1: Install Dependencies (One-time only)
```bash
pip install flask flask-cors scikit-learn numpy boto3
```

### Step 2: Run the Server
```bash
python app.py
```

### Step 3: Open Browser
Navigate to: **http://127.0.0.1:5000**

---

## OR Use the Automated Script:

Just double-click: **RUN.bat** (in the backend folder)

---

## Expected Output:

```
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server.
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
```

---

## Test the System:

1. Fill in:
   - Name: "John Doe"
   - Qualification: "Professional"
   - Experience: "Advanced"
   - Skills: "python, machine learning, aws"

2. Click "🚀 Generate My Learning Path"

3. See results with match percentages!

---

## Troubleshooting:

**If you see "ModuleNotFoundError":**
```bash
pip install -r requirements.txt
```

**If port 5000 is busy:**
Edit `app.py` line 34:
```python
app.run(debug=True, port=5001)  # Change to 5001
```

---

**That's it! Your system is ready to run! 🚀**
