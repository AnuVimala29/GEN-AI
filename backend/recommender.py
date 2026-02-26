import csv
import numpy as np
from functools import lru_cache
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

with open('courses.csv', 'r', encoding='utf-8') as f:
    courses = list(csv.DictReader(f))

vectorizer = TfidfVectorizer()
course_vectors = vectorizer.fit_transform([c['skills'] for c in courses])

@lru_cache(maxsize=256)
def recommend_courses(skills_tuple, qualification="", top_n=8):
    user_text = ' '.join(skills_tuple).lower()
    user_vector = vectorizer.transform([user_text])
    similarities = cosine_similarity(user_vector, course_vectors)[0]
    
    exp_weights = {'Beginner': 0.8, 'Intermediate': 1.0, 'Advanced': 1.2, 'Expert': 1.5}
    weight = exp_weights.get(qualification, 1.0)
    
    scored = [(sim * weight, course, sim) for sim, course in zip(similarities, courses)]
    scored.sort(reverse=True, key=lambda x: x[0])
    
    # Lower threshold to 0.001 to show more results
    return [{
        'title': c['title'],
        'description': c['description'],
        'skills': c['skills'],
        'duration': c['duration'],
        'level': c['level'],
        'video_lectures': c['video_lectures'],
        'reading_materials': c['reading_materials'],
        'practice_exercises': c['practice_exercises'],
        'projects': c['projects'],
        'quizzes': c['quizzes'],
        'coding_games': c['coding_games'],
        'live_challenges': c['live_challenges'],
        'instructor': c['instructor'],
        'certificate': c['certificate'],
        'peer_learning': c['peer_learning'],
        'ai_mentor': c['ai_mentor'],
        'match': f"{int(s*100)}%"
    } for _, c, s in scored[:top_n] if s > 0.001]
