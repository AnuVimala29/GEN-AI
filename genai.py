from functools import lru_cache

@lru_cache(maxsize=128)
def generate_roadmap(skills_tuple, qualification="", experience=""):
    if isinstance(skills_tuple, str):
        skills = skills_tuple.split(',')
    else:
        skills = list(skills_tuple)
    
    level = "beginner" if qualification.lower() in ['student', 'beginner'] else "advanced"
    
    if level == "beginner":
        return [
            {"step": 1, "description": f"Learn fundamentals: {', '.join(skills[:2])}"},
            {"step": 2, "description": "Complete 2-3 beginner projects with tutorials"},
            {"step": 3, "description": "Practice coding challenges daily (LeetCode, HackerRank)"},
            {"step": 4, "description": "Build a portfolio project showcasing your skills"},
            {"step": 5, "description": "Apply for internships or entry-level positions"}
        ]
    else:
        return [
            {"step": 1, "description": f"Master advanced concepts in {', '.join(skills[:2])}"},
            {"step": 2, "description": "Build 3-5 production-grade projects"},
            {"step": 3, "description": "Contribute to open-source projects"},
            {"step": 4, "description": "Earn professional certifications (AWS, Azure, etc.)"},
            {"step": 5, "description": "Mentor others and build your personal brand"}
        ]
