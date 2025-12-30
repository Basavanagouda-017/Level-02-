// DOM Elements
const signupForm = document.getElementById('signupForm');
const fullNameInput = document.getElementById('fullName');
const signupEmailInput = document.getElementById('signupEmail');
const signupPasswordInput = document.getElementById('signupPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const toggleSignupPasswordBtn = document.getElementById('toggleSignupPassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const signupSubmitBtn = document.getElementById('signupSubmitBtn');
const fullNameError = document.getElementById('fullNameError');
const signupEmailError = document.getElementById('signupEmailError');
const signupPasswordError = document.getElementById('signupPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const signupFormMessage = document.getElementById('signupFormMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password validation - minimum 6 characters
const minPasswordLength = 6;

// Initialize registered users if not exists
function initializeUsers() {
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeUsers();
    
    // Add event listeners
    fullNameInput.addEventListener('input', validateFullName);
    fullNameInput.addEventListener('blur', validateFullName);
    signupEmailInput.addEventListener('input', validateSignupEmail);
    signupEmailInput.addEventListener('blur', validateSignupEmail);
    signupPasswordInput.addEventListener('input', validateSignupPassword);
    signupPasswordInput.addEventListener('blur', validateSignupPassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
    toggleSignupPasswordBtn.addEventListener('click', () => togglePasswordVisibility(signupPasswordInput, toggleSignupPasswordBtn));
    toggleConfirmPasswordBtn.addEventListener('click', () => togglePasswordVisibility(confirmPasswordInput, toggleConfirmPasswordBtn));
    signupForm.addEventListener('submit', handleSignupSubmit);
});

// Full name validation
function validateFullName() {
    const fullName = fullNameInput.value.trim();
    
    if (fullName === '') {
        showError(fullNameError, 'Full name is required');
        fullNameInput.classList.add('invalid');
        fullNameInput.classList.remove('valid');
        return false;
    }
    
    if (fullName.length < 2) {
        showError(fullNameError, 'Name must be at least 2 characters');
        fullNameInput.classList.add('invalid');
        fullNameInput.classList.remove('valid');
        return false;
    }
    
    hideError(fullNameError);
    fullNameInput.classList.remove('invalid');
    fullNameInput.classList.add('valid');
    return true;
}

// Email validation
function validateSignupEmail() {
    const email = signupEmailInput.value.trim();
    
    if (email === '') {
        showError(signupEmailError, 'Email is required');
        signupEmailInput.classList.add('invalid');
        signupEmailInput.classList.remove('valid');
        return false;
    }
    
    if (!emailRegex.test(email)) {
        showError(signupEmailError, 'Please enter a valid email address');
        signupEmailInput.classList.add('invalid');
        signupEmailInput.classList.remove('valid');
        return false;
    }
    
    // Check if email already exists
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
    if (registeredUsers[email.toLowerCase()]) {
        showError(signupEmailError, 'This email is already registered');
        signupEmailInput.classList.add('invalid');
        signupEmailInput.classList.remove('valid');
        return false;
    }
    
    hideError(signupEmailError);
    signupEmailInput.classList.remove('invalid');
    signupEmailInput.classList.add('valid');
    return true;
}

// Password validation
function validateSignupPassword() {
    const password = signupPasswordInput.value;
    
    if (password === '') {
        showError(signupPasswordError, 'Password is required');
        signupPasswordInput.classList.add('invalid');
        signupPasswordInput.classList.remove('valid');
        return false;
    }
    
    if (password.length < minPasswordLength) {
        showError(signupPasswordError, `Password must be at least ${minPasswordLength} characters`);
        signupPasswordInput.classList.add('invalid');
        signupPasswordInput.classList.remove('valid');
        return false;
    }
    
    hideError(signupPasswordError);
    signupPasswordInput.classList.remove('invalid');
    signupPasswordInput.classList.add('valid');
    
    // Re-validate confirm password if it has a value
    if (confirmPasswordInput.value) {
        validateConfirmPassword();
    }
    
    return true;
}

// Confirm password validation
function validateConfirmPassword() {
    const password = signupPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword === '') {
        showError(confirmPasswordError, 'Please confirm your password');
        confirmPasswordInput.classList.add('invalid');
        confirmPasswordInput.classList.remove('valid');
        return false;
    }
    
    if (password !== confirmPassword) {
        showError(confirmPasswordError, 'Passwords do not match');
        confirmPasswordInput.classList.add('invalid');
        confirmPasswordInput.classList.remove('valid');
        return false;
    }
    
    hideError(confirmPasswordError);
    confirmPasswordInput.classList.remove('invalid');
    confirmPasswordInput.classList.add('valid');
    return true;
}

// Toggle password visibility
function togglePasswordVisibility(inputElement, buttonElement) {
    const type = inputElement.getAttribute('type') === 'password' ? 'text' : 'password';
    inputElement.setAttribute('type', type);
    
    // Update button emoji
    buttonElement.textContent = type === 'password' ? '👁️' : '🙈';
}

// Show error message
function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Hide error message
function hideError(errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Show form message
function showFormMessage(message, type = 'success') {
    signupFormMessage.textContent = message;
    signupFormMessage.className = `form-message ${type} show`;
    
    if (type === 'success') {
        setTimeout(() => {
            signupFormMessage.classList.remove('show');
        }, 3000);
    }
}

// Handle signup form submission
function handleSignupSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const isFullNameValid = validateFullName();
    const isEmailValid = validateSignupEmail();
    const isPasswordValid = validateSignupPassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    if (!isFullNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
        showFormMessage('Please fix the errors above', 'error');
        return;
    }
    
    // Show loading state
    signupSubmitBtn.disabled = true;
    signupSubmitBtn.textContent = 'Creating Account...';
    
    // Simulate API call delay
    setTimeout(() => {
        const fullName = fullNameInput.value.trim();
        const email = signupEmailInput.value.trim().toLowerCase();
        const password = signupPasswordInput.value;
        
        // Get existing users
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
        
        // Check if user already exists (double check)
        if (registeredUsers[email]) {
            showFormMessage('This email is already registered', 'error');
            signupSubmitBtn.disabled = false;
            signupSubmitBtn.innerHTML = '<span class="btn-text">Create Account</span>';
            return;
        }
        
        // Register new user
        registeredUsers[email] = {
            fullName: fullName,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        
        // Auto-login the user
        const userData = {
            email: email,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Show success message
        showFormMessage('Account created successfully! Redirecting to courses...', 'success');
        
        // Redirect to courses page after a short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    }, 1000);
}

