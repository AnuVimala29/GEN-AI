from recommender import recommend_courses
from genai import generate_roadmap

print("=" * 60)
print("AI-Powered Course Recommender - Terminal Version")
print("=" * 60)

# Demo data
name = "Anu"
skills = ["python", "machine learning", "aws"]
qualification = "graduate"
experience = "2 years"

print(f"\nName: {name}")
print(f"Skills: {', '.join(skills)}")
print(f"Qualification: {qualification}")
print(f"Experience: {experience}")

print("\n" + "=" * 60)
print("GENERATING RECOMMENDATIONS...")
print("=" * 60)

courses = recommend_courses(tuple(skills), qualification)
roadmap = generate_roadmap(tuple(skills), qualification, experience)

print(f"\nUSER PROFILE")
print(f"   Name: {name}")
print(f"   Qualification: {qualification}")
print(f"   Experience: {experience}")

print(f"\nRECOMMENDED COURSES:")
for i, course in enumerate(courses, 1):
    print(f"\n{i}. {course['title']}")
    print(f"   Platform: {course['platform']}")
    print(f"   Skills: {course['skills']}")
    print(f"   URL: {course['url']}")

print(f"\nLEARNING ROADMAP:")
for step in roadmap:
    print(f"\nStep {step['step']}: {step['description']}")

print("\n" + "=" * 60)
print("Recommendation Complete!")
print("=" * 60)
