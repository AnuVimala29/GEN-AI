// Initialize Particles
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#667eea' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#667eea', opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
        },
        retina_detect: true
    });
}

// Counter Animation
function animateCounter() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    });
}

// Progress Bar
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
});

// Quick Skill Add
function addQuickSkill(skill) {
    const input = document.getElementById('skillInput');
    const current = input.value.trim();
    if (current) {
        input.value = current + ', ' + skill;
    } else {
        input.value = skill;
    }
    input.dispatchEvent(new Event('input'));
}

// Skill Tags
document.getElementById('skillInput').addEventListener('input', function(e) {
    const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
    const tagsContainer = document.getElementById('skillTags');
    tagsContainer.innerHTML = skills.map(skill => 
        `<span class="skill-tag">${skill} <span onclick="removeSkill('${skill}')">×</span></span>`
    ).join('');
});

function removeSkill(skill) {
    const input = document.getElementById('skillInput');
    const skills = input.value.split(',').map(s => s.trim()).filter(s => s !== skill);
    input.value = skills.join(', ')
;
    input.dispatchEvent(new Event('input'));
}

// Time Slider Update
document.getElementById('timeCommitment').addEventListener('input', function(e) {
    document.getElementById('timeValue').textContent = e.target.value;
});

// Initialize on load
window.addEventListener('load', () => {
    animateCounter();
});

async function getRecommendations() {
    const skills = document.getElementById('skillInput').value.trim().split(',').map(s => s.trim()).filter(s => s);
    const name = document.getElementById('nameInput').value.trim();
    const qualification = document.getElementById('qualificationInput').value;
    const experience = document.getElementById('experienceInput').value;
    const careerGoal = document.getElementById('careerGoalInput').value;
    const learningStyle = document.getElementById('learningStyleInput').value;
    const timeCommitment = document.getElementById('timeCommitment').value;
    
    if (!skills.length) {
        alert('⚠️ Please enter at least one skill');
        return;
    }
    
    document.getElementById('loading').style.display = 'flex';
    document.getElementById('results').innerHTML = '';
    
    try {
        const response = await fetch('http://127.0.0.1:5000/recommend', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({skills, name, qualification, experience, careerGoal, learningStyle, timeCommitment})
        });
        
        if (!response.ok) {
            throw new Error('Server error. Please try again.');
        }
        
        const data = await response.json();
        displayResults(data);
    } catch (error) {
        document.getElementById('results').innerHTML = `
            <div class="error glass">
                <h3>⚠️ Error</h3>
                <p>${error.message}</p>
                <p>Make sure the Flask server is running!</p>
            </div>`;
    } finally {
        document.getElementById('loading').style.display = 'none';
    }
}

function displayResults(data) {
    const results = document.getElementById('results');
    
    let html = '';
    
    if (data.user_profile && data.user_profile.name) {
        html += `<div class="profile-card glass pulse-border">
            <h2 class="glitch" data-text="${data.user_profile.name}'s Profile">👤 ${data.user_profile.name}'s Learning Profile</h2>
            <div class="profile-stats">
                <div class="stat">
                    <span class="stat-icon">🎓</span>
                    <div>
                        <strong>Qualification</strong>
                        <p>${data.user_profile.qualification || 'Not specified'}</p>
                    </div>
                </div>
                <div class="stat">
                    <span class="stat-icon">💼</span>
                    <div>
                        <strong>Experience</strong>
                        <p>${data.user_profile.experience || 'Not specified'}</p>
                    </div>
                </div>
                ${data.user_profile.careerGoal ? `
                <div class="stat">
                    <span class="stat-icon">🎯</span>
                    <div>
                        <strong>Goal</strong>
                        <p>${data.user_profile.careerGoal}</p>
                    </div>
                </div>` : ''}
                ${data.user_profile.timeCommitment ? `
                <div class="stat">
                    <span class="stat-icon">⏰</span>
                    <div>
                        <strong>Time</strong>
                        <p>${data.user_profile.timeCommitment} hrs/week</p>
                    </div>
                </div>` : ''}
            </div>
            
            <!-- Unique Features -->
            <div class="unique-features">
                <div class="feature-badge">
                    <i class="fas fa-fire"></i>
                    <span>7 Day Streak!</span>
                </div>
                <div class="feature-badge">
                    <i class="fas fa-trophy"></i>
                    <span>5 Achievements</span>
                </div>
                <div class="feature-badge">
                    <i class="fas fa-star"></i>
                    <span>Level 12</span>
                </div>
            </div>
        </div>`;
    }
    
    html += `<div class="roadmap glass pulse-border">
        <div class="roadmap-header">
            <h2>🗺️ Your Personalized Learning Roadmap</h2>
            <button class="export-btn" onclick="exportRoadmap()">
                <i class="fas fa-download"></i> Export PDF
            </button>
        </div>
        <ol class="roadmap-steps">`;
    
    data.roadmap.forEach((item, idx) => {
        html += `<li class="roadmap-step" style="animation-delay: ${idx * 0.1}s">
            <div class="step-number">${item.step}</div>
            <div class="step-content">
                <strong>Step ${item.step}</strong>
                <p>${item.description}</p>
            </div>
        </li>`;
    });
    
    html += `</ol></div>`;
    
    html += `<div class="courses glass pulse-border">
        <div class="courses-header">
            <h2>📚 Your Personalized Courses (${data.recommended_courses.length})</h2>
            <div class="filter-controls">
                <select id="levelFilter" onchange="filterCourses()">
                    <option value="all">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>
            </div>
        </div>
        <div class="courses-grid" id="coursesGrid">`;
    
    data.recommended_courses.forEach((course, idx) => {
        html += `<div class="course-card" data-level="${course.level}" style="animation-delay: ${idx * 0.1}s">
            <div class="course-header">
                <h3>${course.title}</h3>
                <span class="level-badge ${course.level.toLowerCase()}">${course.level}</span>
            </div>
            <p class="course-description">${course.description}</p>
            
            <div class="course-meta">
                <div class="meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${course.duration}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-user-tie"></i>
                    <span>${course.instructor}</span>
                </div>
            </div>
            
            <div class="course-resources">
                <h4><i class="fas fa-book-open"></i> Learning Resources:</h4>
                <div class="resources-grid">
                    <div class="resource-item">
                        <i class="fas fa-video"></i>
                        <span>${course.video_lectures}</span>
                    </div>
                    <div class="resource-item">
                        <i class="fas fa-book"></i>
                        <span>${course.reading_materials}</span>
                    </div>
                    <div class="resource-item">
                        <i class="fas fa-code"></i>
                        <span>${course.practice_exercises}</span>
                    </div>
                    <div class="resource-item">
                        <i class="fas fa-project-diagram"></i>
                        <span>${course.projects}</span>
                    </div>
                </div>
            </div>
            
            <!-- Gamification Features -->
            <div class="gamification-features">
                <h4><i class="fas fa-gamepad"></i> Gamification & Fun:</h4>
                <div class="game-features">
                    <div class="game-item">
                        <i class="fas fa-question-circle"></i>
                        <span>${course.quizzes}</span>
                    </div>
                    <div class="game-item">
                        <i class="fas fa-gamepad"></i>
                        <span>${course.coding_games}</span>
                    </div>
                    <div class="game-item">
                        <i class="fas fa-trophy"></i>
                        <span>${course.live_challenges}</span>
                    </div>
                </div>
            </div>
            
            <!-- Unique Features -->
            <div class="unique-course-features">
                <div class="unique-badge" title="AI Mentor Available">
                    <i class="fas fa-robot"></i> ${course.ai_mentor}
                </div>
                <div class="unique-badge" title="Peer Learning">
                    <i class="fas fa-users"></i> ${course.peer_learning}
                </div>
                <div class="unique-badge" title="Certificate">
                    <i class="fas fa-certificate"></i> ${course.certificate}
                </div>
            </div>
            
            <p class="skills"><i class="fas fa-tags"></i> <strong>Skills:</strong> ${course.skills}</p>
            
            ${course.match ? `<div class="match-bar">
                <div class="match-fill" style="width: ${course.match}; animation: fillBar 1s ease-out ${idx * 0.1}s forwards"></div>
                <span class="match-text">✨ ${course.match} Match</span>
            </div>` : ''}
            
            <div class="course-actions">
                <button class="btn enroll-btn" onclick="enrollCourse('${course.title}')">
                    <i class="fas fa-graduation-cap"></i> Enroll Now
                </button>
                <button class="bookmark-btn" onclick="bookmarkCourse(${idx})" title="Bookmark">
                    <i class="far fa-bookmark"></i>
                </button>
            </div>
        </div>`;
    });
    
    html += '</div></div>';
    results.innerHTML = html;
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterCourses() {
    const filter = document.getElementById('levelFilter').value;
    const cards = document.querySelectorAll('.course-card');
    cards.forEach(card => {
        if (filter === 'all' || card.dataset.level === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function enrollCourse(title) {
    alert(`🎓 Enrollment for "${title}" successful! Start your gamified learning journey now!`);
}

function bookmarkCourse(idx) {
    const btn = event.target.closest('.bookmark-btn');
    const icon = btn.querySelector('i');
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        btn.style.color = 'white';
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.background = '';
        btn.style.color = '';
    }
}

function exportRoadmap() {
    alert('📥 Export feature coming soon! Your roadmap will be saved as PDF.');
}
