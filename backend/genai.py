from functools import lru_cache
import json

try:
    import boto3
    bedrock = boto3.client('bedrock-runtime', region_name='us-east-1')
    USE_BEDROCK = True
except:
    USE_BEDROCK = False

@lru_cache(maxsize=256)
def generate_roadmap(skills_tuple, qualification="", experience=""):
    skills = list(skills_tuple)
    
    if USE_BEDROCK:
        try:
            prompt = f"""Create a personalized learning roadmap for someone with:
- Skills: {', '.join(skills)}
- Qualification: {qualification}
- Experience: {experience}

Provide 5-6 actionable steps as JSON array with 'step' (number) and 'description' fields. Focus on career growth and skill advancement."""
            
            payload = {
                "anthropic_version": "bedrock-2023-05-31",
                "max_tokens": 800,
                "messages": [{"role": "user", "content": prompt}]
            }
            
            response = bedrock.invoke_model(
                modelId='anthropic.claude-3-haiku-20240307-v1:0',
                body=json.dumps(payload)
            )
            
            result = json.loads(response['body'].read())
            content = result['content'][0]['text']
            return json.loads(content)
        except:
            pass
    
    exp_map = {'Beginner': 'foundational', 'Intermediate': 'intermediate', 'Advanced': 'advanced', 'Expert': 'expert-level'}
    level = exp_map.get(experience, 'foundational')
    
    return [
        {"step": 1, "description": f"Master {level} concepts in {', '.join(skills[:2])} through structured courses"},
        {"step": 2, "description": "Build 3-5 real-world projects showcasing your skills in a portfolio"},
        {"step": 3, "description": f"Earn industry-recognized certifications relevant to {qualification} level"},
        {"step": 4, "description": "Contribute to open-source projects and collaborate with the community"},
        {"step": 5, "description": "Network with professionals and attend industry conferences/webinars"},
        {"step": 6, "description": "Share knowledge through technical blogs, tutorials, or mentoring"}
    ]
