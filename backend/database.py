import sqlite3
import hashlib
from datetime import datetime, timedelta

def init_db():
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')
    
    c.execute('''CREATE TABLE IF NOT EXISTS user_profiles (
        user_id INTEGER PRIMARY KEY,
        name TEXT,
        qualification TEXT,
        experience TEXT,
        skills TEXT,
        level INTEGER DEFAULT 1,
        xp INTEGER DEFAULT 0,
        streak INTEGER DEFAULT 0,
        last_login DATE,
        total_courses INTEGER DEFAULT 0,
        completed_courses INTEGER DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )''')
    
    c.execute('''CREATE TABLE IF NOT EXISTS user_achievements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        achievement_name TEXT,
        earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )''')
    
    c.execute('''CREATE TABLE IF NOT EXISTS daily_learning (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        date DATE,
        minutes_learned INTEGER DEFAULT 0,
        courses_studied TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )''')
    
    conn.commit()
    conn.close()

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def register_user(username, password, email):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    try:
        c.execute('INSERT INTO users (username, password, email) VALUES (?, ?, ?)',
                  (username, hash_password(password), email))
        user_id = c.lastrowid
        c.execute('INSERT INTO user_profiles (user_id) VALUES (?)', (user_id,))
        conn.commit()
        return True, "Registration successful"
    except sqlite3.IntegrityError:
        return False, "Username or email already exists"
    finally:
        conn.close()

def login_user(username, password):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('SELECT id FROM users WHERE username=? AND password=?',
              (username, hash_password(password)))
    user = c.fetchone()
    
    if user:
        user_id = user[0]
        c.execute('SELECT last_login, streak FROM user_profiles WHERE user_id=?', (user_id,))
        profile = c.fetchone()
        
        today = datetime.now().date()
        if profile:
            last_login = datetime.strptime(profile[0], '%Y-%m-%d').date() if profile[0] else None
            streak = profile[1]
            
            if last_login:
                if today - last_login == timedelta(days=1):
                    streak += 1
                elif today - last_login > timedelta(days=1):
                    streak = 1
            else:
                streak = 1
            
            c.execute('UPDATE user_profiles SET last_login=?, streak=? WHERE user_id=?',
                      (today, streak, user_id))
        
        conn.commit()
        conn.close()
        return True, user_id
    
    conn.close()
    return False, None

def get_user_profile(user_id):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('''SELECT u.username, u.email, p.name, p.qualification, p.experience, 
                 p.skills, p.level, p.xp, p.streak, p.total_courses, p.completed_courses
                 FROM users u JOIN user_profiles p ON u.id = p.user_id
                 WHERE u.id=?''', (user_id,))
    profile = c.fetchone()
    conn.close()
    
    if profile:
        return {
            'username': profile[0],
            'email': profile[1],
            'name': profile[2] or '',
            'qualification': profile[3] or '',
            'experience': profile[4] or '',
            'skills': profile[5] or '',
            'level': profile[6],
            'xp': profile[7],
            'streak': profile[8],
            'total_courses': profile[9],
            'completed_courses': profile[10]
        }
    return None

def update_profile(user_id, name, qualification, experience, skills):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('''UPDATE user_profiles SET name=?, qualification=?, experience=?, skills=?
                 WHERE user_id=?''', (name, qualification, experience, skills, user_id))
    conn.commit()
    conn.close()

def get_achievements(user_id):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('SELECT achievement_name, earned_at FROM user_achievements WHERE user_id=? ORDER BY earned_at DESC',
              (user_id,))
    achievements = c.fetchall()
    conn.close()
    return [{'name': a[0], 'earned_at': a[1]} for a in achievements]

def add_daily_learning(user_id, minutes, courses):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    today = datetime.now().date()
    
    c.execute('SELECT id FROM daily_learning WHERE user_id=? AND date=?', (user_id, today))
    existing = c.fetchone()
    
    if existing:
        c.execute('UPDATE daily_learning SET minutes_learned=minutes_learned+?, courses_studied=? WHERE id=?',
                  (minutes, courses, existing[0]))
    else:
        c.execute('INSERT INTO daily_learning (user_id, date, minutes_learned, courses_studied) VALUES (?, ?, ?, ?)',
                  (user_id, today, minutes, courses))
    
    c.execute('UPDATE user_profiles SET xp=xp+? WHERE user_id=?', (minutes * 10, user_id))
    conn.commit()
    conn.close()

def get_daily_stats(user_id):
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    today = datetime.now().date()
    
    c.execute('SELECT minutes_learned FROM daily_learning WHERE user_id=? AND date=?', (user_id, today))
    result = c.fetchone()
    conn.close()
    
    return result[0] if result else 0

init_db()
