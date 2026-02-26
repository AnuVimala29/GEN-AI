from flask import Flask, request, jsonify, render_template, session, redirect, url_for
from flask_cors import CORS
from recommender import recommend_courses
from genai import generate_roadmap
from concurrent.futures import ThreadPoolExecutor
import database
import os

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-this-in-production-12345'
CORS(app)
executor = ThreadPoolExecutor(max_workers=2)

@app.route("/")
def home():
    # Clear any existing session to force login
    session.clear()
    return render_template('login.html')

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    success, message = database.register_user(data['username'], data['password'], data['email'])
    return jsonify({'success': success, 'message': message})

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    success, user_id = database.login_user(data['username'], data['password'])
    if success:
        session['user_id'] = user_id
        return jsonify({'success': True})
    return jsonify({'success': False, 'message': 'Invalid credentials'})

@app.route('/logout')
def logout():
    session.pop('user_id', None)
    return redirect(url_for('home'))

@app.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('home'))
    return render_template('dashboard.html')

@app.route('/profile')
def get_profile():
    if 'user_id' not in session:
        return jsonify({'error': 'Not logged in'})
    user_profile = database.get_user_profile(session['user_id'])
    return jsonify(user_profile if user_profile else {})

@app.route('/update-profile', methods=['POST'])
def update_profile():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Not logged in'})
    try:
        data = request.json
        database.update_profile(session['user_id'], data['name'], data['qualification'], 
                               data['experience'], data['skills'])
        return jsonify({'success': True, 'message': 'Profile updated'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)})

@app.route('/achievements')
def get_achievements():
    if 'user_id' not in session:
        return jsonify([])
    return jsonify(database.get_achievements(session['user_id']))

@app.route('/daily-stats')
def get_daily_stats():
    if 'user_id' not in session:
        return jsonify({'minutes': 0})
    minutes = database.get_daily_stats(session['user_id'])
    return jsonify({'minutes': minutes})

@app.route('/add-learning', methods=['POST'])
def add_learning():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Not logged in'})
    try:
        data = request.json
        database.add_daily_learning(session['user_id'], data['minutes'], data['courses'])
        return jsonify({'success': True, 'message': 'Learning logged'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)})

@app.route('/all-courses')
def get_all_courses():
    try:
        import csv
        courses_list = []
        with open('courses.csv', 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for course in reader:
                courses_list.append({
                    'title': course['title'],
                    'description': course['description'],
                    'skills': course['skills'],
                    'duration': course['duration'],
                    'level': course['level'],
                    'video_lectures': course['video_lectures'],
                    'reading_materials': course['reading_materials'],
                    'practice_exercises': course['practice_exercises'],
                    'projects': course['projects'],
                    'quizzes': course['quizzes'],
                    'coding_games': course['coding_games'],
                    'live_challenges': course['live_challenges'],
                    'instructor': course['instructor'],
                    'certificate': course['certificate'],
                    'peer_learning': course['peer_learning'],
                    'ai_mentor': course['ai_mentor']
                })
        return jsonify({'courses': courses_list})
    except Exception as e:
        return jsonify({'courses': [], 'error': str(e)})

@app.route("/recommend", methods=["POST"])
def recommend():
    if 'user_id' not in session:
        return jsonify({"error": "Not logged in"}), 401
    
    data = request.json
    skills = tuple(data.get("skills", []))
    name = data.get("name", "")
    qualification = data.get("qualification", "")
    experience = data.get("experience", "")
    career_goal = data.get("careerGoal", "")
    learning_style = data.get("learningStyle", "")
    time_commitment = data.get("timeCommitment", "")
    
    if not skills:
        return jsonify({"error": "No skills provided"}), 400
    
    future_courses = executor.submit(recommend_courses, skills, experience)
    future_roadmap = executor.submit(generate_roadmap, skills, qualification, experience)
    
    return jsonify({
        "user_profile": {
            "name": name, 
            "qualification": qualification, 
            "experience": experience,
            "careerGoal": career_goal,
            "learningStyle": learning_style,
            "timeCommitment": time_commitment
        },
        "recommended_courses": future_courses.result(),
        "roadmap": future_roadmap.result()
    })

if __name__ == "__main__":
    database.init_db()
    app.run(debug=True, threaded=True)
