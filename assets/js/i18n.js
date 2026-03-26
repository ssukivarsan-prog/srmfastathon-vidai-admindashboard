// Localized string dictionaries
const translations = {
    en: {
        // Auth
        tagline: "We will provide the answer. We will show the way.",
        email_label: "Email or Phone",
        password_label: "Password",
        remember_me: "Remember me",
        forgot_password: "Forgot password?",
        login_btn: "Login to Dashboard",
        
        // Roles
        role_super_admin: "Super Admin",
        role_district_coord: "District Coordinator",
        role_school_coord: "School Coordinator",
        
        // Navigation Options
        nav_dashboard: "Dashboard",
        nav_fellows: "Fellows",
        nav_schools: "Schools",
        nav_students: "Students",
        nav_attendance: "Attendance",
        nav_skills: "Skill Assessment",
        nav_dropout: "Dropout Risk",
        nav_future_path: "Future Path",
        nav_teacher_brief: "Teacher Briefs",
        nav_repo: "Donor Reports",
        nav_analytics: "Analytics",
        nav_settings: "Settings",

        // Dashboard Cards
        dash_enrolled: "Total Students Enrolled",
        dash_active_fellows: "Active Fellows Today",
        dash_at_risk: "At-Risk Students",
        dash_attendance: "Attendance Rate Today",
        dash_dropouts_prevented: "Dropouts Prevented",
        dash_scholarships: "Scholarships Matched",

        // General
        high: "HIGH",
        medium: "MEDIUM",
        low: "LOW",
        search: "Search...",
        view_all: "View All",
        export: "Export",
        date: "Date",
        this_month: "This Month"
    },
    ta: {
        // Auth
        tagline: "விடை தருவோம். வழி காட்டுவோம்",
        email_label: "மின்னஞ்சல் அல்லது தொலைபேசி",
        password_label: "கடவுச்சொல்",
        remember_me: "நினைவில் கொள்",
        forgot_password: "கடவுச்சொல் மறந்துவிட்டதா?",
        login_btn: "உள்நுழை",
        
        // Roles
        role_super_admin: "நிர்வாகி",
        role_district_coord: "மாவட்ட ஒருங்கினைப்பாளர்",
        role_school_coord: "பள்ளி ஒருங்கினைப்பாளர்",
        
        // Navigation Options
        nav_dashboard: "முகப்பு",
        nav_fellows: "பயிற்சியாளர்கள் (Fellows)",
        nav_schools: "பள்ளிகள்",
        nav_students: "மாணவர்கள்",
        nav_attendance: "வருகை பதிவு",
        nav_skills: "திறன் மதிப்பீடு",
        nav_dropout: "இடைநிற்கும் அபாயம்",
        nav_future_path: "எதிர்கால பாதை",
        nav_teacher_brief: "ஆசிரியர் குறிப்புகள்",
        nav_repo: "நன்கொடையாளர் அறிக்கை",
        nav_analytics: "பகுப்பாய்வு",
        nav_settings: "அமைப்புகள்",

        // Dashboard Cards
        dash_enrolled: "மொத்த மாணவர்கள்",
        dash_active_fellows: "இன்றைய பயிற்சியாளர்கள்",
        dash_at_risk: "அபாயகரமான மாணவர்கள்",
        dash_attendance: "இன்றைய வருகை சதவீதம்",
        dash_dropouts_prevented: "தடுக்கப்பட்ட இடைநிறுத்தங்கள்",
        dash_scholarships: "வழங்கப்பட்ட கல்வித்தொகை",

        // General
        high: "உயர் (HIGH)",
        medium: "நடுத்தர (MEDIUM)",
        low: "குறைந்த (LOW)",
        search: "தேடுக...",
        view_all: "அனைத்தையும் காண்க",
        export: "ஏற்றுமதி செய்",
        date: "தேதி",
        this_month: "இந்த மாதம்"
    }
};

window.I18n = {
    currentLang: 'en',
    
    init() {
        const savedLang = localStorage.getItem('vidai_lang') || 'en';
        this.setLanguage(savedLang);
        
        // Attach event listeners to all lang toggle buttons
        document.querySelectorAll('.toggle-lang').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setLanguage(this.currentLang === 'en' ? 'ta' : 'en');
            });
        });
    },

    setLanguage(lang) {
        if (!translations[lang]) return;
        this.currentLang = lang;
        localStorage.setItem('vidai_lang', lang);
        document.documentElement.setAttribute('lang', lang);
        
        // Update document lang text
        const displayLang = lang === 'en' ? 'தமிழ்' : 'English';
        document.querySelectorAll('.lang-text').forEach(el => el.textContent = displayLang);
        
        this.translateDOM();
        
        // Fire custom event
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    },

    translateDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[this.currentLang][key]) {
                if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                    el.setAttribute('placeholder', translations[this.currentLang][key]);
                } else {
                    el.textContent = translations[this.currentLang][key];
                }
            }
        });
    },

    get(key) {
        return translations[this.currentLang][key] || key;
    }
};
