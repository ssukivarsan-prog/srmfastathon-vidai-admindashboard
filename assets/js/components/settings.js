window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['settings'] = {
    render(container) {
        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem; max-width:800px; margin:0 auto;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_settings">Settings & Preferences</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Manage your account, platform configuration, and data exports.</p>
                    </div>
                </div>

                <!-- Profile Management -->
                <div class="card">
                    <h3 style="font-size:1.125rem; margin-bottom:1.5rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">Profile Management</h3>
                    <div style="display:flex; gap:2rem;">
                        <div style="display:flex; flex-direction:column; align-items:center; gap:1rem;">
                            <img id="settings-avatar-preview" src="${App.state.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(App.state.user.name)}&background=B85042&color=fff&size=120`}" style="border-radius:50%; box-shadow:var(--shadow-md); width:120px; height:120px; object-fit:cover;">
                            <input type="file" id="settings-avatar-upload" accept="image/*" style="display:none;">
                            <button id="change-photo-btn" class="btn btn-ghost" style="font-size:0.75rem;"><i class="ph ph-upload"></i> Change Photo</button>
                        </div>
                        <div style="flex:1;">
                            <div class="form-row">
                                <div class="form-group" style="flex:1; margin-right:1rem;">
                                    <label>Full Name</label>
                                    <input type="text" id="settings-name" value="${App.state.user.name}">
                                </div>
                                <div class="form-group" style="flex:1;">
                                    <label>Phone Number</label>
                                    <input type="text" id="settings-phone" value="${App.state.user.phone}">
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Email Address</label>
                                <input type="email" id="settings-email" value="${App.state.user.email}">
                            </div>
                            <button id="save-profile-btn" class="btn btn-primary">Save Changes</button>
                        </div>
                    </div>
                </div>

                <!-- System Preferences -->
                <div class="card">
                    <h3 style="font-size:1.125rem; margin-bottom:1.5rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">System Configuration</h3>
                    
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <div>
                            <div style="font-weight:600; font-size:0.875rem;">Default Dashboard Language</div>
                            <div class="text-muted" style="font-size:0.75rem;">Sets the default language across all sessions.</div>
                        </div>
                        <select id="settings-lang" style="width:150px;">
                            <option value="en" ${I18n.currentLang === 'en' ? 'selected' : ''}>English</option>
                            <option value="ta" ${I18n.currentLang === 'ta' ? 'selected' : ''}>Tamil (தமிழ்)</option>
                        </select>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                        <div>
                            <div style="font-weight:600; font-size:0.875rem;">Email Notifications</div>
                            <div class="text-muted" style="font-size:0.75rem;">Receive critical dropout risk alerts via email.</div>
                        </div>
                        <label style="position:relative; display:inline-block; width:40px; height:20px;">
                            <input type="checkbox" id="settings-email-notif" ${App.state.user.emailNotif !== false ? 'checked' : ''} style="opacity:0; width:0; height:0;">
                            <span class="slider" style="position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background-color:var(--primary-color); border-radius:34px; transition:.4s;"></span>
                            <span class="slider-knob" style="position:absolute; content:''; height:14px; width:14px; left:4px; bottom:3px; background-color:white; border-radius:50%; transition:.4s; transform:translateX(18px);"></span>
                        </label>
                    </div>
                </div>

                <!-- Danger Zone / Data Export -->
                <div class="card" style="border:1px solid var(--status-critical);">
                    <h3 style="font-size:1.125rem; margin-bottom:1.5rem; color:var(--status-critical); border-bottom:1px solid var(--status-critical); padding-bottom:0.5rem;">Data Export & Audit</h3>
                    <p class="text-muted" style="font-size:0.875rem; margin-bottom:1rem;">Export the entire anonymized database for external auditor review or backup purposes.</p>
                    <div style="display:flex; gap:1rem;">
                        <button id="export-csv-btn" class="btn btn-secondary text-primary"><i class="ph ph-file-csv"></i> Export Full Database (CSV)</button>
                        <button class="btn btn-ghost text-muted"><i class="ph ph-scroll"></i> View Audit Logs</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;

        // Save Profile Implementation (Form Inputs only)
        container.querySelector('#save-profile-btn').addEventListener('click', (e) => {
            const btn = e.target;
            const originalText = btn.innerHTML;
            
            App.state.user.name = document.getElementById('settings-name').value;
            App.state.user.phone = document.getElementById('settings-phone').value;
            App.state.user.email = document.getElementById('settings-email').value;
            
            localStorage.setItem('vidai_user', JSON.stringify(App.state.user));
            App.updateProfileUI();

            btn.innerHTML = '<i class="ph ph-check"></i> Saved!';
            btn.classList.replace('btn-primary', 'btn-secondary');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.replace('btn-secondary', 'btn-primary');
            }, 2000);
        });

        // Photo upload Logic
        const changePhotoBtn = container.querySelector('#change-photo-btn');
        const photoUploadInp = container.querySelector('#settings-avatar-upload');
        const avatarPreview = container.querySelector('#settings-avatar-preview');
        
        if (changePhotoBtn && photoUploadInp) {
            changePhotoBtn.addEventListener('click', () => {
                photoUploadInp.click();
            });

            photoUploadInp.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const dataUrl = event.target.result;
                        App.state.user.avatar = dataUrl;
                        avatarPreview.src = dataUrl;
                        localStorage.setItem('vidai_user', JSON.stringify(App.state.user));
                        App.updateProfileUI(); // Update everywhere globally
                        if(App.showToast) App.showToast("Profile photo updated!", "success");
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        // Email Notification Auto-save
        const emailToggle = container.querySelector('#settings-email-notif');
        if (emailToggle) {
            emailToggle.addEventListener('change', (e) => {
                App.state.user.emailNotif = e.target.checked;
                localStorage.setItem('vidai_user', JSON.stringify(App.state.user));
                
                // Toggle CSS slider visually
                const knob = e.target.nextElementSibling.nextElementSibling;
                if(e.target.checked) {
                    knob.style.transform = 'translateX(18px)';
                    e.target.nextElementSibling.style.backgroundColor = 'var(--primary-color)';
                } else {
                    knob.style.transform = 'translateX(0)';
                    e.target.nextElementSibling.style.backgroundColor = '#ccc';
                }

                if(App.showToast) App.showToast(`Notifications ${e.target.checked ? 'enabled' : 'disabled'}`, "success");
            });
            // Init toggle visual state based on user loaded state
            const initChecked = App.state.user.emailNotif !== false;
            const knob = emailToggle.nextElementSibling.nextElementSibling;
            if(!initChecked) {
                knob.style.transform = 'translateX(0)';
                emailToggle.nextElementSibling.style.backgroundColor = '#ccc';
            }
        }

        // Immediate Language Auto-save
        const langDropdown = container.querySelector('#settings-lang');
        if (langDropdown) {
            langDropdown.addEventListener('change', (e) => {
                const newLang = e.target.value;
                if (newLang !== I18n.currentLang) {
                    I18n.setLanguage(newLang);
                    if(App.showToast) App.showToast(newLang === 'ta' ? "மொழி மாற்றப்பட்டது" : "Language updated", "success");
                }
            });
        }

        // Export Database Implementation
        container.querySelector('#export-csv-btn').addEventListener('click', () => {
            const fellows = window.VidaiData.fellows;
            if(!fellows || fellows.length === 0) return alert("No data available to export.");
            
            // Build CSV string
            const headers = Object.keys(fellows[0]).join(',');
            const rows = fellows.map(f => Object.values(f).map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
            const csvContent = headers + '\\n' + rows;
            
            // Trigger download
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', 'vidai_database_export.csv');
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
};
