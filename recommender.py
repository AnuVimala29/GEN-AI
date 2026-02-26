import csv
from functools import lru_cache

with open('backend/courses.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    courses = list(reader)

@lru_cache(maxsize=128)
def recommend_courses(skills_tuple, qualification="", top_n=5):
    if isinstance(skills_tuple, str):
        skills_tuple = tuple(skills_tuple.split(','))
    
    user_skills = set(' '.join(skills_tuple).lower().split())
    
    scores = []
    for course in courses:
        course_skills = set(course['skills'].lower().split())
        score = len(user_skills & course_skills)
        
        if qualification.lower() in ['beginner', 'student'] and 'fundamentals' in course['title'].lower():
            score += 2
        elif qualification.lower() in ['graduate', 'professional'] and any(x in course['title'].lower() for x in ['advanced', 'specialization', 'professional']):
            score += 2
            
        scores.append((score, course))
    
    scores.sort(reverse=True, key=lambda x: x[0])
    return [course for _, course in scores[:top_n]]
