from recommender import recommend_courses
from genai import generate_roadmap

print("=" * 60)
print("AI-Powered Course Recommender - Terminal Version")
print("=" * 60)

name = input("\nEnter your name: ")
skills = input("Enter skills (comma-separated): ").split(',')
skills = [s.strip() for s in skills]
qualification = input("Enter qualification (student/graduate/professional): ")
experience = input("Enter experience (e.g., 2 years): ")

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
