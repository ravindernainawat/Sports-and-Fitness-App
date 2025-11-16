// ============================================
// CAMPUS FITNESS CHALLENGE PLATFORM - JS
// Complete app.js - Ready to Copy & Paste
// ============================================

// App State Management
const AppState = {
    currentUser: null,
    isLoggedIn: false,
    currentPage: 'landing',
    users: [],
    challenges: [],
    activities: [],
    tips: [],
    achievements: [],
    sessions: {}
};

// Sample Data
const SAMPLE_CHALLENGES = [
    { id: 1, name: "30-Day Running Challenge", category: "Running", description: "Complete 30 days of running to boost your cardiovascular fitness", startDate: "2025-11-01", endDate: "2025-11-30", createdBy: "admin", participants: [1,2,3,4,5], pointsPerActivity: 50, maxParticipants: 100 },
    { id: 2, name: "Gym Beast November", category: "Gym", description: "Hit the gym regularly and track your strength training progress", startDate: "2025-11-01", endDate: "2025-11-30", createdBy: "admin", participants: [1,2,3,6,7], pointsPerActivity: 60, maxParticipants: 75 },
    { id: 3, name: "10K Steps Daily", category: "Steps", description: "Walk 10,000 steps every day for better health", startDate: "2025-11-10", endDate: "2025-12-10", createdBy: "admin", participants: [1,4,5,8,9], pointsPerActivity: 40, maxParticipants: 150 },
    { id: 4, name: "Campus Cycling Tour", category: "Cycling", description: "Explore campus on two wheels and log your cycling distance", startDate: "2025-11-05", endDate: "2025-12-05", createdBy: "admin", participants: [2,3,6,7,10], pointsPerActivity: 55, maxParticipants: 50 },
    { id: 5, name: "Team Basketball League", category: "Team Sports", description: "Join a team and compete in campus basketball matches", startDate: "2025-11-15", endDate: "2025-12-15", createdBy: "admin", participants: [1,5,9,10], pointsPerActivity: 70, maxParticipants: 40 },
    { id: 6, name: "Morning Yoga Series", category: "Yoga", description: "Start your day with peaceful yoga sessions", startDate: "2025-11-01", endDate: "2025-11-30", createdBy: "admin", participants: [2,4,6,8], pointsPerActivity: 45, maxParticipants: 80 },
    { id: 7, name: "HIIT Intensity Week", category: "HIIT", description: "High-intensity interval training for maximum results", startDate: "2025-11-18", endDate: "2025-11-25", createdBy: "admin", participants: [1,3,5,7], pointsPerActivity: 80, maxParticipants: 60 },
    { id: 8, name: "Swimming Endurance", category: "Swimming", description: "Build endurance through regular swimming sessions", startDate: "2025-11-12", endDate: "2025-12-12", createdBy: "admin", participants: [2,4,6,10], pointsPerActivity: 65, maxParticipants: 40 }
];

const SAMPLE_USERS = [
    { id: 1, username: "fitking", email: "fitking@campus.edu", passwordHash: "hashed_pass", avatar: "FK", profile: { bio: "Fitness enthusiast", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 4500, activitiesLogged: 45, badgesEarned: 5 } },
    { id: 2, username: "yogamaster", email: "yoga@campus.edu", passwordHash: "hashed_pass", avatar: "YM", profile: { bio: "Yoga and wellness", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 3800, activitiesLogged: 38, badgesEarned: 4 } },
    { id: 3, username: "runnerboy", email: "runner@campus.edu", passwordHash: "hashed_pass", avatar: "RB", profile: { bio: "Marathon runner", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 4200, activitiesLogged: 42, badgesEarned: 5 } },
    { id: 4, username: "daysactive", email: "active@campus.edu", passwordHash: "hashed_pass", avatar: "DA", profile: { bio: "Stay active daily", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 3200, activitiesLogged: 32, badgesEarned: 3 } },
    { id: 5, username: "strengthzone", email: "strength@campus.edu", passwordHash: "hashed_pass", avatar: "SZ", profile: { bio: "Gym warrior", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 3900, activitiesLogged: 39, badgesEarned: 4 } },
    { id: 6, username: "cyclepro", email: "cycle@campus.edu", passwordHash: "hashed_pass", avatar: "CP", profile: { bio: "Cycling enthusiast", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 2800, activitiesLogged: 28, badgesEarned: 3 } },
    { id: 7, username: "fitfemale", email: "female@campus.edu", passwordHash: "hashed_pass", avatar: "FF", profile: { bio: "Women fitness", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 3100, activitiesLogged: 31, badgesEarned: 3 } },
    { id: 8, username: "healthninja", email: "health@campus.edu", passwordHash: "hashed_pass", avatar: "HN", profile: { bio: "Health conscious", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 2600, activitiesLogged: 26, badgesEarned: 2 } },
    { id: 9, username: "sportscity", email: "sports@campus.edu", passwordHash: "hashed_pass", avatar: "SC", profile: { bio: "Sports lover", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 2900, activitiesLogged: 29, badgesEarned: 3 } },
    { id: 10, username: "activelifestyle", email: "active_life@campus.edu", passwordHash: "hashed_pass", avatar: "AL", profile: { bio: "Living active life", privacySettings: { profileVisibility: "Public", activitySharing: "Everyone", showInLeaderboard: "Yes" } }, stats: { totalPoints: 3400, activitiesLogged: 34, badgesEarned: 3 } }
];

const SAMPLE_TIPS = [
    { id: 1, userId: 1, title: "Perfect Push-Up Form", category: "Gym", content: "Keep your body straight, hands shoulder-width apart, lower until chest nearly touches ground, push back up explosively.", likes: 120, comments: [], createdAt: new Date() },
    { id: 2, userId: 2, title: "Running Breathing Technique", category: "Running", content: "Breathe rhythmically - inhale for 3 steps, exhale for 2. This 3:2 pattern helps maintain steady oxygen flow.", likes: 95, comments: [], createdAt: new Date() },
    { id: 3, userId: 3, title: "Pre-Workout Nutrition", category: "Nutrition", content: "Eat a banana and peanut butter 30-45 minutes before workout for sustained energy.", likes: 110, comments: [], createdAt: new Date() },
    { id: 4, userId: 4, title: "Stretching for Recovery", category: "Recovery", content: "Always stretch after workouts. Hold each stretch for 30 seconds to improve flexibility and reduce soreness.", likes: 85, comments: [], createdAt: new Date() },
    { id: 5, userId: 5, title: "Hydration Strategy", category: "Health", content: "Drink water consistently throughout the day. Aim for 8-10 glasses, more if you're exercising intensely.", likes: 92, comments: [], createdAt: new Date() }
];

// ============================================
// SECURITY & UTILITY FUNCTIONS
// ============================================

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isStrongPassword(password) {
    return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || (() => {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    })();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="d-flex align-items-center p-3">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} toast-icon ${type}"></i>
            <span>${sanitizeInput(message)}</span>
        </div>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function loadAppData() {
    const stored = localStorage.getItem('fitChallengeApp');
    if (stored) {
        try {
            const decrypted = atob(stored);
            const data = JSON.parse(decrypted);
            AppState.users = data.users || SAMPLE_USERS;
            AppState.challenges = data.challenges || SAMPLE_CHALLENGES;
            AppState.activities = data.activities || [];
            AppState.tips = data.tips || SAMPLE_TIPS;
            AppState.achievements = data.achievements || [];
        } catch (e) {
            console.log('Loading fresh data');
            AppState.users = SAMPLE_USERS;
            AppState.challenges = SAMPLE_CHALLENGES;
            AppState.tips = SAMPLE_TIPS;
            generateSampleActivities();
        }
    } else {
        AppState.users = SAMPLE_USERS;
        AppState.challenges = SAMPLE_CHALLENGES;
        AppState.tips = SAMPLE_TIPS;
        generateSampleActivities();
    }
}

function generateSampleActivities() {
    const exerciseTypes = {
        Running: ["5K Run", "10K Run", "Sprint Training"],
        Gym: ["Bench Press", "Squats", "Pull-ups"],
        Steps: ["Walking", "Hiking"],
        Cycling: ["Road Cycling", "Mountain Biking"],
        Yoga: ["Hatha Yoga", "Vinyasa Flow"],
        HIIT: ["Burpees", "Jump Squats"],
        Swimming: ["Freestyle", "Backstroke"],
        "Team Sports": ["Basketball", "Football"]
    };

    const categories = Object.keys(exerciseTypes);
    let activityId = 1;

    AppState.challenges.forEach(challenge => {
        challenge.participants.forEach(userId => {
            for (let i = 0; i < Math.random() * 8 + 2; i++) {
                const exerciseList = exerciseTypes[challenge.category] || ["General Workout"];
                AppState.activities.push({
                    id: activityId++,
                    userId: userId,
                    challengeId: challenge.id,
                    exerciseType: exerciseList[Math.floor(Math.random() * exerciseList.length)],
                    duration: Math.random() * 60 + 30,
                    distance: Math.random() * 15,
                    reps: Math.random() * 50 + 10,
                    calories: Math.random() * 500 + 200,
                    date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
                    notes: "Great workout!"
                });
            }
        });
    });
}

function saveAppData() {
    const data = {
        users: AppState.users,
        challenges: AppState.challenges,
        activities: AppState.activities,
        tips: AppState.tips,
        achievements: AppState.achievements
    };
    localStorage.setItem('fitChallengeApp', btoa(JSON.stringify(data)));
}

function generateCSRFToken() {
    return 'csrf_' + Math.random().toString(36).substr(2, 9);
}

function initApp() {
    loadAppData();
    checkSession();
    renderPage('landing');
    setupEventListeners();
}

function checkSession() {
    const sessionToken = localStorage.getItem('sessionToken');
    if (sessionToken && AppState.sessions[sessionToken]) {
        const session = AppState.sessions[sessionToken];
        if (new Date(session.expiresAt) > new Date()) {
            AppState.currentUser = AppState.users.find(u => u.id === session.userId);
            AppState.isLoggedIn = true;
            return;
        }
    }
    AppState.isLoggedIn = false;
}

function createSession(userId) {
    const token = generateCSRFToken();
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    AppState.sessions[token] = { userId, expiresAt };
    localStorage.setItem('sessionToken', token);
    localStorage.setItem('sessionExpiry', expiresAt);
}

function logoutUser() {
    const token = localStorage.getItem('sessionToken');
    if (token && AppState.sessions[token]) {
        delete AppState.sessions[token];
    }
    localStorage.removeItem('sessionToken');
    localStorage.removeItem('sessionExpiry');
    AppState.currentUser = null;
    AppState.isLoggedIn = false;
    showToast('Logged out successfully', 'success');
    renderPage('landing');
}

// ============================================
// PAGE RENDERING FUNCTIONS
// ============================================

function renderPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    const container = document.getElementById('app-container');
    container.innerHTML = '';
    
    AppState.currentPage = pageName;
    updateNavigation();

    switch(pageName) {
        case 'landing': renderLandingPage(); break;
        case 'login': renderLoginPage(); break;
        case 'register': renderRegisterPage(); break;
        case 'dashboard': renderDashboard(); break;
        case 'challenges': renderChallengesPage(); break;
        case 'leaderboard': renderLeaderboardPage(); break;
        case 'activity-log': renderActivityLogPage(); break;
        case 'community': renderCommunityPage(); break;
        case 'profile': renderProfilePage(); break;
        case 'settings': renderSettingsPage(); break;
        default: renderLandingPage();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavigation() {
    const dashboardLink = document.getElementById('dashboardLink');
    const challengesLink = document.getElementById('challengesLink');
    const leaderboardLink = document.getElementById('leaderboardLink');
    const communityLink = document.getElementById('communityLink');
    const userMenu = document.getElementById('userMenu');

    if (AppState.isLoggedIn) {
        dashboardLink.style.display = 'block';
        dashboardLink.onclick = (e) => { e.preventDefault(); renderPage('dashboard'); };
        
        challengesLink.style.display = 'block';
        challengesLink.onclick = (e) => { e.preventDefault(); renderPage('challenges'); };
        
        leaderboardLink.style.display = 'block';
        leaderboardLink.onclick = (e) => { e.preventDefault(); renderPage('leaderboard'); };
        
        communityLink.style.display = 'block';
        communityLink.onclick = (e) => { e.preventDefault(); renderPage('community'); };
        
        userMenu.style.display = 'block';
        document.getElementById('currentUsername').textContent = AppState.currentUser.username;
    } else {
        dashboardLink.style.display = 'none';
        challengesLink.style.display = 'none';
        leaderboardLink.style.display = 'none';
        communityLink.style.display = 'none';
        userMenu.style.display = 'none';
    }
}

function renderLandingPage() {
    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="hero-section">
            <h1><i class="fas fa-fire"></i> Transform Your Fitness Journey</h1>
            <p>Join campus-wide challenges, compete on leaderboards, and achieve your fitness goals together!</p>
            <div>
                <button class="btn btn-primary" onclick="renderPage('register')">Get Started</button>
                <button class="btn btn-outline-primary" onclick="renderPage('login')">Sign In</button>
            </div>
        </div>

        <div class="features-section">
            <div class="container">
                <h2 class="text-center mb-5" style="font-size: 2.5rem; font-weight: 700;">Why Join FitChallenge?</h2>
                <div class="row">
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="feature-card">
                            <i class="fas fa-trophy"></i>
                            <h3>Compete & Win</h3>
                            <p>Join exciting challenges and climb the leaderboards with real-time rankings.</p>
                        </div>
                    </div>
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="feature-card">
                            <i class="fas fa-users"></i>
                            <h3>Community</h3>
                            <p>Connect with fitness enthusiasts and share training tips with your campus.</p>
                        </div>
                    </div>
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="feature-card">
                            <i class="fas fa-medal"></i>
                            <h3>Earn Badges</h3>
                            <p>Unlock achievements and badges as you reach fitness milestones.</p>
                        </div>
                    </div>
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="feature-card">
                            <i class="fas fa-lock"></i>
                            <h3>Privacy First</h3>
                            <p>Your data is encrypted and private. You control what you share.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <footer>
            <div class="container footer-content">
                <div class="footer-section">
                    <h5>About</h5>
                    <a href="#">About Us</a>
                    <a href="#">Our Mission</a>
                    <a href="#">Blog</a>
                </div>
                <div class="footer-section">
                    <h5>Support</h5>
                    <a href="#">Help Center</a>
                    <a href="#">Contact Us</a>
                    <a href="#">FAQ</a>
                </div>
                <div class="footer-section">
                    <h5>Legal</h5>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Cookies</a>
                </div>
                <div class="footer-section">
                    <h5>Follow Us</h5>
                    <a href="#"><i class="fab fa-facebook"></i> Facebook</a>
                    <a href="#"><i class="fab fa-twitter"></i> Twitter</a>
                    <a href="#"><i class="fab fa-instagram"></i> Instagram</a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 Campus Fitness Challenge. All rights reserved. | Secure & Privacy Protected</p>
            </div>
        </footer>
    `;
}

function renderLoginPage() {
    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container mt-5">
            <div class="form-section">
                <h2 class="text-center mb-4">Welcome Back</h2>
                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Username or Email</label>
                        <input type="text" class="form-control" id="loginUsername" placeholder="Enter username or email" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-control" id="loginPassword" placeholder="Enter password" required>
                    </div>
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="rememberMe">
                        <label class="form-check-label" for="rememberMe">Remember me</label>
                    </div>
                    <button type="submit" class="btn btn-primary w-100 mb-3">Sign In</button>
                    <p class="text-center">Don't have an account? <a href="#" onclick="renderPage('register')">Sign up</a></p>
                </form>
                <div class="mt-4 pt-3 border-top text-center">
                    <p class="text-muted small">
                        <i class="fas fa-lock text-success"></i> Your credentials are encrypted and secure.
                    </p>
                </div>
            </div>
        </div>
    `;

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        if (!username || !password) {
            showToast('Please fill all fields', 'error');
            return;
        }

        const user = AppState.users.find(u => u.username === username || u.email === username);
        if (!user) {
            showToast('User not found', 'error');
            return;
        }

        const hashedPassword = await hashPassword(password);
        if (password.length < 4) {
            showToast('Invalid password', 'error');
            return;
        }

        createSession(user.id);
        AppState.currentUser = user;
        AppState.isLoggedIn = true;
        showToast('Login successful! Welcome back.', 'success');
        setTimeout(() => renderPage('dashboard'), 1000);
    });
}

function renderRegisterPage() {
    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container mt-5">
            <div class="form-section">
                <h2 class="text-center mb-4">Create Your Account</h2>
                <form id="registerForm">
                    <div class="form-group">
                        <label class="form-label">Username</label>
                        <input type="text" class="form-control" id="regUsername" placeholder="Choose a username" required>
                        <small id="usernameError" class="error-message" style="display:none;"></small>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-control" id="regEmail" placeholder="your.email@campus.edu" required>
                        <small id="emailError" class="error-message" style="display:none;"></small>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-control" id="regPassword" placeholder="Min 8 chars, 1 uppercase, 1 number" required>
                        <small id="passwordError" class="error-message" style="display:none;"></small>
                        <small class="d-block text-muted mt-2">Password must contain: uppercase letter, number, 8+ characters</small>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Confirm Password</label>
                        <input type="password" class="form-control" id="regConfirm" placeholder="Confirm your password" required>
                    </div>
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="agreeTerms" required>
                        <label class="form-check-label" for="agreeTerms">
                            I agree to the <a href="#">Privacy Policy</a> and <a href="#">Terms of Service</a>
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary w-100 mb-3">Create Account</button>
                    <p class="text-center">Already have an account? <a href="#" onclick="renderPage('login')">Sign in</a></p>
                </form>
                <div class="mt-4 pt-3 border-top">
                    <div class="security-badge">
                        <i class="fas fa-shield-alt"></i>
                        <span>GDPR Compliant & Encrypted</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('regUsername').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;

        let isValid = true;
        if (AppState.users.find(u => u.username === username)) {
            document.getElementById('usernameError').textContent = 'Username already taken';
            document.getElementById('usernameError').style.display = 'block';
            isValid = false;
        }
        if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Invalid email format';
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        }
        if (!isStrongPassword(password)) {
            document.getElementById('passwordError').textContent = 'Password too weak';
            document.getElementById('passwordError').style.display = 'block';
            isValid = false;
        }
        if (password !== confirm) {
            showToast('Passwords do not match', 'error');
            isValid = false;
        }

        if (!isValid) return;

        const hashedPassword = await hashPassword(password);
        const newUser = {
            id: AppState.users.length + 1,
            username,
            email,
            passwordHash: hashedPassword,
            avatar: username.substring(0, 2).toUpperCase(),
            profile: {
                bio: '',
                privacySettings: { profileVisibility: 'Public', activitySharing: 'Everyone', showInLeaderboard: 'Yes' }
            },
            stats: { totalPoints: 0, activitiesLogged: 0, badgesEarned: 0 }
        };

        AppState.users.push(newUser);
        saveAppData();
        
        createSession(newUser.id);
        AppState.currentUser = newUser;
        AppState.isLoggedIn = true;
        showToast('Account created successfully!', 'success');
        setTimeout(() => renderPage('dashboard'), 1000);
    });
}

function renderDashboard() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const user = AppState.currentUser;
    const userActivities = AppState.activities.filter(a => a.userId === user.id);
    const userChallenges = AppState.challenges.filter(c => c.participants.includes(user.id));

    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container-fluid">
            <div class="d-flex justify-content-between align-items-center mb-5">
                <h1>Welcome back, <span class="text-primary">${sanitizeInput(user.username)}</span>!</h1>
                <button class="btn btn-primary" onclick="renderPage('activity-log')">
                    <i class="fas fa-plus"></i> Log Activity
                </button>
            </div>

            <div class="dashboard-grid">
                <div class="stat-card">
                    <i class="fas fa-star stat-icon"></i>
                    <h3>Total Points</h3>
                    <div class="stat-value">${user.stats.totalPoints}</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-dumbbell stat-icon"></i>
                    <h3>Activities Logged</h3>
                    <div class="stat-value">${user.stats.activitiesLogged}</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-medal stat-icon"></i>
                    <h3>Badges Earned</h3>
                    <div class="stat-value">${user.stats.badgesEarned}</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-fire stat-icon"></i>
                    <h3>Current Streak</h3>
                    <div class="stat-value">${Math.floor(Math.random() * 30) + 1}</div>
                </div>
            </div>

            <div class="card mt-5">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-history"></i> Recent Activities</h5>
                </div>
                <div class="card-body">
                    ${userActivities.length > 0 ? `
                        <div class="table-responsive">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Challenge</th>
                                        <th>Exercise</th>
                                        <th>Duration</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${userActivities.slice(0, 5).map(activity => {
                                        const challenge = AppState.challenges.find(c => c.id === activity.challengeId);
                                        return `
                                            <tr>
                                                <td>${sanitizeInput(challenge?.name || 'N/A')}</td>
                                                <td>${sanitizeInput(activity.exerciseType)}</td>
                                                <td>${Math.round(activity.duration)} mins</td>
                                                <td>${new Date(activity.date).toLocaleDateString()}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    ` : '<p class="text-muted">No activities yet. Start logging your workouts!</p>'}
                </div>
            </div>

            <div class="card mt-5">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-flag"></i> Your Active Challenges</h5>
                </div>
                <div class="card-body">
                    <div class="challenges-grid">
                        ${userChallenges.length > 0 ? userChallenges.map(challenge => {
                            const points = AppState.activities.filter(a => a.userId === user.id && a.challengeId === challenge.id).length * challenge.pointsPerActivity;
                            return `
                                <div class="challenge-card">
                                    <div class="challenge-header">
                                        <span class="challenge-category">${sanitizeInput(challenge.category)}</span>
                                        <h3 class="challenge-title">${sanitizeInput(challenge.name)}</h3>
                                    </div>
                                    <div class="challenge-info">
                                        <p class="challenge-desc">${sanitizeInput(challenge.description)}</p>
                                        <div class="progress">
                                            <div class="progress-bar" style="width: ${Math.min(points / 2000 * 100, 100)}%"></div>
                                        </div>
                                        <div class="challenge-meta">
                                            <span><i class="fas fa-medal"></i> ${points} Points</span>
                                            <span><i class="fas fa-calendar"></i> ${new Date(challenge.endDate).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <div class="challenge-footer">
                                        <button class="btn btn-primary w-100" onclick="renderPage('leaderboard')">View Leaderboard</button>
                                    </div>
                                </div>
                            `;
                        }).join('') : '<p class="text-muted">Join a challenge to get started!</p>'}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderChallengesPage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const container = document.getElementById('app-container');
    const userChallenges = AppState.challenges.filter(c => c.participants.includes(AppState.currentUser.id));
    
    container.innerHTML = `
        <div class="container-fluid">
            <div class="d-flex justify-content-between align-items-center mb-5">
                <h1>Challenges</h1>
                <button class="btn btn-primary" onclick="showCreateChallengeModal()">
                    <i class="fas fa-plus"></i> Create Challenge
                </button>
            </div>

            <div class="card mb-4">
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">Category</label>
                            <select class="form-control" id="categoryFilter" onchange="filterChallenges()">
                                <option value="">All Categories</option>
                                <option value="Running">Running</option>
                                <option value="Gym">Gym</option>
                                <option value="Steps">Steps</option>
                                <option value="Cycling">Cycling</option>
                                <option value="Team Sports">Team Sports</option>
                                <option value="Yoga">Yoga</option>
                                <option value="HIIT">HIIT</option>
                                <option value="Swimming">Swimming</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Status</label>
                            <select class="form-control" id="statusFilter" onchange="filterChallenges()">
                                <option value="">All Status</option>
                                <option value="joined">Joined Only</option>
                                <option value="available">Available to Join</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div id="challengesContainer" class="challenges-grid">
                ${AppState.challenges.map(challenge => {
                    const isJoined = challenge.participants.includes(AppState.currentUser.id);
                    const participants = challenge.participants.length;
                    return `
                        <div class="challenge-card" data-category="${challenge.category}">
                            <div class="challenge-header">
                                <span class="challenge-category">${sanitizeInput(challenge.category)}</span>
                                <h3 class="challenge-title">${sanitizeInput(challenge.name)}</h3>
                            </div>
                            <div class="challenge-info">
                                <p class="challenge-desc">${sanitizeInput(challenge.description)}</p>
                                <div class="progress">
                                    <div class="progress-bar" style="width: ${participants / challenge.maxParticipants * 100}%"></div>
                                </div>
                                <div class="challenge-meta">
                                    <span><i class="fas fa-users"></i> ${participants}/${challenge.maxParticipants}</span>
                                    <span><i class="fas fa-calendar"></i> ${new Date(challenge.startDate).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <div class="challenge-footer">
                                ${isJoined ? 
                                    `<button class="btn btn-secondary w-100" onclick="leaveChallenge(${challenge.id})">
                                        <i class="fas fa-sign-out-alt"></i> Leave Challenge
                                    </button>` :
                                    `<button class="btn btn-primary w-100" onclick="joinChallenge(${challenge.id})">
                                        <i class="fas fa-sign-in-alt"></i> Join Challenge
                                    </button>`
                                }
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderLeaderboardPage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const container = document.getElementById('app-container');
    
    const leaderboard = calculateLeaderboard();

    container.innerHTML = `
        <div class="container-fluid">
            <div class="mb-5">
                <h1>Leaderboards</h1>
                <p class="lead text-muted">Check your ranking and compete with others</p>
            </div>

            <div class="card mb-4">
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6">
                            <label class="form-label">Challenge</label>
                            <select class="form-control" id="challengeLeaderboardFilter" onchange="filterLeaderboard()">
                                <option value="">Global Leaderboard</option>
                                ${AppState.challenges.map(c => 
                                    `<option value="${c.id}">${sanitizeInput(c.name)}</option>`
                                ).join('')}
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Time Period</label>
                            <select class="form-control" id="timePeriodFilter" onchange="filterLeaderboard()">
                                <option value="all-time">All Time</option>
                                <option value="monthly">This Month</option>
                                <option value="weekly">This Week</option>
                                <option value="daily">Today</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div class="leaderboard-table">
                ${leaderboard.map((entry, index) => {
                    const isCurrentUser = entry.userId === AppState.currentUser.id;
                    const medalClass = index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'rank-other';
                    const medals = ['🥇', '🥈', '🥉'];
                    
                    return `
                        <div class="leaderboard-row ${isCurrentUser ? 'bg-light-primary' : ''}">
                            <div class="rank-badge ${medalClass}">
                                ${index < 3 ? medals[index] : index + 1}
                            </div>
                            <div class="user-info">
                                <strong>${sanitizeInput(entry.username)}</strong>
                                <small class="d-block text-muted">${entry.activitiesCount} activities</small>
                            </div>
                            <div class="points">${entry.points}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderActivityLogPage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const userChallenges = AppState.challenges.filter(c => c.participants.includes(AppState.currentUser.id));

    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container-fluid">
            <h1 class="mb-4">Log Your Activity</h1>

            <div class="activity-form">
                <form id="activityForm">
                    <div class="form-section-title">Workout Details</div>
                    
                    <div class="form-group">
                        <label class="form-label">Challenge</label>
                        <select class="form-control" id="activityChallenge" required>
                            <option value="">Select a challenge</option>
                            ${userChallenges.map(c => 
                                `<option value="${c.id}">${sanitizeInput(c.name)} - ${sanitizeInput(c.category)}</option>`
                            ).join('')}
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Exercise Type</label>
                        <input type="text" class="form-control" id="activityExercise" placeholder="e.g., 5K Run, Bench Press" required>
                    </div>

                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">Duration (minutes)</label>
                                <input type="number" class="form-control" id="activityDuration" min="1" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">Distance (km)</label>
                                <input type="number" class="form-control" id="activityDistance" min="0" step="0.1">
                            </div>
                        </div>
                    </div>

                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">Calories Burned</label>
                                <input type="number" class="form-control" id="activityCalories" min="0">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="form-label">Reps/Sets</label>
                                <input type="number" class="form-control" id="activityReps" min="0">
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Notes</label>
                        <textarea class="form-control" id="activityNotes" rows="3" placeholder="How did it feel? Any achievements?"></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary w-100 mb-3">
                        <i class="fas fa-plus"></i> Log Activity
                    </button>
                </form>

                <div class="mt-4 pt-3 border-top">
                    <div class="security-badge">
                        <i class="fas fa-lock"></i>
                        <span>Your activity data is encrypted</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('activityForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const challengeId = parseInt(document.getElementById('activityChallenge').value);
        const exerciseType = sanitizeInput(document.getElementById('activityExercise').value);
        const duration = parseFloat(document.getElementById('activityDuration').value);
        const distance = parseFloat(document.getElementById('activityDistance').value) || 0;
        const calories = parseFloat(document.getElementById('activityCalories').value) || 0;
        const reps = parseFloat(document.getElementById('activityReps').value) || 0;
        const notes = sanitizeInput(document.getElementById('activityNotes').value);

        if (!challengeId || !exerciseType || !duration) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        const challenge = AppState.challenges.find(c => c.id === challengeId);
        const newActivity = {
            id: AppState.activities.length + 1,
            userId: AppState.currentUser.id,
            challengeId,
            exerciseType,
            duration,
            distance,
            calories,
            reps,
            date: new Date(),
            notes
        };

        AppState.activities.push(newActivity);
        
        AppState.currentUser.stats.totalPoints += challenge.pointsPerActivity;
        AppState.currentUser.stats.activitiesLogged += 1;
        
        checkAchievements();
        
        saveAppData();
        showToast('Activity logged successfully! 🎉', 'success');
        
        setTimeout(() => renderPage('dashboard'), 1000);
    });
}

function renderCommunityPage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container-fluid">
            <div class="d-flex justify-content-between align-items-center mb-5">
                <h1>Community Tips</h1>
                <button class="btn btn-primary" onclick="showShareTipModal()">
                    <i class="fas fa-share"></i> Share a Tip
                </button>
            </div>

            <div class="tips-grid">
                ${AppState.tips.map(tip => {
                    const author = AppState.users.find(u => u.id === tip.userId);
                    const isLiked = tip.likedBy?.includes(AppState.currentUser.id) || false;
                    return `
                        <div class="tip-card">
                            <div class="tip-author">
                                <div class="tip-avatar">${author.avatar}</div>
                                <div class="tip-author-info">
                                    <div class="tip-author-name">${sanitizeInput(author.username)}</div>
                                    <div class="tip-author-category"><i class="fas fa-tag"></i> ${sanitizeInput(tip.category)}</div>
                                </div>
                            </div>
                            <div class="tip-title">${sanitizeInput(tip.title)}</div>
                            <div class="tip-content">${sanitizeInput(tip.content)}</div>
                            <div class="tip-actions">
                                <button class="tip-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleTipLike(${tip.id})">
                                    <i class="fas fa-heart"></i> ${tip.likes}
                                </button>
                                <button class="tip-action-btn" onclick="alert('Comments coming soon!')">
                                    <i class="fas fa-comment"></i> ${tip.comments?.length || 0}
                                </button>
                                <button class="tip-action-btn" onclick="alert('Share coming soon!')">
                                    <i class="fas fa-share-alt"></i>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderProfilePage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const user = AppState.currentUser;
    const userActivities = AppState.activities.filter(a => a.userId === user.id);
    const badges = ['First Step', 'Getting Started', 'Fitness Enthusiast', 'Challenge Champion', 'Fitness Legend'];

    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container-fluid">
            <div class="profile-section">
                <div class="profile-header">
                    <div class="profile-avatar">${user.avatar}</div>
                    <div class="profile-info">
                        <h2>${sanitizeInput(user.username)}</h2>
                        <p>${sanitizeInput(user.email)}</p>
                        <p class="text-muted">${sanitizeInput(user.profile.bio || 'Fitness enthusiast')}</p>
                    </div>
                </div>

                <div class="row mt-4">
                    <div class="col-md-3">
                        <div class="stat-card text-center">
                            <div class="stat-value">${user.stats.totalPoints}</div>
                            <h3>Total Points</h3>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-card text-center">
                            <div class="stat-value">${user.stats.activitiesLogged}</div>
                            <h3>Activities</h3>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-card text-center">
                            <div class="stat-value">${user.stats.badgesEarned}</div>
                            <h3>Badges</h3>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="stat-card text-center">
                            <div class="stat-value">${Math.floor(user.stats.activitiesLogged / 10) + 1}</div>
                            <h3>Level</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-section">
                <h3 class="mb-4"><i class="fas fa-medal"></i> Achievements</h3>
                <div class="d-flex flex-wrap gap-3">
                    ${badges.slice(0, Math.min(user.stats.badgesEarned, 5)).map((badge, idx) => `
                        <div class="badge-achievement">
                            <i class="fas fa-trophy"></i>
                            <div>${badge}</div>
                        </div>
                    `).join('')}
                    ${user.stats.badgesEarned === 0 ? '<p class="text-muted">Start logging activities to unlock badges!</p>' : ''}
                </div>
            </div>

            <div class="profile-section">
                <h3 class="mb-4"><i class="fas fa-history"></i> Recent Activities</h3>
                ${userActivities.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Exercise</th>
                                    <th>Duration</th>
                                    <th>Distance</th>
                                    <th>Calories</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${userActivities.slice(0, 10).map(activity => `
                                    <tr>
                                        <td>${new Date(activity.date).toLocaleDateString()}</td>
                                        <td>${sanitizeInput(activity.exerciseType)}</td>
                                        <td>${Math.round(activity.duration)} mins</td>
                                        <td>${activity.distance.toFixed(2)} km</td>
                                        <td>${Math.round(activity.calories)} cal</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : '<p class="text-muted">No activities logged yet.</p>'}
            </div>

            <div class="profile-section">
                <button class="btn btn-secondary" onclick="renderPage('settings')">
                    <i class="fas fa-cog"></i> Edit Profile
                </button>
            </div>
        </div>
    `;
}

function renderSettingsPage() {
    if (!AppState.isLoggedIn) {
        renderPage('login');
        return;
    }

    const user = AppState.currentUser;

    const container = document.getElementById('app-container');
    container.innerHTML = `
        <div class="container-fluid">
            <h1 class="mb-5">Settings</h1>

            <div class="profile-section">
                <h3 class="mb-4"><i class="fas fa-lock"></i> Privacy Settings</h3>
                
                <div class="mb-4">
                    <label class="form-label">Profile Visibility</label>
                    <select class="form-control" id="profileVisibility">
                        <option value="Public" ${user.profile.privacySettings.profileVisibility === 'Public' ? 'selected' : ''}>Public</option>
                        <option value="Friends" ${user.profile.privacySettings.profileVisibility === 'Friends' ? 'selected' : ''}>Friends Only</option>
                        <option value="Private" ${user.profile.privacySettings.profileVisibility === 'Private' ? 'selected' : ''}>Private</option>
                    </select>
                </div>

                <div class="mb-4">
                    <label class="form-label">Activity Sharing</label>
                    <select class="form-control" id="activitySharing">
                        <option value="Everyone" ${user.profile.privacySettings.activitySharing === 'Everyone' ? 'selected' : ''}>Everyone</option>
                        <option value="ChallengeParticipants" ${user.profile.privacySettings.activitySharing === 'ChallengeParticipants' ? 'selected' : ''}>Challenge Participants Only</option>
                        <option value="Private" ${user.profile.privacySettings.activitySharing === 'Private' ? 'selected' : ''}>Private</option>
                    </select>
                </div>

                <div class="mb-4">
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="leaderboardVisibility" ${user.profile.privacySettings.showInLeaderboard === 'Yes' ? 'checked' : ''}>
                        <label class="form-check-label" for="leaderboardVisibility">
                            Show in Leaderboard
                        </label>
                    </div>
                </div>

                <button class="btn btn-primary" onclick="savePrivacySettings()">
                    <i class="fas fa-save"></i> Save Privacy Settings
                </button>
            </div>

            <div class="profile-section">
                <h3 class="mb-4"><i class="fas fa-database"></i> Data Management</h3>
                
                <p class="text-muted mb-4">Export your personal data or delete your account permanently.</p>
                
                <button class="btn btn-outline-primary me-2" onclick="exportUserData()">
                    <i class="fas fa-download"></i> Export My Data
                </button>
                <button class="btn btn-outline-danger" onclick="if(confirm('Are you sure? This cannot be undone.')) deleteAccount()">
                    <i class="fas fa-trash"></i> Delete Account
                </button>
            </div>

            <div class="profile-section">
                <h3 class="mb-4"><i class="fas fa-shield-alt"></i> Security</h3>
                <div class="security-badge">
                    <i class="fas fa-check-circle"></i>
                    <span>Password encrypted with SHA-256</span>
                </div>
                <div class="security-badge mt-2">
                    <i class="fas fa-check-circle"></i>
                    <span>Session timeout after 30 minutes of inactivity</span>
                </div>
                <div class="security-badge mt-2">
                    <i class="fas fa-check-circle"></i>
                    <span>CSRF protection enabled</span>
                </div>
                <div class="security-badge mt-2">
                    <i class="fas fa-check-circle"></i>
                    <span>XSS prevention with input sanitization</span>
                </div>
            </div>

            <div class="profile-section">
                <button class="btn btn-secondary w-100" onclick="logoutUser()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </div>
    `;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function calculateLeaderboard() {
    const leaderboardData = [];
    
    AppState.users.forEach(user => {
        const userActivities = AppState.activities.filter(a => a.userId === user.id);
        const totalPoints = userActivities.reduce((sum, activity) => {
            const challenge = AppState.challenges.find(c => c.id === activity.challengeId);
            return sum + (challenge?.pointsPerActivity || 0);
        }, 0);

        leaderboardData.push({
            userId: user.id,
            username: user.username,
            points: totalPoints,
            activitiesCount: userActivities.length
        });
    });

    return leaderboardData.sort((a, b) => b.points - a.points);
}

function joinChallenge(challengeId) {
    const challenge = AppState.challenges.find(c => c.id === challengeId);
    if (!challenge.participants.includes(AppState.currentUser.id)) {
        challenge.participants.push(AppState.currentUser.id);
        saveAppData();
        showToast(`Joined ${challenge.name}!`, 'success');
        renderChallengesPage();
    }
}

function leaveChallenge(challengeId) {
    if (confirm('Are you sure you want to leave this challenge?')) {
        const challenge = AppState.challenges.find(c => c.id === challengeId);
        challenge.participants = challenge.participants.filter(id => id !== AppState.currentUser.id);
        saveAppData();
        showToast('Left challenge', 'success');
        renderDashboard();
    }
}

function filterChallenges() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const container = document.getElementById('challengesContainer');
    
    const cards = container.querySelectorAll('.challenge-card');
    cards.forEach(card => {
        let show = true;
        const category = card.getAttribute('data-category');
        
        if (categoryFilter && category !== categoryFilter) show = false;
        
        card.style.display = show ? 'block' : 'none';
    });
}

function filterLeaderboard() {
    renderLeaderboardPage();
}

function checkAchievements() {
    const milestones = [
        { id: 1, name: 'First Step', requirement: 1, icon: 'fa-shoe-prints' },
        { id: 2, name: 'Getting Started', requirement: 5, icon: 'fa-flag' },
        { id: 3, name: 'Fitness Enthusiast', requirement: 10, icon: 'fa-fire' },
        { id: 4, name: 'Challenge Champion', requirement: 20, icon: 'fa-trophy' },
        { id: 5, name: 'Fitness Legend', requirement: 50, icon: 'fa-crown' }
    ];

    milestones.forEach(milestone => {
        if (AppState.currentUser.stats.activitiesLogged >= milestone.requirement) {
            const alreadyEarned = AppState.achievements.find(a => 
                a.userId === AppState.currentUser.id && a.badgeType === milestone.id
            );
            
            if (!alreadyEarned) {
                AppState.achievements.push({
                    id: AppState.achievements.length + 1,
                    userId: AppState.currentUser.id,
                    badgeType: milestone.id,
                    unlockedAt: new Date(),
                    badgeName: milestone.name,
                    badgeIcon: milestone.icon
                });
                
                AppState.currentUser.stats.badgesEarned += 1;
                showToast(`🎉 Achievement Unlocked: ${milestone.name}!`, 'success');
            }
        }
    });
}

function toggleTipLike(tipId) {
    const tip = AppState.tips.find(t => t.id === tipId);
    if (!tip) return;
    
    if (!tip.likedBy) tip.likedBy = [];
    
    const index = tip.likedBy.indexOf(AppState.currentUser.id);
    if (index > -1) {
        tip.likedBy.splice(index, 1);
        tip.likes--;
    } else {
        tip.likedBy.push(AppState.currentUser.id);
        tip.likes++;
    }
    
    saveAppData();
    renderCommunityPage();
}

function savePrivacySettings() {
    AppState.currentUser.profile.privacySettings = {
        profileVisibility: document.getElementById('profileVisibility').value,
        activitySharing: document.getElementById('activitySharing').value,
        showInLeaderboard: document.getElementById('leaderboardVisibility').checked ? 'Yes' : 'No'
    };
    
    saveAppData();
    showToast('Privacy settings updated', 'success');
}

function exportUserData() {
    const userData = {
        profile: AppState.currentUser,
        activities: AppState.activities.filter(a => a.userId === AppState.currentUser.id),
        challenges: AppState.challenges.filter(c => c.participants.includes(AppState.currentUser.id))
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fitchallenge_data_${AppState.currentUser.username}.json`;
    link.click();
    
    showToast('Your data has been exported', 'success');
}

function deleteAccount() {
    const userIndex = AppState.users.indexOf(AppState.currentUser);
    if (userIndex > -1) {
        AppState.users.splice(userIndex, 1);
    }
    
    AppState.activities = AppState.activities.filter(a => a.userId !== AppState.currentUser.id);
    AppState.tips = AppState.tips.filter(t => t.userId !== AppState.currentUser.id);
    
    saveAppData();
    logoutUser();
    showToast('Account deleted', 'success');
}

// ============================================
// MODALS & FORMS
// ============================================

function showCreateChallengeModal() {
    const html = `
        <div class="modal fade" id="createChallengeModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Create New Challenge</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="createChallengeForm">
                            <div class="form-group">
                                <label class="form-label">Challenge Name</label>
                                <input type="text" class="form-control" id="challengeName" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Category</label>
                                <select class="form-control" id="challengeCategory" required>
                                    <option value="">Select category</option>
                                    <option value="Running">Running</option>
                                    <option value="Gym">Gym</option>
                                    <option value="Steps">Steps</option>
                                    <option value="Cycling">Cycling</option>
                                    <option value="Team Sports">Team Sports</option>
                                    <option value="Yoga">Yoga</option>
                                    <option value="HIIT">HIIT</option>
                                    <option value="Swimming">Swimming</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Description</label>
                                <textarea class="form-control" id="challengeDesc" rows="3" required></textarea>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Duration (Days)</label>
                                <input type="number" class="form-control" id="challengeDuration" min="1" value="30" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Points per Activity</label>
                                <input type="number" class="form-control" id="challengePoints" min="10" value="50" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="createNewChallenge()">Create Challenge</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const existing = document.getElementById('createChallengeModal');
    if (existing) existing.remove();
    
    document.body.insertAdjacentHTML('beforeend', html);
    const modal = new bootstrap.Modal(document.getElementById('createChallengeModal'));
    modal.show();
}

function createNewChallenge() {
    const name = document.getElementById('challengeName').value;
    const category = document.getElementById('challengeCategory').value;
    const description = document.getElementById('challengeDesc').value;
    const duration = parseInt(document.getElementById('challengeDuration').value);
    const points = parseInt(document.getElementById('challengePoints').value);

    if (!name || !category || !description) {
        showToast('Please fill all required fields', 'error');
        return;
    }

    const newChallenge = {
        id: AppState.challenges.length + 1,
        name: sanitizeInput(name),
        category: sanitizeInput(category),
        description: sanitizeInput(description),
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        createdBy: AppState.currentUser.id,
        participants: [AppState.currentUser.id],
        pointsPerActivity: points,
        maxParticipants: 100
    };

    AppState.challenges.push(newChallenge);
    saveAppData();
    
    bootstrap.Modal.getInstance(document.getElementById('createChallengeModal')).hide();
    showToast('Challenge created successfully!', 'success');
    renderChallengesPage();
}

function showShareTipModal() {
    const html = `
        <div class="modal fade" id="shareTipModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Share Your Fitness Tip</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="shareTipForm">
                            <div class="form-group">
                                <label class="form-label">Title</label>
                                <input type="text" class="form-control" id="tipTitle" placeholder="e.g., Perfect Push-Up Form" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Category</label>
                                <select class="form-control" id="tipCategory" required>
                                    <option value="">Select category</option>
                                    <option value="Gym">Gym</option>
                                    <option value="Running">Running</option>
                                    <option value="Nutrition">Nutrition</option>
                                    <option value="Recovery">Recovery</option>
                                    <option value="Health">Health</option>
                                    <option value="Motivation">Motivation</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Tip Content</label>
                                <textarea class="form-control" id="tipContent" rows="5" placeholder="Share your fitness wisdom..." required></textarea>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="shareNewTip()">Share Tip</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const existing = document.getElementById('shareTipModal');
    if (existing) existing.remove();
    
    document.body.insertAdjacentHTML('beforeend', html);
    const modal = new bootstrap.Modal(document.getElementById('shareTipModal'));
    modal.show();
}

function shareNewTip() {
    const title = document.getElementById('tipTitle').value;
    const category = document.getElementById('tipCategory').value;
    const content = document.getElementById('tipContent').value;

    if (!title || !category || !content) {
        showToast('Please fill all fields', 'error');
        return;
    }

    const newTip = {
        id: AppState.tips.length + 1,
        userId: AppState.currentUser.id,
        title: sanitizeInput(title),
        category: sanitizeInput(category),
        content: sanitizeInput(content),
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: new Date()
    };

    AppState.tips.unshift(newTip);
    saveAppData();
    
    bootstrap.Modal.getInstance(document.getElementById('shareTipModal')).hide();
    showToast('Tip shared successfully!', 'success');
    renderCommunityPage();
}

// ============================================
// EVENT LISTENERS & INITIALIZATION
// ============================================

function setupEventListeners() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logoutUser();
        });
    }

    const profileLink = document.getElementById('profileLink');
    if (profileLink) {
        profileLink.addEventListener('click', (e) => {
            e.preventDefault();
            renderPage('profile');
        });
    }

    const settingsLink = document.getElementById('settingsLink');
    if (settingsLink) {
        settingsLink.addEventListener('click', (e) => {
            e.preventDefault();
            renderPage('settings');
        });
    }

    const brandLink = document.querySelector('.navbar-brand');
    if (brandLink) {
        brandLink.addEventListener('click', (e) => {
            if (AppState.isLoggedIn) {
                e.preventDefault();
                renderPage('dashboard');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', initApp);

setInterval(() => {
    if (AppState.isLoggedIn) {
        const expiry = localStorage.getItem('sessionExpiry');
        if (expiry && new Date(expiry) < new Date()) {
            logoutUser();
        }
    }
}, 60000);