let userProfile = null;
let allCourses = [];

const trendingPaths = [
    {
        title: '1️⃣ Artificial Intelligence & Machine Learning',
        emoji: '🔥',
        tag: 'Fastest-growing field',
        roles: ['AI Engineer', 'ML Engineer', 'NLP Specialist', 'Computer Vision Engineer'],
        why: 'High salary + future-proof + innovation-driven',
        keywords: ['ai', 'machine learning', 'ml', 'artificial intelligence', 'deep learning', 'neural networks']
    },
    {
        title: '2️⃣ Data Science & Analytics',
        emoji: '📊',
        tag: 'Data-driven decision making',
        roles: ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst'],
        why: 'Needed in every industry',
        keywords: ['data science', 'analytics', 'data analysis', 'statistics', 'python', 'pandas']
    },
    {
        title: '3️⃣ Cybersecurity',
        emoji: '🔐',
        tag: 'Protecting digital systems',
        roles: ['Ethical Hacker', 'Security Analyst', 'SOC Engineer'],
        why: 'Growing cyber threats = High demand',
        keywords: ['cybersecurity', 'security', 'ethical hacking', 'penetration testing', 'network security']
    },
    {
        title: '4️⃣ Cloud Computing',
        emoji: '☁️',
        tag: 'AWS, Azure, GCP',
        roles: ['Cloud Engineer', 'DevOps Engineer', 'Cloud Architect'],
        why: 'Most companies shifting to cloud',
        keywords: ['cloud', 'aws', 'azure', 'gcp', 'devops', 'kubernetes', 'docker']
    },
    {
        title: '5️⃣ Full Stack Development',
        emoji: '💻',
        tag: 'Web & App development',
        roles: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
        why: 'Core tech job field',
        keywords: ['web development', 'javascript', 'react', 'node', 'full stack', 'frontend', 'backend']
    },
    {
        title: '6️⃣ Blockchain',
        emoji: '⛓️',
        tag: 'Crypto & Web3',
        roles: ['Blockchain Developer', 'Smart Contract Engineer'],
        why: 'Emerging tech + fintech growth',
        keywords: ['blockchain', 'cryptocurrency', 'web3', 'smart contracts', 'ethereum', 'solidity']
    },
    {
        title: '7️⃣ Internet of Things',
        emoji: '📡',
        tag: 'Smart devices & automation',
        roles: ['IoT Engineer', 'Embedded Systems Developer'],
        why: 'Smart cities + automation future',
        keywords: ['iot', 'internet of things', 'embedded systems', 'arduino', 'raspberry pi']
    },
    {
        title: '8️⃣ Robotics',
        emoji: '🤖',
        tag: 'Automation & AI machines',
        roles: ['Robotics Engineer', 'Automation Specialist'],
        why: 'Industry 4.0 demand',
        keywords: ['robotics', 'automation', 'ros', 'robot programming']
    },
    {
        title: '9️⃣ UI/UX Design',
        emoji: '🎨',
        tag: 'User experience & product design',
        roles: ['UI Designer', 'UX Researcher', 'Product Designer'],
        why: 'Every app needs good UX',
        keywords: ['ui', 'ux', 'design', 'user experience', 'figma', 'adobe xd']
    },
    {
        title: '🔟 Digital Marketing',
        emoji: '📢',
        tag: 'SEO, Ads, Social Media',
        roles: ['SEO Specialist', 'Performance Marketer', 'Content Strategist'],
        why: 'Business growth depends on online presence',
        keywords: ['digital marketing', 'seo', 'social media', 'marketing', 'content']
    }
];

window.onload = async () => {
    await loadProfile();
    await loadStats();
    displayTrendingPaths();
};

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    
    if (section === 'profile') {
        document.getElementById('profileSection').classList.remove('hidden');
    } else if (section === 'courses') {
        document.getElementById('coursesSection').classList.remove('hidden');
        displayTrendingPaths();
    } else if (section === 'learning') {
        document.getElementById('learningSection').classList.remove('hidden');
    } else if (section === 'achievements') {
        document.getElementById('achievementsSection').classList.remove('hidden');
        loadAchievements();
    }
}

function displayTrendingPaths() {
    const container = document.getElementById('trendingCourses');
    container.innerHTML = trendingPaths.map(path => `
        <div class="trending-card" onclick="searchByPath('${path.keywords[0]}')">
            <span class="emoji">${path.emoji}</span>
            <h4>${path.title}</h4>
            <span class="tag">${path.tag}</span>
            <div class="roles">
                ${path.roles.map(role => `<div>${role}</div>`).join('')}
            </div>
            <div class="why"><strong>Why best?</strong> → ${path.why}</div>
        </div>
    `).join('');
}

function searchByPath(keyword) {
    document.getElementById('searchCourse').value = keyword;
    searchCourses();
}

async function loadProfile() {
    try {
        const response = await fetch('/profile');
        userProfile = await response.json();
        
        if (userProfile.name) {
            document.getElementById('name').value = userProfile.name;
            document.getElementById('qualification').value = userProfile.qualification;
            document.getElementById('experience').value = userProfile.experience;
            document.getElementById('skills').value = userProfile.skills;
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

async function loadStats() {
    try {
        const [profileRes, dailyRes] = await Promise.all([
            fetch('/profile'),
            fetch('/daily-stats')
        ]);
        
        const profile = await profileRes.json();
        const daily = await dailyRes.json();
        
        document.getElementById('streakCount').textContent = profile.streak || 0;
        document.getElementById('levelCount').textContent = profile.level || 1;
        document.getElementById('todayMinutes').textContent = daily.minutes || 0;
        
        const achievementsRes = await fetch('/achievements');
        const achievements = await achievementsRes.json();
        document.getElementById('achievementCount').textContent = achievements.length || 0;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

async function updateProfile(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const qualification = document.getElementById('qualification').value;
    const experience = document.getElementById('experience').value;
    const skills = document.getElementById('skills').value;
    
    try {
        const response = await fetch('/update-profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, qualification, experience, skills })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Profile updated successfully!');
            await loadProfile();
            showSection('courses');
        } else {
            alert('Error: ' + (data.message || 'Failed to update profile'));
        }
    } catch (error) {
        alert('Error updating profile: ' + error.message);
    }
}

async function getCourses() {
    if (!userProfile || !userProfile.skills) {
        alert('Please complete your profile first!');
        showSection('profile');
        return;
    }
    
    const skills = userProfile.skills.split(',').map(s => s.trim());
    
    try {
        const response = await fetch('/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                skills,
                name: userProfile.name,
                qualification: userProfile.qualification,
                experience: userProfile.experience
            })
        });
        
        const data = await response.json();
        allCourses = data.recommended_courses;
        displayCourses(allCourses);
    } catch (error) {
        alert('Error getting courses: ' + error.message);
    }
}

async function getAllCourses() {
    try {
        const response = await fetch('/all-courses');
        const data = await response.json();
        allCourses = data.courses;
        displayCourses(allCourses);
    } catch (error) {
        alert('Error loading courses: ' + error.message);
    }
}

function searchCourses() {
    const query = document.getElementById('searchCourse').value.toLowerCase();
    
    if (!query) {
        displayCourses(allCourses);
        return;
    }
    
    if (allCourses.length === 0) {
        getAllCourses().then(() => {
            const filtered = allCourses.filter(course => 
                course.title.toLowerCase().includes(query) ||
                course.description.toLowerCase().includes(query) ||
                course.skills.toLowerCase().includes(query)
            );
            displayCourses(filtered);
        });
    } else {
        const filtered = allCourses.filter(course => 
            course.title.toLowerCase().includes(query) ||
            course.description.toLowerCase().includes(query) ||
            course.skills.toLowerCase().includes(query)
        );
        displayCourses(filtered);
    }
}

function displayCourses(courses) {
    const container = document.getElementById('coursesList');
    
    if (!courses || courses.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No courses found. Try a different search term!</p>';
        return;
    }
    
    container.innerHTML = courses.map(course => `
        <div class="course-card">
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${course.duration}</span>
                <span><i class="fas fa-signal"></i> ${course.level}</span>
                <span><i class="fas fa-video"></i> ${course.video_lectures} lectures</span>
            </div>
            <div class="course-meta">
                <span><i class="fas fa-question"></i> ${course.quizzes} quizzes</span>
                <span><i class="fas fa-gamepad"></i> ${course.coding_games} games</span>
            </div>
            ${course.match ? `<div class="match-badge">${course.match} Match</div>` : ''}
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button onclick="startQuiz('${course.title.replace(/'/g, "\\'")}')", class="btn-primary" style="flex: 1;">
                    <i class="fas fa-question-circle"></i> Quiz
                </button>
                <button onclick="startGame('${course.title.replace(/'/g, "\\'")}')", class="btn-primary" style="flex: 1;">
                    <i class="fas fa-gamepad"></i> Game
                </button>
                <button onclick="viewCourse('${course.title.replace(/'/g, "\\'")}')" class="btn-secondary" style="flex: 1;">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
        </div>
    `).join('');
}

function viewCourse(title) {
    const course = allCourses.find(c => c.title === title);
    if (!course) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${course.title}</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <p>${course.description}</p>
            <h3 style="margin-top: 20px;">Course Features:</h3>
            <div class="course-meta" style="margin: 15px 0;">
                <span><i class="fas fa-video"></i> ${course.video_lectures} Video Lectures</span>
                <span><i class="fas fa-book"></i> ${course.reading_materials} Reading Materials</span>
                <span><i class="fas fa-code"></i> ${course.practice_exercises} Exercises</span>
            </div>
            <div class="course-meta" style="margin: 15px 0;">
                <span><i class="fas fa-project-diagram"></i> ${course.projects} Projects</span>
                <span><i class="fas fa-question-circle"></i> ${course.quizzes} Quizzes</span>
                <span><i class="fas fa-gamepad"></i> ${course.coding_games} Coding Games</span>
            </div>
            <button onclick="startQuiz('${course.title}')" class="btn-primary" style="margin: 10px 5px;">
                <i class="fas fa-play"></i> Start Quiz
            </button>
            <button onclick="startGame('${course.title}')" class="btn-primary" style="margin: 10px 5px;">
                <i class="fas fa-gamepad"></i> Play Game
            </button>
        </div>
    `;
    document.body.appendChild(modal);
}

async function logLearning(e) {
    e.preventDefault();
    
    const minutes = parseInt(document.getElementById('minutes').value);
    const courseName = document.getElementById('courseName').value;
    
    try {
        const response = await fetch('/add-learning', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ minutes, courses: courseName })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Great! You've logged ${minutes} minutes of learning!`);
            document.getElementById('minutes').value = '';
            document.getElementById('courseName').value = '';
            await loadStats();
        } else {
            alert('Error: ' + (data.message || 'Failed to log learning'));
        }
    } catch (error) {
        alert('Error logging learning: ' + error.message);
    }
}

async function loadAchievements() {
    try {
        const response = await fetch('/achievements');
        const achievements = await response.json();
        
        const container = document.getElementById('achievementsList');
        
        if (achievements.length === 0) {
            container.innerHTML = '<p>No achievements yet. Keep learning to unlock them!</p>';
            return;
        }
        
        container.innerHTML = achievements.map(achievement => `
            <div class="achievement-card">
                <i class="fas fa-trophy"></i>
                <h4>${achievement.name}</h4>
                <p>Earned: ${new Date(achievement.earned_at).toLocaleDateString()}</p>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading achievements:', error);
    }
}

function openQuiz() {
    startQuiz('General Knowledge');
}

function startQuiz(courseName) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-question-circle"></i> ${courseName} Quiz</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="quiz-question">
                <h3>Question 1: What is the primary purpose of machine learning?</h3>
                <div class="quiz-options">
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">A) To replace human intelligence</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">B) To learn from data and make predictions</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">C) To create robots</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">D) To store data</div>
                </div>
            </div>
            <div class="quiz-question">
                <h3>Question 2: Which algorithm is used for classification?</h3>
                <div class="quiz-options">
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">A) Linear Regression</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">B) Decision Trees</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">C) K-Means</div>
                    <div class="quiz-option" onclick="this.classList.toggle('selected')">D) PCA</div>
                </div>
            </div>
            <button class="btn-primary" onclick="submitQuiz(this)" style="width: 100%; margin-top: 20px;">
                <i class="fas fa-check"></i> Submit Quiz
            </button>
        </div>
    `;
    document.body.appendChild(modal);
}

function submitQuiz(btn) {
    alert('Quiz submitted! Score: 2/2 🎉\nYou earned 50 XP!');
    btn.closest('.modal').remove();
    loadStats();
}

function openGame() {
    startGame('Coding Challenge');
}

function startGame(courseName) {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-gamepad"></i> ${courseName} - Coding Games</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="game-container">
                <h3>Choose a Game:</h3>
                <div class="game-grid">
                    <div class="game-item" onclick="playGame('Code Warrior')">
                        <i class="fas fa-code" style="font-size: 40px; color: #ffd700;"></i>
                        <h4>Code Warrior</h4>
                        <p>Battle with code</p>
                    </div>
                    <div class="game-item" onclick="playGame('Bug Hunter')">
                        <i class="fas fa-bug" style="font-size: 40px; color: #ffd700;"></i>
                        <h4>Bug Hunter</h4>
                        <p>Find and fix bugs</p>
                    </div>
                    <div class="game-item" onclick="playGame('Algorithm Race')">
                        <i class="fas fa-rocket" style="font-size: 40px; color: #ffd700;"></i>
                        <h4>Algorithm Race</h4>
                        <p>Speed coding challenge</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function playGame(gameName) {
    alert(`🎮 Starting ${gameName}!\n\nComplete challenges to earn XP and unlock achievements!`);
}

function openChallenge() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-trophy"></i> Live Challenges</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="game-container">
                <h3>Active Challenges:</h3>
                <div class="quiz-question">
                    <h4>🔥 Weekly Challenge: Build a REST API</h4>
                    <p>Deadline: 3 days remaining</p>
                    <p>Participants: 1,234</p>
                    <button class="btn-primary" style="margin-top: 10px;">Join Challenge</button>
                </div>
                <div class="quiz-question">
                    <h4>⚡ Daily Challenge: Algorithm Problem</h4>
                    <p>Deadline: 12 hours remaining</p>
                    <p>Participants: 567</p>
                    <button class="btn-primary" style="margin-top: 10px;">Join Challenge</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
