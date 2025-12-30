// Course data
const courses = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        instructor: "Sarah Johnson",
        duration: "8 weeks",
        icon: "💻",
        description: "Learn HTML, CSS, and JavaScript from scratch. Build responsive websites and web applications.",
        price: "Free"
    },
    {
        id: 2,
        title: "Python Programming",
        instructor: "Michael Chen",
        duration: "10 weeks",
        icon: "🐍",
        description: "Master Python programming language. Learn data structures, algorithms, and OOP concepts.",
        price: "$99"
    },
    {
        id: 3,
        title: "Data Science & Analytics",
        instructor: "Emily Rodriguez",
        duration: "12 weeks",
        icon: "📊",
        description: "Explore data analysis, visualization, and machine learning fundamentals.",
        price: "$149"
    },
    {
        id: 4,
        title: "UI/UX Design",
        instructor: "David Kim",
        duration: "6 weeks",
        icon: "🎨",
        description: "Design beautiful and user-friendly interfaces. Learn design principles and tools.",
        price: "$79"
    },
    {
        id: 5,
        title: "Mobile App Development",
        instructor: "Lisa Anderson",
        duration: "10 weeks",
        icon: "📱",
        description: "Build native and cross-platform mobile applications using modern frameworks.",
        price: "$129"
    },
    {
        id: 6,
        title: "Cloud Computing",
        instructor: "James Wilson",
        duration: "8 weeks",
        icon: "☁️",
        description: "Learn AWS, Azure, and Google Cloud. Deploy and manage cloud infrastructure.",
        price: "$199"
    }
];

// Initialize courses in localStorage
function initializeCourses() {
    if (!localStorage.getItem('allCourses')) {
        localStorage.setItem('allCourses', JSON.stringify(courses));
    }
    if (!localStorage.getItem('registeredCourses')) {
        localStorage.setItem('registeredCourses', JSON.stringify({}));
    }
    if (!localStorage.getItem('registeredUsers')) {
        const defaultUsers = {
            'alex@gmail.com': {
                fullName: 'Alex Johnson',
                email: 'alex@gmail.com',
                password: 'pass',
                createdAt: new Date().toISOString()
            }
        };
        localStorage.setItem('registeredUsers', JSON.stringify(defaultUsers));
    }
}

// Display courses
function displayCourses() {
    const coursesContainer = document.getElementById('coursesContainer');
    const allCourses = JSON.parse(localStorage.getItem('allCourses') || JSON.stringify(courses));
    let userData = JSON.parse(localStorage.getItem('userData') || 'null');
    
    // Auto-login alex@gmail.com if not logged in
    if (!userData) {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
        if (registeredUsers['alex@gmail.com']) {
            userData = {
                email: 'alex@gmail.com',
                loginTime: new Date().toISOString()
            };
            localStorage.setItem('userData', JSON.stringify(userData));
        }
    }
    
    const userEmail = userData ? userData.email : null;
    const registeredCourses = JSON.parse(localStorage.getItem('registeredCourses') || '{}');
    const userRegisteredCourses = userEmail ? (registeredCourses[userEmail] || []) : [];

    // Show login prompt if not registered
    if (!userEmail) {
        coursesContainer.innerHTML = `
            <div class="login-prompt">
                <div class="prompt-icon">🔐</div>
                <h3>Get Started</h3>
                <p>Register as a student to enroll in courses</p>
                <a href="signup.html" class="submit-btn" style="text-decoration: none; display: inline-block; margin-top: 20px;">Register Now</a>
            </div>
        `;
        return;
    }

    if (allCourses.length === 0) {
        coursesContainer.innerHTML = '<p>No courses available at the moment.</p>';
        return;
    }

    const coursesHtml = allCourses.map(course => {
        const isRegistered = userRegisteredCourses.includes(course.id);
        return `
            <div class="course-item">
                <div class="course-header">
                    <div class="course-icon-large">${course.icon}</div>
                    <div class="course-info">
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-instructor">👤 ${course.instructor}</p>
                        <p class="course-description">${course.description}</p>
                    </div>
                </div>
                <div class="course-footer">
                    <div class="course-details">
                        <span class="course-duration">⏱️ ${course.duration}</span>
                        <span class="course-price">${course.price}</span>
                    </div>
                    <button 
                        class="register-btn ${isRegistered ? 'registered' : ''}" 
                        data-course-id="${course.id}"
                        ${isRegistered ? 'disabled' : ''}
                    >
                        ${isRegistered ? '✓ Registered' : 'Register Now'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    coursesContainer.innerHTML = coursesHtml;

    // Add event listeners to register buttons
    document.querySelectorAll('.register-btn').forEach(btn => {
        btn.addEventListener('click', handleCourseRegistration);
    });
}

// Handle course registration
function handleCourseRegistration(e) {
    const button = e.target;
    const courseId = parseInt(button.getAttribute('data-course-id'));
    
    // Check if user is logged in
    let userData = JSON.parse(localStorage.getItem('userData') || 'null');
    
    if (!userData) {
        // Try to auto-login with alex@gmail.com if exists
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
        if (registeredUsers['alex@gmail.com']) {
            userData = {
                email: 'alex@gmail.com',
                loginTime: new Date().toISOString()
            };
            localStorage.setItem('userData', JSON.stringify(userData));
        } else {
            showMessage('Please register first to enroll in courses.', 'error');
            setTimeout(() => {
                window.location.href = 'signup.html';
            }, 2000);
            return;
        }
    }

    const userEmail = userData.email;
    const registeredCourses = JSON.parse(localStorage.getItem('registeredCourses') || '{}');
    
    if (!registeredCourses[userEmail]) {
        registeredCourses[userEmail] = [];
    }

    // Check if already registered
    if (registeredCourses[userEmail].includes(courseId)) {
        showMessage('You are already registered for this course!', 'error');
        return;
    }

    // Register for course
    registeredCourses[userEmail].push(courseId);
    localStorage.setItem('registeredCourses', JSON.stringify(registeredCourses));

    // Update button
    button.classList.add('registered');
    button.disabled = true;
    button.textContent = '✓ Registered';

    showMessage('Successfully registered for the course!', 'success');
    
    // Show option to view dashboard
    setTimeout(() => {
        if (confirm('Course registered! Would you like to view your courses?')) {
            window.location.href = 'dashboard.html';
        }
    }, 1500);
}

// Show message
function showMessage(message, type = 'success') {
    // Create message element if it doesn't exist
    let messageDiv = document.getElementById('formMessage');
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.id = 'formMessage';
        messageDiv.className = 'form-message';
        const card = document.querySelector('.login-card');
        if (card) {
            card.appendChild(messageDiv);
        }
    }

    messageDiv.textContent = message;
    messageDiv.className = `form-message ${type} show`;

    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 3000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeCourses();
    displayCourses();
});

