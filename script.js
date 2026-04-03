document.addEventListener('DOMContentLoaded', () => {
    // ---- Constants ----
    const API_URL = 'http://localhost:3000/api';

    // ---- Elements ----
    
    // Pages
    const loginSection = document.getElementById('login-section');
    const dashboardSection = document.getElementById('dashboard-section');
    
    // Forms
    const loginForm = document.getElementById('login-form');
    const addMealForm = document.getElementById('add-meal-form');
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const dashboardViews = document.querySelectorAll('.dashboard-view');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const logoutBtn = document.getElementById('logout-btn');
    
    // Displays
    const welcomeMessage = document.getElementById('welcome-message');
    const profileEmailDisplay = document.getElementById('profile-email-display');
    const totalCaloriesDisplay = document.getElementById('total-calories-display');
    const totalMealsDisplay = document.getElementById('total-meals-display');
    
    // Tables
    const mealHistoryTable = document.querySelector('#meal-history-table tbody');
    const recentMealsTable = document.querySelector('#recent-meals-table tbody');
    const noHistoryMsg = document.getElementById('no-history');
    const noRecentMsg = document.getElementById('no-recent-meals');
    
    // State
    let meals = [];

    // Check for existing token on load
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');
    
    if (token && userEmail) {
        // User is logged in
        welcomeMessage.innerHTML = `Hello, <strong>${userEmail.split('@')[0]}</strong>! 👋`;
        profileEmailDisplay.textContent = userEmail;
        loginSection.classList.remove('active');
        dashboardSection.classList.add('active');
        fetchMeals();
    }

    // ---- Event Listeners ----

    // Login Form Submit
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Loading...';
        submitBtn.disabled = true;
        
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();
            
            if (!res.ok) {
                showToast(data.message || 'Login failed', 'error');
                throw new Error(data.message || 'Login failed');
            }

            // Save auth info
            localStorage.setItem('token', data.token);
            localStorage.setItem('userEmail', data.user.email);
            
            // Set user info
            welcomeMessage.innerHTML = `Hello, <strong>${data.user.email.split('@')[0]}</strong>! 👋`;
            profileEmailDisplay.textContent = data.user.email;
            
            // Switch pages
            loginSection.classList.remove('active');
            dashboardSection.classList.add('active');
            
            // Fetch and render data
            await fetchMeals();
            
            showToast(data.message || 'Login successful!', 'success');
            loginForm.reset();
        } catch (err) {
            console.error('Login error:', err);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    // Logout
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        localStorage.removeItem('token');
        localStorage.removeItem('userEmail');
        meals = [];
        
        dashboardSection.classList.remove('active');
        loginSection.classList.add('active');
        
        // Return to home view internally
        switchView('view-home');
        
        // Close nav menu on mobile
        if(navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }
    });

    // Mobile Nav Toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    // Navigation Logic
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            switchView(targetId);
            
            // Refresh meals when navigating to views that display them
            if (targetId === 'view-home' || targetId === 'view-history') {
                fetchMeals();
            }
            
            // Close mobile menu if open
            if(navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
            }
        });
    });

    // Add Meal Form Submit
    addMealForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const mealType = document.getElementById('meal-type').value;
        const foodName = document.getElementById('food-name').value;
        const quantity = document.getElementById('quantity').value;
        const calories = parseInt(document.getElementById('calories').value);
        const submitBtn = addMealForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.textContent = 'Adding...';
        submitBtn.disabled = true;

        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const res = await fetch(`${API_URL}/meals`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ mealType, foodName, quantity, calories })
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to add meal');
            }

            // Refresh meal data from the server
            await fetchMeals();
            
            // Reset form
            addMealForm.reset();
            
            // Switch to history view to show the added meal
            switchView('view-history');
            
            // Optional quick animation trigger
            const tableContainer = document.querySelector('.table-responsive');
            if (tableContainer) {
                tableContainer.style.opacity = '0';
                setTimeout(() => {
                    tableContainer.style.transition = 'opacity 0.4s ease';
                    tableContainer.style.opacity = '1';
                }, 50);
            }
            
            showToast('Meal added successfully!', 'success');
        } catch (err) {
            console.error('Add meal error:', err);
            showToast('Error adding meal: ' + err.message, 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

    // ---- API Functions ----

    async function fetchMeals() {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const res = await fetch(`${API_URL}/meals`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) {
                if (res.status === 401) {
                    // Token expired or invalid
                    logoutBtn.click();
                    throw new Error('Session expired. Please log in again.');
                }
                throw new Error('Failed to fetch meals');
            }

            meals = await res.json();
            updateDashboard();
        } catch (err) {
            console.error('Fetch meals error:', err);
        }
    }

    // ---- Helper Functions ----

    // Custom Toast Notification System
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '8px';
        toast.style.color = '#fff';
        toast.style.fontWeight = '500';
        toast.style.zIndex = '9999';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        toast.style.transform = 'translateY(20px)';
        toast.style.opacity = '0';
        
        if (type === 'success') {
            toast.style.backgroundColor = '#10b981'; // Green
            toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
        } else {
            toast.style.backgroundColor = '#ef4444'; // Red
            toast.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${message}`;
        }
        
        document.body.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        }, 10);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Switch between dashboard views
    function switchView(viewId) {
        // Update active link
        navLinks.forEach(link => {
            if(link.getAttribute('data-target') === viewId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Update active view
        dashboardViews.forEach(view => {
            if(view.id === viewId) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });
    }

    // Helper to get badge class
    function getBadgeClass(type) {
        switch(type.toLowerCase()) {
            case 'breakfast': return 'badge-breakfast';
            case 'lunch': return 'badge-lunch';
            case 'dinner': return 'badge-dinner';
            case 'snack': return 'badge-snack';
            default: return '';
        }
    }

    // Format Date string
    function formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Update Dashboard Data
    function updateDashboard() {
        // Update stats
        const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
        
        // Count animation logic for total calories
        animateValue(totalCaloriesDisplay, parseInt(totalCaloriesDisplay.textContent) || 0, totalCalories, 500, ` <span style="font-size:1rem; color:var(--text-muted);">kcal</span>`);
        
        totalMealsDisplay.textContent = meals.length;
        
        // Render History Table
        mealHistoryTable.innerHTML = '';
        if(meals.length === 0) {
            noHistoryMsg.style.display = 'block';
        } else {
            noHistoryMsg.style.display = 'none';
            meals.forEach(meal => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${formatDate(meal.date)}</td>
                    <td><span class="badge ${getBadgeClass(meal.mealType)}">${meal.mealType}</span></td>
                    <td><strong>${meal.foodName}</strong></td>
                    <td>${meal.quantity}</td>
                    <td style="color: var(--primary-dark); font-weight: 600;">${meal.calories} kcal</td>
                `;
                mealHistoryTable.appendChild(tr);
            });
        }
        
        // Render Recent Table (max 5)
        recentMealsTable.innerHTML = '';
        const recentMeals = meals.slice(0, 5);
        if(recentMeals.length === 0) {
            noRecentMsg.style.display = 'block';
        } else {
            noRecentMsg.style.display = 'none';
            recentMeals.forEach(meal => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><span class="badge ${getBadgeClass(meal.mealType)}">${meal.mealType}</span></td>
                    <td>${meal.foodName}</td>
                    <td style="color: var(--primary-dark); font-weight: 600;">${meal.calories} kcal</td>
                `;
                recentMealsTable.appendChild(tr);
            });
        }
    }
    
    // Animate Number value function
    function animateValue(obj, start, end, duration, suffix = "") {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
