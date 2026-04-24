// SmartCharge App - Complete JavaScript Application

// Global State Management
const AppState = {
    currentUser: null,
    currentPage: 'landing',
    currentSection: 'overview',
    vehicles: [],
    chargingSessions: [],
    transactions: [],
    bookingInProgress: false,
    bookingStatus: null,
    theme: 'light'
};

// Demo Data and Configuration
const DEMO_CREDENTIALS = {
    email: 'demo@spark.in',
    password: 'demo123'
};

const DEMO_DATA = {
    demoUser: {
        email: "demo@spark.in",
        password: "demo123",
        name: "Jai",
        joinDate: "2024-01-15"
    },
    vehicles: [
        {
            id: 1,
            make: "Tesla",
            model: "Model 3",
            capacity: 75,
            registration: "MH12AB1234",
            addedDate: "2024-01-20"
        },
        {
            id: 2,
            make: "Tata",
            model: "Nexon EV",
            capacity: 30.2,
            registration: "DL08CD5678",
            addedDate: "2024-02-10"
        }
    ],
    chargingSessions: [
        {
            id: 1,
            date: "2024-01-15",
            location: "Mumbai Central",
            vehicle: "Tesla Model 3",
            energy: 45,
            duration: 35,
            cost: 540,
            status: "Completed"
        },
        {
            id: 2,
            date: "2024-01-12",
            location: "Bandra West",
            vehicle: "Tata Nexon EV",
            energy: 25,
            duration: 25,
            cost: 300,
            status: "Completed"
        }
    ],
    chartData: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        data: [25, 35, 20, 45, 30, 40, 35]
    },
    transactions: [
        {
            id: "TXN001",
            date: "2024-01-15",
            amount: 540,
            method: "UPI",
            status: "Success"
        },
        {
            id: "TXN002",
            date: "2024-01-12",
            amount: 300,
            method: "Card",
            status: "Success"
        }
    ]
};

// Theme Management System
class ThemeManager {
    constructor() {
        this.theme = 'light';
        this.themeToggle = null;
        this.themeIcon = null;
        this.init();
    }

    init() {
        console.log('Initializing theme manager...');
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = document.getElementById('theme-icon');

        if (!this.themeToggle) {
            console.error('Theme toggle button not found!');
            return;
        }

        // Load saved theme or default to light
        const savedTheme = sessionStorage.getItem('smartcharge-theme') || 'light';
        this.setTheme(savedTheme);

        this.themeToggle.addEventListener('click', () => {
            console.log('Theme toggle clicked');
            this.toggleTheme();
        });

        console.log('Theme manager initialized with theme:', this.theme);
    }

    setTheme(theme) {
        console.log('Setting theme to:', theme);
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        sessionStorage.setItem('smartcharge-theme', theme);

        if (this.themeIcon) {
            if (theme === 'dark') {
                this.themeIcon.className = 'fas fa-moon';
            } else {
                this.themeIcon.className = 'fas fa-sun';
            }
        }

        AppState.theme = theme;
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        this.showMessage(`Switched to ${newTheme} theme`, 'success');
    }

    showMessage(message, type) {
        Utils.showNotification(message, type);
    }
}

// Utility Functions
const Utils = {
    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    },

    // Format date
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Generate random ID
    generateId() {
        return 'id_' + Math.random().toString(36).substr(2, 9);
    },

    // Animate number counting
    animateNumber(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    },

    // Show notification
    showNotification(message, type = 'info') {
        console.log(`Notification: ${message} (${type})`);

        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            ${message}
        `;

        // Add notification styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '80px',
            right: '20px',
            background: type === 'success' ? '#00ff88' : type === 'error' ? '#ff5459' : '#0066ff',
            color: '#0a0f14',
            padding: '12px 20px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: '10000',
            fontWeight: '500',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            wordWrap: 'break-word'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
};

// Page Management
const PageManager = {
    showPage(pageId) {
        console.log('Showing page:', pageId);

        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            AppState.currentPage = pageId.replace('-page', '');
            console.log('Page shown successfully:', pageId);
        } else {
            console.error('Page not found:', pageId);
        }
    },

    showSection(sectionId) {
        console.log('Showing section:', sectionId);

        // Hide all dashboard sections
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            AppState.currentSection = sectionId.replace('-section', '');
        }

        // Update sidebar active state
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeMenuItem = document.querySelector(`[data-section="${sectionId.replace('-section', '')}"]`);
        if (activeMenuItem) {
            activeMenuItem.classList.add('active');
        }
    }
};

// Navigation & Smooth Scrolling
const Navigation = {
    init() {
        console.log('Initializing navigation...');
        this.setupNavigationEvents();
        this.setupSmoothScroll();
        this.setupHamburgerMenu();
        this.setupScrollHighlight();
        this.setupSidebarNavigation();
    },

    setupNavigationEvents() {
        console.log('Setting up navigation events...');

        // Main navigation buttons
        const navGetStarted = document.getElementById('nav-get-started');
        const heroStartCharging = document.getElementById('hero-start-charging');
        const heroWatchDemo = document.getElementById('hero-watch-demo');

        if (navGetStarted) {
            navGetStarted.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Get Started clicked - redirecting to signup');
                Utils.showNotification('Welcome! Create your account to get started.', 'info');
                window.location.href = 'signup.html';
            });
        }

        if (heroStartCharging) {
            heroStartCharging.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Start Charging clicked - redirecting to signup');
                Utils.showNotification('Create your account to start charging your EV.', 'info');
                window.location.href = 'signup.html';
            });
        }

        if (heroWatchDemo) {
            heroWatchDemo.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Watch Demo clicked');
                Utils.showNotification('Demo video coming soon! Try our live demo instead.', 'info');
            });
        }

        // Service learn more buttons
        document.querySelectorAll('.service-learn-more').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                Utils.showNotification('More information coming soon! Sign up to stay updated.', 'info');
            });
        });

        // Auth navigation
        const loginToSignup = document.getElementById('login-to-signup');
        const signupToLogin = document.getElementById('signup-to-login');
        const loginBackBtn = document.getElementById('login-back-btn');
        const signupBackBtn = document.getElementById('signup-back-btn');

        // Go to signup.html
        if (loginToSignup) {
            loginToSignup.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = "signup.html";
            });
        }

        // Go to login.html
        if (signupToLogin) {
            signupToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = "login.html";
            });
        }

        // Go back to index from login
        if (loginBackBtn) {
            loginBackBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = "index.html";
            });
        }

        // Go back to index from signup
        if (signupBackBtn) {
            signupBackBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = "index.html";
            });
        }

        // Dashboard navigation
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLogoutModal();
            });
        }

        console.log('Navigation events setup complete');
    },

    setupSmoothScroll() {
        document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement && AppState.currentPage === 'landing') {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    },

    setupHamburgerMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                console.log('Hamburger menu clicked');
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    },

    setupScrollHighlight() {
        const sections = document.querySelectorAll('.section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && AppState.currentPage === 'landing') {
                    const id = entry.target.id;

                    // Remove active class from all nav links
                    navLinks.forEach(link => link.classList.remove('active'));

                    // Add active class to current nav link
                    const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-100px 0px -100px 0px'
        });

        sections.forEach(section => observer.observe(section));
    },

    setupSidebarNavigation() {
        document.querySelectorAll('.menu-item[data-section]').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionName = item.getAttribute('data-section');
                PageManager.showSection(`${sectionName}-section`);
            });
        });
    },

    showLogoutModal() {
        const modal = document.getElementById('logout-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('active');
        }
    }
};


// FIXES FOR FORM LABELS AND PASSWORD TOGGLE

// Enhanced Form Label Management
const FormLabelManager = {
    init() {
        console.log('Initializing form label manager...');
        this.setupFloatingLabels();
        console.log('Form label manager initialized successfully');
    },

    setupFloatingLabels() {
        // Handle all form controls with labels
        document.querySelectorAll('.form-control').forEach(input => {
            // Move label up if input has value on page load
            this.checkLabelPosition(input);

            // Handle focus events
            input.addEventListener('focus', (e) => {
                this.moveLabelUp(e.target);
            });

            // Handle blur events
            input.addEventListener('blur', (e) => {
                this.checkLabelPosition(e.target);
            });

            // Handle input events (typing)
            input.addEventListener('input', (e) => {
                this.checkLabelPosition(e.target);
            });
        });
    },

    moveLabelUp(input) {
        const label = this.getLabel(input);
        if (label) {
            label.style.transform = 'translateY(-24px) scale(0.8)';
            label.style.color = 'var(--color-primary)';
        }
    },

    moveLabelDown(input) {
        const label = this.getLabel(input);
        if (label) {
            label.style.transform = 'translateY(0) scale(1)';
            label.style.color = 'var(--color-text-secondary)';
        }
    },

    checkLabelPosition(input) {
        if (input.value && input.value.trim() !== '') {
            this.moveLabelUp(input);
        } else {
            this.moveLabelDown(input);
        }
    },

    getLabel(input) {
        // Try to find the label associated with this input
        const label = input.nextElementSibling;
        if (label && label.classList.contains('form-label')) {
            return label;
        }

        // Try to find by for attribute
        const inputId = input.id;
        if (inputId) {
            return document.querySelector(`label[for="${inputId}"]`);
        }

        return null;
    }
};


// Authentication System
const AuthSystem = {
    init() {
        console.log('Initializing auth system...');
        this.setupAuthForms();
        this.checkAuthState();
        this.setupPasswordToggles();
    },

    setupAuthForms() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e.target);
            });
        }

        // Signup form
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup(e.target);
            });
        }

        // Password strength checker
        const signupPassword = document.getElementById('signup-password');
        if (signupPassword) {
            signupPassword.addEventListener('input', (e) => {
                AuthSystem.checkPasswordStrength(e.target.value);
            });
        }

        // Age validation
        const ageInput = document.getElementById('signup-age');
        if (ageInput) {
            ageInput.addEventListener('input', (e) => {
                this.validateAge(e.target.value);
            });
        }
    },

    validateLogin(email, password) {
        return email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password;
    },

    async handleLogin(form) {
        console.log('Handling login...');
        const email = form.querySelector('#login-email').value;
        const password = form.querySelector('#login-password').value;
        const submitBtn = form.querySelector('button[type="submit"]');

        console.log('Login attempt:', email);

        if (!email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        // Show loading state
        this.setButtonLoading(submitBtn, true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Check demo credentials
        if (this.validateLogin(email, password)) {
            console.log('Login successful!');

            // Set user session
            sessionStorage.setItem('smartcharge_user', JSON.stringify(DEMO_DATA.demoUser));
            AppState.currentUser = DEMO_DATA.demoUser;

            // Initialize demo data
            this.initializeDemoData();

            // Show success and redirect
            this.showMessage('Login successful! Welcome to SmartCharge Dashboard.', 'success');
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1500);
        } else {
            console.log('Login failed - invalid credentials');
            this.showMessage('Invalid credentials. Use: demo@spark.in / demo123', 'error');
        }

        this.setButtonLoading(submitBtn, false);
    },

    async handleSignup(form) {
        const name = form.querySelector('#signup-name').value;
        const email = form.querySelector('#signup-email').value;
        const age = parseInt(form.querySelector('#signup-age').value);
        const password = form.querySelector('#signup-password').value;
        const termsAccepted = form.querySelector('#terms-agree').checked;
        const submitBtn = form.querySelector('button[type="submit"]');

        // Validation
        if (!name || !email || !age || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        if (age < 18) {
            this.showMessage('You must be 18 or older to register.', 'error');
            return;
        }

        if (!termsAccepted) {
            this.showMessage('Please accept the terms and conditions.', 'error');
            return;
        }

        if (password.length < 8) {
            this.showMessage('Password must be at least 8 characters long.', 'error');
            return;
        }

        // Show loading state
        this.setButtonLoading(submitBtn, true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Create new user
        const newUser = {
            name,
            email,
            joinDate: new Date().toISOString().split('T')[0]
        };

        sessionStorage.setItem('smartcharge_user', JSON.stringify(newUser));
        AppState.currentUser = newUser;

        this.showMessage('Account created successfully! Welcome to SPARK.', 'success');
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);

        this.setButtonLoading(submitBtn, false);
    },

    checkPasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-fill');
        const strengthText = document.querySelector('.strength-text span');

        if (!strengthBar || !strengthText) return;

        let strength = 0;
        let label = 'Weak';
        let color = '#ff5459';

        if (password.length >= 8) strength += 25;
        if (password.match(/[a-z]+/)) strength += 25;
        if (password.match(/[A-Z]+/)) strength += 25;
        if (password.match(/[0-9]+/)) strength += 25;

        if (strength >= 75) {
            label = 'Strong';
            color = '#00ff88';
        } else if (strength >= 50) {
            label = 'Medium';
            color = '#ffa500';
        }

        strengthBar.style.width = `${strength}%`;
        strengthBar.style.background = color;
        strengthText.textContent = label;
        strengthText.style.color = color;
    },

    validateAge(age) {
        const ageInput = document.getElementById('signup-age');
        const warning = document.querySelector('.age-warning');

        if (parseInt(age) < 18) {
            ageInput.style.borderColor = '#ff5459';
            if (warning) warning.style.display = 'block';
        } else {
            ageInput.style.borderColor = '#00ff88';
            if (warning) warning.style.display = 'none';
        }
    },

    // FINAL PASSWORD TOGGLE FIX - MATCHES YOUR EXACT HTML
setupPasswordToggles() {
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.getAttribute('data-target');
            const passwordField = document.getElementById(targetId);
            const icon = toggle.querySelector('i'); // This matches your actual HTML

            if (!passwordField || !icon) return;

            if (passwordField.type === 'password') {
                passwordField.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordField.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}
,

    setButtonLoading(button, loading) {
        const textSpan = button.querySelector('.btn-text');
        const loadingSpan = button.querySelector('.btn-loading');

        if (loading) {
            button.classList.add('loading');
            if (textSpan) textSpan.style.opacity = '0';
            if (loadingSpan) loadingSpan.style.opacity = '1';
            button.disabled = true;
        } else {
            button.classList.remove('loading');
            if (textSpan) textSpan.style.opacity = '1';
            if (loadingSpan) loadingSpan.style.opacity = '0';
            button.disabled = false;
        }
    },

    checkAuthState() {
        const user = sessionStorage.getItem('smartcharge_user');
        const isOnDashboard = window.location.pathname.includes('dashboard.html');

        if (user && !isOnDashboard) {
            // User is logged in but not on dashboard - redirect to dashboard
            window.location.href = 'dashboard.html';
        } else if (!user && isOnDashboard) {
            // User is not logged in but on dashboard - redirect to login
            window.location.href = 'login.html';
        }
    },

    initializeDemoData() {
        // Initialize sessionStorage with demo data if not exists
        if (!sessionStorage.getItem('smartcharge_vehicles')) {
            sessionStorage.setItem('smartcharge_vehicles', JSON.stringify(DEMO_DATA.vehicles));
        }
        if (!sessionStorage.getItem('smartcharge_sessions')) {
            sessionStorage.setItem('smartcharge_sessions', JSON.stringify(DEMO_DATA.chargingSessions));
        }
        if (!sessionStorage.getItem('smartcharge_transactions')) {
            sessionStorage.setItem('smartcharge_transactions', JSON.stringify(DEMO_DATA.transactions));
        }
    },

    showMessage(message, type) {
        Utils.showNotification(message, type);
    },

    logout() {
        sessionStorage.removeItem('smartcharge_user');
        sessionStorage.removeItem('smartcharge_vehicles');
        sessionStorage.removeItem('smartcharge_sessions');
        sessionStorage.removeItem('smartcharge_transactions');
        AppState.currentUser = null;
        PageManager.showPage('landing-page');
        Utils.showNotification('Logged out successfully. Thank you for using SPARK!', 'success');
    }
};

// Dashboard System (continued in next part due to length)
const Dashboard = {
    chart: null,

    init() {
        console.log('Initializing dashboard...');

        if (!AppState.currentUser) {
            console.error('No user found, cannot initialize dashboard');
            return;
        }

        this.loadUserData();
        this.setupDashboard();
        this.loadVehicles();
        this.loadChargingHistory();
        this.loadTransactions();
        this.setupForms();
        this.setupBookingSystem();
        this.initializeChart();
        this.loadRecentActivity();
        this.setupModals();

        console.log('Dashboard initialized successfully');
    },

    loadUserData() {
        const userName = document.getElementById('user-name');
        const welcomeName = document.getElementById('welcome-name');

        if (userName) userName.textContent = AppState.currentUser.name;
        if (welcomeName) welcomeName.textContent = AppState.currentUser.name.split(' ')[0];
    },

    setupDashboard() {
        // Load data from sessionStorage
        AppState.vehicles = JSON.parse(sessionStorage.getItem('smartcharge_vehicles') || '[]');
        AppState.chargingSessions = JSON.parse(sessionStorage.getItem('smartcharge_sessions') || '[]');
        AppState.transactions = JSON.parse(sessionStorage.getItem('smartcharge_transactions') || '[]');
    },

    setupModals() {
        // Add vehicle modal
        const addVehicleBtn = document.getElementById('add-vehicle-btn');
        const closeVehicleModal = document.getElementById('close-vehicle-modal');
        const cancelVehicleModal = document.getElementById('cancel-vehicle-modal');
        const addVehicleModal = document.getElementById('add-vehicle-modal');

        if (addVehicleBtn) {
            addVehicleBtn.addEventListener('click', () => {
                console.log('Add vehicle button clicked');
                addVehicleModal.classList.remove('hidden');
                addVehicleModal.classList.add('active');
            });
        }

        if (closeVehicleModal) {
            closeVehicleModal.addEventListener('click', () => {
                this.closeAddVehicleModal();
            });
        }

        if (cancelVehicleModal) {
            cancelVehicleModal.addEventListener('click', () => {
                this.closeAddVehicleModal();
            });
        }

        // Logout modal
        const cancelLogout = document.getElementById('cancel-logout');
        const confirmLogout = document.getElementById('confirm-logout');

        if (cancelLogout) {
            cancelLogout.addEventListener('click', () => {
                this.closeLogoutModal();
            });
        }

        if (confirmLogout) {
            confirmLogout.addEventListener('click', () => {
                this.closeLogoutModal();
                AuthSystem.logout();
            });
        }
    },

    closeAddVehicleModal() {
        const modal = document.getElementById('add-vehicle-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('active');
            const form = document.getElementById('add-vehicle-form');
            if (form) form.reset();
        }
    },

    closeLogoutModal() {
        const modal = document.getElementById('logout-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('active');
        }
    },

    loadVehicles() {
        const vehiclesGrid = document.getElementById('vehicles-grid');
        const bookingVehicleSelect = document.getElementById('booking-vehicle');

        if (!vehiclesGrid) return;

        vehiclesGrid.innerHTML = '';
        if (bookingVehicleSelect) {
            bookingVehicleSelect.innerHTML = '<option value="">Choose your vehicle</option>';
        }

        if (AppState.vehicles.length === 0) {
            vehiclesGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-car" style="font-size: 3rem; color: var(--color-text-secondary); margin-bottom: 1rem;"></i>
                    <p>Add your first EV to get started with SPARK</p>
                </div>
            `;
            return;
        }

        AppState.vehicles.forEach(vehicle => {
            // Create vehicle card
            const vehicleCard = document.createElement('div');
            vehicleCard.className = 'vehicle-card glass-card';
            vehicleCard.innerHTML = `
                <div class="vehicle-header">
                    <div class="vehicle-info">
                        <h4>${vehicle.make} ${vehicle.model}</h4>
                        <p class="vehicle-registration">${vehicle.registration}</p>
                    </div>
                    <div class="vehicle-actions">
                        <button class="btn btn--outline btn--sm" onclick="Dashboard.editVehicle(${vehicle.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn--outline btn--sm" onclick="Dashboard.deleteVehicle(${vehicle.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="vehicle-specs">
                    <div class="spec-item">
                        <div class="spec-value">${vehicle.capacity}</div>
                        <div class="spec-label">kWh</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-value">${Utils.formatDate(vehicle.addedDate)}</div>
                        <div class="spec-label">Added</div>
                    </div>
                </div>
            `;
            vehiclesGrid.appendChild(vehicleCard);

            // Add to booking select
            if (bookingVehicleSelect) {
                const option = document.createElement('option');
                option.value = vehicle.id;
                option.textContent = `${vehicle.make} ${vehicle.model} (${vehicle.registration})`;
                bookingVehicleSelect.appendChild(option);
            }
        });
    },

    loadChargingHistory() {
        const tableBody = document.getElementById('history-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        AppState.chargingSessions.forEach(session => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${Utils.formatDate(session.date)}</td>
                <td>${session.location}</td>
                <td>${session.vehicle}</td>
                <td>${session.energy} kWh</td>
                <td>${session.duration} min</td>
                <td>${Utils.formatCurrency(session.cost)}</td>
                <td><span class="status-badge status-${session.status.toLowerCase()}">${session.status}</span></td>
            `;
            tableBody.appendChild(row);
        });
    },

    loadTransactions() {
        const tableBody = document.getElementById('transactions-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        AppState.transactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.id}</td>
                <td>${Utils.formatDate(transaction.date)}</td>
                <td>${Utils.formatCurrency(transaction.amount)}</td>
                <td>${transaction.method}</td>
                <td><span class="status-badge status-${transaction.status.toLowerCase()}">${transaction.status}</span></td>
                <td>
                    <button class="btn btn--outline btn--sm">
                        <i class="fas fa-download"></i>
                        Receipt
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    },

    setupForms() {
        // Add vehicle form
        const addVehicleForm = document.getElementById('add-vehicle-form');
        if (addVehicleForm) {
            addVehicleForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addVehicle(e.target);
            });
        }

        // Profile form
        const profileForm = document.getElementById('profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProfile(e.target);
            });
        }

        // Support form
        const supportForm = document.getElementById('support-form');
        if (supportForm) {
            supportForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitSupportTicket(e.target);
            });
        }
    },

    setupBookingSystem() {
        const batterySlider = document.getElementById('battery-level');
        const batteryDisplay = document.getElementById('battery-display');
        const chargingForm = document.getElementById('charging-form');
        const vehicleSelect = document.getElementById('booking-vehicle');

        if (batterySlider && batteryDisplay) {
            batterySlider.addEventListener('input', (e) => {
                batteryDisplay.textContent = e.target.value + '%';
                this.updateCostEstimate();
            });
        }

        if (chargingForm) {
            chargingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.bookCharging(e.target);
            });
        }

        if (vehicleSelect) {
            vehicleSelect.addEventListener('change', () => {
                this.updateCostEstimate();
            });
        }
    },

    updateCostEstimate() {
        const vehicleSelect = document.getElementById('booking-vehicle');
        const batterySlider = document.getElementById('battery-level');
        const energyRequired = document.getElementById('energy-required');
        const chargingFee = document.getElementById('charging-fee');
        const serviceFee = document.getElementById('service-fee');
        const totalCost = document.getElementById('total-cost');

        if (!vehicleSelect || !batterySlider) return;

        const selectedVehicleId = parseInt(vehicleSelect.value);
        const currentBattery = parseInt(batterySlider.value);

        if (!selectedVehicleId) return;

        const vehicle = AppState.vehicles.find(v => v.id === selectedVehicleId);
        if (!vehicle) return;

        // Calculate energy required (assuming charging to 80%)
        const targetBattery = 80;
        const energyNeeded = Math.max(0, (targetBattery - currentBattery) / 100 * vehicle.capacity);
        const chargingCost = energyNeeded * 12; // ₹12 per kWh
        const serviceCharge = 50;
        const total = chargingCost + serviceCharge;

        if (energyRequired) energyRequired.textContent = `${energyNeeded.toFixed(1)} kWh`;
        if (chargingFee) chargingFee.textContent = Utils.formatCurrency(chargingCost);
        if (serviceFee) serviceFee.textContent = Utils.formatCurrency(serviceCharge);
        if (totalCost) totalCost.textContent = Utils.formatCurrency(total);
    },

    initializeChart() {
        const chartCanvas = document.getElementById('energy-chart');
        if (!chartCanvas) return;

        const ctx = chartCanvas.getContext('2d');

        if (typeof Chart === 'undefined') {
            console.error('Chart.js not loaded');
            return;
        }

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: DEMO_DATA.chartData.labels,
                datasets: [{
                    label: 'Energy Consumption (kWh)',
                    data: DEMO_DATA.chartData.data,
                    borderColor: '#00ff88',
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#777'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#777'
                        }
                    }
                }
            }
        });
    },

    loadRecentActivity() {
        const activityList = document.getElementById('recent-activity-list');
        if (!activityList) return;

        const activities = [
            { icon: 'fas fa-charging-station', text: 'Completed charging session at Mumbai Central', time: '2 hours ago' },
            { icon: 'fas fa-car', text: 'Added new vehicle: Tesla Model 3', time: '1 day ago' },
            { icon: 'fas fa-credit-card', text: 'Payment of ₹540 processed successfully', time: '2 days ago' },
            { icon: 'fas fa-mobile-alt', text: 'Booked mobile charging service', time: '3 days ago' }
        ];

        activityList.innerHTML = '';

        activities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.innerHTML = `
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            `;
            activityList.appendChild(activityItem);
        });
    },

    addVehicle(form) {
        const make = form.querySelector('#vehicle-make').value;
        const model = form.querySelector('#vehicle-model').value;
        const capacity = parseFloat(form.querySelector('#vehicle-capacity').value);
        const registration = form.querySelector('#vehicle-registration').value;

        if (!make || !model || !capacity || !registration) {
            Utils.showNotification('Please fill in all vehicle details', 'error');
            return;
        }

        // Check if registration already exists
        const existingVehicle = AppState.vehicles.find(v => v.registration === registration);
        if (existingVehicle) {
            Utils.showNotification('Vehicle with this registration already exists', 'error');
            return;
        }

        const newVehicle = {
            id: Date.now(),
            make,
            model,
            capacity,
            registration,
            addedDate: new Date().toISOString().split('T')[0]
        };

        AppState.vehicles.push(newVehicle);
        sessionStorage.setItem('smartcharge_vehicles', JSON.stringify(AppState.vehicles));

        this.loadVehicles();
        this.closeAddVehicleModal();

        Utils.showNotification('Vehicle added successfully!', 'success');
    },

    editVehicle(vehicleId) {
        Utils.showNotification('Edit vehicle feature coming soon!', 'info');
    },

    deleteVehicle(vehicleId) {
        if (confirm('Are you sure you want to delete this vehicle?')) {
            AppState.vehicles = AppState.vehicles.filter(v => v.id !== vehicleId);
            sessionStorage.setItem('smartcharge_vehicles', JSON.stringify(AppState.vehicles));
            this.loadVehicles();
            Utils.showNotification('Vehicle deleted successfully', 'success');
        }
    },

    bookCharging(form) {
        const vehicleId = form.querySelector('#booking-vehicle').value;
        const location = form.querySelector('#booking-location').value;
        const batteryLevel = form.querySelector('#battery-level').value;

        if (!vehicleId || !location) {
            Utils.showNotification('Please fill in all booking details', 'error');
            return;
        }

        // Hide booking form and show status
        const bookingForm = form.parentElement;
        const bookingStatus = document.getElementById('booking-status');

        if (bookingForm && bookingStatus) {
            bookingForm.style.display = 'none';
            bookingStatus.style.display = 'block';
        }

        Utils.showNotification('Booking confirmed! Our technician will arrive shortly.', 'success');

        // Simulate booking progress
        this.simulateBookingProgress();
    },

    simulateBookingProgress() {
        const steps = document.querySelectorAll('.progress-step');
        const statusTitle = document.getElementById('status-title');
        const statusMessage = document.getElementById('status-message');
        const etaTime = document.getElementById('eta-time');

        let currentStep = 0;
        const progressMessages = [
            { title: 'Booking Confirmed!', message: 'Your mobile charging service has been confirmed.', eta: '15 minutes' },
            { title: 'Technician En Route', message: 'Our certified technician is on the way to your location.', eta: '8 minutes' },
            { title: 'Charging Started', message: 'Your vehicle is now being charged. Please stay nearby.', eta: '25 minutes' },
            { title: 'Charging Complete!', message: 'Your vehicle has been successfully charged. Thank you for using SPARK!', eta: 'Complete' }
        ];

        const interval = setInterval(() => {
            if (currentStep < steps.length) {
                steps[currentStep].classList.add('active');

                if (statusTitle) statusTitle.textContent = progressMessages[currentStep].title;
                if (statusMessage) statusMessage.textContent = progressMessages[currentStep].message;
                if (etaTime) etaTime.textContent = progressMessages[currentStep].eta;

                currentStep++;
            } else {
                clearInterval(interval);
            }
        }, 3000);
    },

    updateProfile(form) {
        Utils.showNotification('Profile updated successfully!', 'success');
    },

    submitSupportTicket(form) {
        Utils.showNotification('Support ticket submitted! We will get back to you soon.', 'success');
        form.reset();
    }
};

// Initialize Google Auth
const googleAuthBtn = document.getElementById('google-auth-btn');
if (googleAuthBtn) {
    googleAuthBtn.addEventListener('click', () => {
        Utils.showNotification("Google sign-in coming soon!", 'info');
    });
}

// Scroll Reveal Animations
const ScrollReveal = {
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('[data-reveal]').forEach(el => {
            observer.observe(el);
        });
    }
};

// Particles Background
const ParticlesBackground = {
    init() {
        console.log('Initializing particle background...');
        this.createParticles();
    },

    createParticles() {
        const particlesContainer = document.getElementById('particles-bg');
        if (!particlesContainer) {
            console.error('Particles container not found');
            return;
        }

        // Clear existing particles
        particlesContainer.innerHTML = '';

        // Create animated background particles
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 4 + 2;
            const duration = Math.random() * 20 + 15;
            const delay = Math.random() * 5;
            const color = Math.random() > 0.5 ? '#00ff88' : '#0066ff';

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.8 + 0.3};
                animation: particleFloat ${duration}s linear infinite;
                animation-delay: ${delay}s;
                box-shadow: 0 0 ${size * 3}px ${color};
                pointer-events: none;
            `;

            particlesContainer.appendChild(particle);
        }

        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(0px) translateX(0px) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) translateX(50px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;

        if (!document.querySelector('style[data-particles]')) {
            style.setAttribute('data-particles', 'true');
            document.head.appendChild(style);
        }

        console.log('Particles created:', particlesContainer.children.length);
    }
};

// Counter Animations
const CounterAnimations = {
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseFloat(entry.target.getAttribute('data-target'));
                    Utils.animateNumber(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        });

        document.querySelectorAll('[data-target]').forEach(el => {
            observer.observe(el);
        });
    }
};

// Main App Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize form label manager for floating labels
    FormLabelManager.init();

    console.log('SPARK App starting...');

    // Initialize theme manager
    const themeManager = new ThemeManager();

    // Initialize core systems
    Navigation.init();
    AuthSystem.init();

    // Initialize visual effects
    ParticlesBackground.init();
    ScrollReveal.init();
    CounterAnimations.init();

    // Initialize dashboard if on dashboard page
    const user = sessionStorage.getItem('smartcharge_user');
    if (user && window.location.pathname.includes('dashboard.html')) {
        AppState.currentUser = JSON.parse(user);
        Dashboard.init();
    }

    // Global event handlers
    document.addEventListener('click', (e) => {
        // Close modals when clicking outside
        if (e.target.classList.contains('modal-overlay')) {
            e.target.parentElement.classList.add('hidden');
        }
    });

    // Handle escape key for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.add('hidden');
                modal.classList.remove('active');
            });
        }
    });

    // History filter
    const historyFilter = document.getElementById('history-filter');
    if (historyFilter) {
        historyFilter.addEventListener('change', (e) => {
            // Filter implementation would go here
            Utils.showNotification(`Filtering by: ${e.target.options[e.target.selectedIndex].text}`, 'info');
        });
    }

    // FAQ toggles
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = answer.style.display === 'block';

            document.querySelectorAll('.faq-answer').forEach(a => {
                a.style.display = 'none';
            });

            answer.style.display = isOpen ? 'none' : 'block';
        });
    });

    console.log('SPARK App initialized successfully!');
    Utils.showNotification('Welcome to SPARK! Your EV charging companion.', 'success');
});