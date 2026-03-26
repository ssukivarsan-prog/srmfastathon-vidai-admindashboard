/**
 * Main Application Logic for Vidai SPA
 */

const App = {
    state: {
        isAuthenticated: false,
        theme: 'light',
        currentRoute: 'dashboard',
        user: {
            name: 'Admin',
            role: 'Super Admin',
            phone: '+91 98765 43210',
            email: 'admin@agaram.vidai.org'
        }
    },

    routes: [
        { id: 'dashboard', icon: 'ph-squares-four', i18nKey: 'nav_dashboard' },
        { id: 'fellows', icon: 'ph-users', i18nKey: 'nav_fellows' },
        { id: 'schools', icon: 'ph-buildings', i18nKey: 'nav_schools' },
        { id: 'students', icon: 'ph-student', i18nKey: 'nav_students' },
        { id: 'attendance', icon: 'ph-calendar-check', i18nKey: 'nav_attendance' },
        { id: 'skills', icon: 'ph-chart-polar', i18nKey: 'nav_skills' },
        { id: 'dropout', icon: 'ph-warning-octagon', i18nKey: 'nav_dropout' },
        { id: 'future-path', icon: 'ph-student', i18nKey: 'nav_future_path' }, // Using student icon as placeholder for future path
        { id: 'teacher-brief', icon: 'ph-chalkboard-teacher', i18nKey: 'nav_teacher_brief' },
        { id: 'donor-report', icon: 'ph-file-pdf', i18nKey: 'nav_repo' },
        { id: 'analytics', icon: 'ph-chart-bar', i18nKey: 'nav_analytics' },
        { id: 'settings', icon: 'ph-gear', i18nKey: 'nav_settings' }
    ],

    init() {
        console.log("Initializing Vidai App...");
        I18n.init();
        this.initTheme();
        this.injectToastCSS();
        this.bindEvents();
        this.renderSidebar();
        
        // Load user from storage
        const savedUser = localStorage.getItem('vidai_user');
        if (savedUser) {
            this.state.user = JSON.parse(savedUser);
        }
        this.updateProfileUI();

        // Fake authentication check
        const loggedIn = sessionStorage.getItem('vidai_auth') === 'true';
        if (loggedIn) {
            this.login(true);
        } else {
            I18n.translateDOM();
        }
    },

    updateProfileUI() {
        const userNameEls = document.querySelectorAll('.user-name');
        userNameEls.forEach(el => el.textContent = this.state.user.name);
        
        // Update avatars
        const avatarImgs = document.querySelectorAll('.avatar img');
        avatarImgs.forEach(img => {
            if (this.state.user.avatar) {
                img.src = this.state.user.avatar;
                img.style.objectFit = 'cover';
            } else {
                img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.state.user.name)}&background=4f46e5&color=fff`;
            }
        });
    },

    injectToastCSS() {
        if(document.getElementById('toast-css')) return;
        const style = document.createElement('style');
        style.id = 'toast-css';
        style.textContent = `
            .vidai-toast {
                position: fixed; bottom: 20px; right: 20px;
                background: var(--status-success); color: white;
                padding: 1rem 1.5rem; border-radius: var(--border-radius-md);
                display:flex; align-items:center; gap:0.5rem;
                box-shadow: var(--shadow-lg); font-weight:500; z-index: 9999;
                transform: translateY(100px); opacity: 0; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .vidai-toast.show { transform: translateY(0); opacity: 1; }
            .vidai-toast.toast-error { background: var(--status-critical); }
        `;
        document.head.appendChild(style);
    },

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `vidai-toast toast-${type}`;
        toast.innerHTML = `<i class="ph ph-check-circle"></i> ${message}`;
        document.body.appendChild(toast);
        
        // Trigger reflow & animate
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    bindEvents() {
        // Theme Toggle
        document.querySelector('.toggle-theme').addEventListener('click', () => {
            this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', this.state.theme);
            localStorage.setItem('vidai_theme', this.state.theme);
            const icon = document.querySelector('.toggle-theme i');
            icon.className = this.state.theme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
        });

        // Sidebar Toggle
        document.getElementById('sidebar-toggle').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('collapsed');
        });

        // Auth Forms
        const logForm = document.getElementById('login-form');
        if(logForm) {
            logForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.login(false);
            });
        }

        document.getElementById('logout-btn').addEventListener('click', () => {
            this.logout();
        });

        // Listen for internal language change request to re-render sidebar strings if needed
        window.addEventListener('languageChanged', () => {
            // Already handled by I18n.translateDOM() for data-i18n attributes
            // Only need this if we inject raw strings in JS dynamically that don't have data-i18n
        });

        // Global Button Interceptor for Unhandled Actions
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if(btn && !btn.id && !btn.classList.contains('toggle-theme') && !btn.classList.contains('toggle-lang') && !btn.classList.contains('back-btn') && btn.type !== 'submit') {
                // If it's a generic unhandled button without specific ID/classes, show a generic toast
                this.showToast(I18n.currentLang === 'ta' ? "செயல் வெற்றிகரமாக பதிவு செய்யப்பட்டது" : "Action executed successfully", "success");
            }
        });

        // Notification Toggle
        const notifBtn = document.getElementById('notif-btn');
        const notifDropdown = document.getElementById('notification-dropdown');
        if (notifBtn && notifDropdown) {
            notifBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifDropdown.classList.toggle('active');
            });
            document.addEventListener('click', (e) => {
                if (!notifDropdown.contains(e.target) && e.target !== notifBtn) {
                    notifDropdown.classList.remove('active');
                }
            });
        }

        // AI Chat bindings
        const aiFab = document.getElementById('ai-fab');
        const aiChatModal = document.getElementById('ai-chat-modal');
        const closeAiChat = document.getElementById('close-ai-chat');
        const aiChatSend = document.getElementById('ai-chat-send');
        const aiChatInput = document.getElementById('ai-chat-input-field');
        const aiChatMessages = document.getElementById('ai-chat-messages');

        if(aiFab && aiChatModal) {
            aiFab.addEventListener('click', () => {
                const isActive = aiChatModal.style.opacity === '1';
                if (!isActive) {
                    aiChatModal.classList.remove('hidden');
                    // slight delay to trigger transition
                    setTimeout(() => {
                        aiChatModal.style.opacity = '1';
                        aiChatModal.style.transform = 'translateY(0)';
                        aiChatModal.style.pointerEvents = 'auto';
                        aiChatInput.focus();
                    }, 10);
                    aiFab.style.transform = 'scale(0.9)';
                } else {
                    this.closeAiChatModal();
                }
            });

            closeAiChat.addEventListener('click', () => this.closeAiChatModal());

            // Handle sending messages
            const sendMessage = async () => {
                const text = aiChatInput.value.trim();
                if (!text) return;
                
                // Add user message to DOM
                this.appendChatMessage(text, 'user');
                aiChatInput.value = '';
                
                // Add loading indicator
                const loadingId = 'loading-' + Date.now();
                this.appendChatMessage('<div class="typing-indicator"><span></span><span></span><span></span></div>', 'ai', loadingId);
                
                // Call AI Service
                if (window.AIService) {
                    const response = await window.AIService.chat(text, this.state.currentRoute);
                    document.getElementById(loadingId).remove();
                    this.appendChatMessage(response, 'ai');
                } else {
                    document.getElementById(loadingId).remove();
                    this.appendChatMessage("AI Service disconnected.", 'ai');
                }
            };

            aiChatSend.addEventListener('click', sendMessage);
            aiChatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendMessage();
            });
        }
    },

    closeAiChatModal() {
        const aiChatModal = document.getElementById('ai-chat-modal');
        const aiFab = document.getElementById('ai-fab');
        if(!aiChatModal) return;
        aiChatModal.style.opacity = '0';
        aiChatModal.style.transform = 'translateY(20px)';
        aiChatModal.style.pointerEvents = 'none';
        aiFab.style.transform = 'scale(1)';
        setTimeout(() => aiChatModal.classList.add('hidden'), 300);
    },

    appendChatMessage(htmlContent, type, id = null) {
        const aiChatMessages = document.getElementById('ai-chat-messages');
        const msgDiv = document.createElement('div');
        if (id) msgDiv.id = id;
        
        const isUser = type === 'user';
        msgDiv.style.padding = '0.75rem';
        msgDiv.style.fontSize = '0.875rem';
        msgDiv.style.maxWidth = '85%';
        msgDiv.style.lineHeight = '1.4';
        
        if (isUser) {
            msgDiv.style.alignSelf = 'flex-end';
            msgDiv.style.background = 'var(--primary-color)';
            msgDiv.style.color = 'white';
            msgDiv.style.borderRadius = '0.5rem 0.5rem 0 0.5rem';
            msgDiv.textContent = htmlContent;
        } else {
            msgDiv.style.alignSelf = 'flex-start';
            msgDiv.style.background = 'var(--bg-surface)';
            msgDiv.style.border = '1px solid var(--border-color)';
            msgDiv.style.color = 'var(--text-primary)';
            msgDiv.style.borderRadius = '0.5rem 0.5rem 0.5rem 0';
            msgDiv.innerHTML = htmlContent; // AI responses might have minimal HTML
        }
        
        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    },

    initTheme() {
        const savedTheme = localStorage.getItem('vidai_theme') || 'light';
        this.state.theme = savedTheme;
        document.documentElement.setAttribute('data-theme', savedTheme);
        const icon = document.querySelector('.toggle-theme i');
        if (icon) {
            icon.className = savedTheme === 'light' ? 'ph ph-moon' : 'ph ph-sun';
        }
    },

    register() {
        const name = document.getElementById('reg-name').value;
        const mobile = document.getElementById('reg-mobile').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        let users = JSON.parse(localStorage.getItem('vidai_registered_users') || '[]');
        
        // Ensure mobile not already registered
        if(users.find(u => u.phone === mobile)) {
            this.showToast("Mobile number already registered", "toast-error");
            return;
        }

        users.push({ name, phone: mobile, email, password, role: 'Coordinator' });
        localStorage.setItem('vidai_registered_users', JSON.stringify(users));
        
        this.showToast("Registration successful! Please login.", "success");
        
        // Auto-fill login
        document.getElementById('login-mobile').value = mobile;
        document.getElementById('login-password').value = password;
        
        // Switch to login form
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('register-form').reset();
    },

    login(isSessionResume = false) {
        if (!isSessionResume) {
            const mobileInput = document.getElementById('login-mobile').value.trim();
            const emailInput  = document.getElementById('login-email')  ? document.getElementById('login-email').value.trim()  : '';
            const passwordInput = document.getElementById('login-password').value;

            if (!mobileInput || !emailInput || !passwordInput) {
                this.showToast("Please fill in all fields", "toast-error");
                return;
            }

            // Always login as Admin — store supplied mobile & email
            this.state.user = {
                name: 'Admin',
                role: 'Coordinator',
                phone: mobileInput,
                email: emailInput,
                avatar: this.state.user.avatar || null,
                emailNotif: true
            };
            localStorage.setItem('vidai_user', JSON.stringify(this.state.user));
        }

        this.updateProfileUI();
        this.state.isAuthenticated = true;
        sessionStorage.setItem('vidai_auth', 'true');
        
        document.getElementById('auth-view').classList.remove('active');
        document.getElementById('auth-view').classList.add('hidden');
        
        document.getElementById('app-view').classList.remove('hidden');
        
        // load initial route
        this.navigate('dashboard');
    },

    logout() {
        this.state.isAuthenticated = false;
        sessionStorage.removeItem('vidai_auth');
        
        document.getElementById('app-view').classList.add('hidden');
        
        document.getElementById('auth-view').classList.remove('hidden');
        document.getElementById('auth-view').classList.add('active');
    },

    renderSidebar() {
        const navContainer = document.querySelector('.sidebar-nav');
        navContainer.innerHTML = '';

        this.routes.forEach(route => {
            const el = document.createElement('a');
            el.className = 'nav-item';
            el.id = `nav-${route.id}`;
            el.innerHTML = `
                <i class="ph ${route.icon}"></i>
                <span data-i18n="${route.i18nKey}"></span>
            `;
            el.addEventListener('click', () => this.navigate(route.id));
            navContainer.appendChild(el);
        });
        
        // Translate immediately if not already handled
        I18n.translateDOM();
    },

    navigate(routeId) {
        this.state.currentRoute = routeId;
        
        // Update sidebar active class
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        const activeNav = document.getElementById(`nav-${routeId}`);
        if(activeNav) activeNav.classList.add('active');

        // Update topbar title
        const routeObj = this.routes.find(r => r.id === routeId);
        const titleEl = document.getElementById('page-title');
        titleEl.setAttribute('data-i18n', routeObj.i18nKey);
        titleEl.textContent = I18n.get(routeObj.i18nKey);

        // Render view
        const container = document.getElementById('view-container');
        container.innerHTML = '<div class="fade-in">Loading...</div>'; // simple loader

        // Route dispatcher
        setTimeout(() => {
            if (window.VidaiComponents && window.VidaiComponents[routeId]) {
                window.VidaiComponents[routeId].render(container);
            } else {
                this.renderPlaceholder(container, routeId);
            }
            I18n.translateDOM();
        }, 150); // fake network delay
    },

    renderPlaceholder(container, viewName) {
        container.innerHTML = `
            <div class="card fade-in" style="text-align:center; padding: 4rem;">
                <i class="ph ph-wrench" style="font-size: 4rem; color: var(--text-muted); margin-bottom:1rem;"></i>
                <h3 style="color: var(--text-muted)">${viewName.charAt(0).toUpperCase() + viewName.slice(1).replace('-', ' ')} Module in Progress</h3>
                <p style="color: var(--text-muted)">This component is currently being built.</p>
            </div>
        `;
    }
};

// Initialize App when DOM is loaded
window.App = App;
document.addEventListener('DOMContentLoaded', () => App.init());
