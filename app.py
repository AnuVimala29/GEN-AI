from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import sys
import os

# Add backend to path and change to backend directory
backend_dir = os.path.join(os.path.dirname(__file__), 'backend')
sys.path.insert(0, backend_dir)
os.chdir(backend_dir)

from recommender import recommend_courses
from genai import generate_roadmap
from concurrent.futures import ThreadPoolExecutor

app = Flask(__name__, 
            template_folder='templates',
            static_folder='static')
CORS(app)
executor = ThreadPoolExecutor(max_workers=2)

@app.route("/")
def home():
    return render_template('index.html')

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    skills = tuple(data.get("skills", []))
    name = data.get("name", "")
    qualification = data.get("qualification", "")
    experience = data.get("experience", "")
    
    if not skills:
        return jsonify({"error": "No skills provided"}), 400
    
    future_courses = executor.submit(recommend_courses, skills, experience)
    future_roadmap = executor.submit(generate_roadmap, skills, qualification, experience)
    
    return jsonify({
        "user_profile": {"name": name, "qualification": qualification, "experience": experience},
        "recommended_courses": future_courses.result(),
        "roadmap": future_roadmap.result()
    })

if __name__ == "__main__":
    app.run(debug=True, threaded=True)
