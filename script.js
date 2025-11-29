// ============================================
// Configuration & State Management
// ============================================

const CONFIG = {
    loadingSteps: [
        { text: 'جاري الاتصال بالخادم...', duration: 800 },
        { text: 'تحليل اسم المستخدم...', duration: 1000 },
        { text: 'جلب معلومات الحساب...', duration: 1200 },
        { text: 'تحميل البيانات العامة...', duration: 1000 },
        { text: 'معالجة الصور...', duration: 800 },
        { text: 'جاري الإنتهاء...', duration: 600 }
    ],
    minLoadingTime: 5000,
    maxLoadingTime: 8000
};

let currentProgress = 0;

// ============================================
// Form Submission Handler
// ============================================

document.getElementById('hackForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!validateUsername(username)) {
        showError('اسم المستخدم غير صحيح. يرجى التأكد من الإدخال.');
        return;
    }
    
    if (!validateEmail(email)) {
        showError('البريد الإلكتروني غير صحيح.');
        return;
    }
    
    if (!terms) {
        showError('يجب الموافقة على شروط الاستخدام.');
        return;
    }
    
    // Clear error and start process
    hideError();
    startLoadingProcess(username);
});

// ============================================
// Validation Functions
// ============================================

function validateUsername(username) {
    // Remove @ if present
    username = username.replace('@', '').replace('https://instagram.com/', '');
    
    // Instagram username regex: 1-30 characters, letters, numbers, dots, underscores
    const usernameRegex = /^[a-zA-Z0-9._]{1,30}$/;
    return usernameRegex.test(username);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// Error Display Functions
// ============================================

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    errorText.textContent = message;
    errorDiv.style.display = 'flex';
    
    // Scroll to error
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}

// ============================================
// Loading Process
// ============================================

async function startLoadingProcess(username) {
    // Hide form, show loading
    document.getElementById('formSection').style.display = 'none';
    document.getElementById('loadingSection').style.display = 'block';
    
    // Scroll to loading section
    document.getElementById('loadingSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Clean username
    const cleanUsername = username.replace('@', '').replace('https://instagram.com/', '').trim();
    
    // Start progress animation
    await animateProgress();
    
    // Show profile section briefly
    await showProfilePreview(cleanUsername);
    
    // Generate and show results
    await showResults(cleanUsername);
}

// ============================================
// Progress Animation
// ============================================

async function animateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = document.getElementById('progressPercentage');
    const loadingText = document.getElementById('loadingText');
    
    currentProgress = 0;
    
    for (let i = 0; i < CONFIG.loadingSteps.length; i++) {
        const step = CONFIG.loadingSteps[i];
        loadingText.textContent = step.text;
        
        // Calculate progress for this step
        const startProgress = currentProgress;
        const endProgress = ((i + 1) / CONFIG.loadingSteps.length) * 100;
        
        await animateProgressBar(startProgress, endProgress, step.duration);
        currentProgress = endProgress;
    }
}

function animateProgressBar(start, end, duration) {
    return new Promise(resolve => {
        const startTime = Date.now();
        const progressFill = document.getElementById('progressFill');
        const progressPercentage = document.getElementById('progressPercentage');
        
        function update() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = start + (end - start) * progress;
            
            progressFill.style.width = currentValue + '%';
            progressPercentage.textContent = Math.round(currentValue) + '%';
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                resolve();
            }
        }
        
        update();
    });
}

// ============================================
// Profile Preview
// ============================================

async function showProfilePreview(username) {
    document.getElementById('loadingSection').style.display = 'none';
    document.getElementById('profileSection').style.display = 'block';
    
    // Set profile image (use a placeholder or generate one)
    const profileImage = document.getElementById('profileImage');
    profileImage.src = `https://ui-avatars.com/api/?name=${username}&size=150&background=833AB4&color=fff&bold=true`;
    
    document.getElementById('profileName').textContent = username;
    document.getElementById('profileUsername').textContent = '@' + username;
    
    // Scroll to profile
    document.getElementById('profileSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Wait for 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));
}

// ============================================
// Generate Fake Data
// ============================================

function generateFakeData(username) {
    // Generate realistic random numbers
    const followers = Math.floor(Math.random() * 10000) + 500;
    const following = Math.floor(Math.random() * 1000) + 100;
    const posts = Math.floor(Math.random() * 500) + 20;
    const verified = Math.random() > 0.8; // 20% chance of verified
    
    const fakeBios = [
        `مرحباً! أنا ${username} 📸`,
        `🌟 محب للتصوير والسفر`,
        `✨ عاشق للحياة | مبدع محتوى`,
        `📷 مصور فوتوغرافي | ${username}`,
        `🎨 فنان | مبتكر | ${username}`,
        `💼 رائد أعمال | متحمس للتكنولوجيا`,
        `🌍 مسافر حول العالم`,
        `🎬 صانع محتوى | مبدع`,
    ];
    
    const randomBio = fakeBios[Math.floor(Math.random() * fakeBios.length)];
    
    return {
        username: username,
        fullName: generateFullName(username),
        followers: followers.toLocaleString('ar-EG'),
        following: following.toLocaleString('ar-EG'),
        posts: posts.toLocaleString('ar-EG'),
        verified: verified ? 'نعم ✓' : 'لا',
        bio: randomBio,
        profileImage: `https://ui-avatars.com/api/?name=${username}&size=150&background=833AB4&color=fff&bold=true`
    };
}

function generateFullName(username) {
    const firstNames = ['أحمد', 'محمد', 'علي', 'عمر', 'خالد', 'فاطمة', 'عائشة', 'مريم', 'سارة', 'نور'];
    const lastNames = ['العلي', 'الأحمد', 'السعيد', 'المحمد', 'الخالد', 'العمر', 'الحسن', 'النور'];
    
    // Sometimes use the username as is
    if (Math.random() > 0.5) {
        return username.charAt(0).toUpperCase() + username.slice(1);
    }
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return `${firstName} ${lastName}`;
}

// ============================================
// Show Results
// ============================================

async function showResults(username) {
    const data = generateFakeData(username);
    
    // Hide profile preview
    document.getElementById('profileSection').style.display = 'none';
    
    // Update results with data
    document.getElementById('fullName').textContent = data.fullName;
    document.getElementById('usernameResult').textContent = '@' + data.username;
    document.getElementById('followers').textContent = data.followers;
    document.getElementById('following').textContent = data.following;
    document.getElementById('posts').textContent = data.posts;
    document.getElementById('verified').textContent = data.verified;
    document.getElementById('bio').textContent = data.bio;
    
    // Show results section
    document.getElementById('resultsSection').style.display = 'block';
    
    // Scroll to results
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// Reset Form
// ============================================

function resetForm() {
    // Hide all sections except form
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('loadingSection').style.display = 'none';
    document.getElementById('profileSection').style.display = 'none';
    
    // Show form section
    document.getElementById('formSection').style.display = 'block';
    
    // Clear form
    document.getElementById('hackForm').reset();
    hideError();
    
    // Scroll to form
    document.getElementById('formSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ============================================
// Additional Features
// ============================================

// Prevent multiple submissions
let isProcessing = false;

document.getElementById('hackForm').addEventListener('submit', function(e) {
    if (isProcessing) {
        e.preventDefault();
        return;
    }
});

// Add enter key support for form
document.getElementById('username').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !isProcessing) {
        document.getElementById('hackForm').dispatchEvent(new Event('submit'));
    }
});

// Auto-clean username input (remove @ and URLs)
document.getElementById('username').addEventListener('input', function(e) {
    let value = e.target.value;
    
    // Remove instagram.com URL if pasted
    value = value.replace('https://instagram.com/', '');
    value = value.replace('http://instagram.com/', '');
    value = value.replace('instagram.com/', '');
    value = value.replace('www.instagram.com/', '');
    
    e.target.value = value;
});

// Add smooth scroll behavior to all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// Console Easter Egg
// ============================================

console.log('%c⚠️ تحذير!', 'color: #ff4757; font-size: 24px; font-weight: bold;');
console.log('%cهذا الموقع للترفيه فقط ولا يقوم بأي اختراق فعلي.', 'color: #ffd700; font-size: 16px;');
console.log('%c🔒 جميع البيانات المعروضة وهمية ولا نحتفظ بأي معلومات.', 'color: #00d4aa; font-size: 14px;');
console.log('%c💻 مصنوع بواسطة AI | 2024', 'color: #833AB4; font-size: 12px;');