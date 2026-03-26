window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['future-path'] = {
    render(container) {
        let allStudents = window.VidaiAPI.getStudents() || [];
        
        // Existing matches
        let agaramMatches = allStudents.filter(s => s.gender === 'Female' && s.riskLevel !== 'HIGH').length;
        let govtMatches = allStudents.filter(s => s.currentClass <= 10).length;
        let govtDisbursed = Math.floor(govtMatches * 0.85);
        let boysWaitlist = allStudents.filter(s => s.gender === 'Male' && s.riskLevel === 'HIGH').length;

        // New AI Matching Logic
        let danceMatches = allStudents.filter(s => s.talents && s.talents.includes('Dance') && s.wealthStatus === 'BPL');
        let swimMatches = allStudents.filter(s => s.talents && s.talents.includes('Swimming') && s.wealthStatus === 'BPL');
        let cinemaMatches = allStudents.filter(s => s.talents && s.talents.includes('Cinema/Acting') && s.wealthStatus === 'BPL');

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_future_path">Future Path Database</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Manage Scholarships, Hostels, and AI Institute matching.</p>
                    </div>
                    <div>
                        <button id="fp-add-btn" class="btn btn-primary"><i class="ph ph-plus"></i> Add Entry</button>
                    </div>
                </div>

                <!-- Tabs -->
                <div style="display:flex; gap:1rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem; overflow-x:auto;">
                    <div class="fp-tab active" data-tab="ai-match" style="font-weight:600; color:var(--primary-color); border-bottom:2px solid var(--primary-color); padding-bottom:0.25rem; cursor:pointer; transition:all 0.2s; white-space:nowrap;"><i class="ph ph-sparkle"></i> AI Institute Match</div>
                    <div class="fp-tab" data-tab="scholarship" style="font-weight:500; color:var(--text-muted); padding-bottom:0.25rem; cursor:pointer; transition:all 0.2s; white-space:nowrap;"><i class="ph ph-graduation-cap"></i> Scholarships</div>
                    <div class="fp-tab" data-tab="hostel" style="font-weight:500; color:var(--text-muted); padding-bottom:0.25rem; cursor:pointer; transition:all 0.2s; white-space:nowrap;"><i class="ph ph-house"></i> Hostels</div>
                    <div class="fp-tab" data-tab="career" style="font-weight:500; color:var(--text-muted); padding-bottom:0.25rem; cursor:pointer; transition:all 0.2s; white-space:nowrap;"><i class="ph ph-briefcase"></i> Career Pathways</div>
                </div>

                <!-- Grid -->
                <div class="grid-cards fp-content-grid">
                
                    <!-- AI MATCH 1: DANCE -->
                    <div class="card fp-card" data-category="ai-match" style="display:flex; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:rgba(234, 179, 8, 0.2); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:var(--status-warning);">
                                <i class="ph ph-person-simple-walk" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-medium" style="font-size:0.75rem; background:var(--primary-color); color:white;"><i class="ph ph-sparkle"></i> AI Match</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">Chennai Dance Academy</h3>
                        <p class="text-muted" style="font-size:0.875rem; flex:1;">Seeking high-potential rural students (BPL) with natural Dance talent for full sponsorship.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem; margin-bottom:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">AI Matched Students</span>
                                <span style="font-weight:600;">${danceMatches.length} Found</span>
                            </div>
                        </div>
                        <button class="btn btn-secondary wa-sponsor-btn" data-institute="Chennai Dance Academy" data-talent="Dance" data-count="${danceMatches.length}" style="width:100%; border-color:#25D366; color:#25D366; background:transparent;"><i class="ph ph-whatsapp-logo"></i> Pitch to Sponsor</button>
                    </div>

                    <!-- AI MATCH 2: SWIMMING -->
                    <div class="card fp-card" data-category="ai-match" style="display:flex; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:rgba(59, 130, 246, 0.2); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:#3b82f6;">
                                <i class="ph ph-waves" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-medium" style="font-size:0.75rem; background:var(--primary-color); color:white;"><i class="ph ph-sparkle"></i> AI Match</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">State Swimming Federation</h3>
                        <p class="text-muted" style="font-size:0.875rem; flex:1;">Identifying BPL students with athletic Swimming backgrounds for the Olympic pipeline.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem; margin-bottom:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">AI Matched Students</span>
                                <span style="font-weight:600;">${swimMatches.length} Found</span>
                            </div>
                        </div>
                        <button class="btn btn-secondary wa-sponsor-btn" data-institute="State Swimming Federation" data-talent="Swimming" data-count="${swimMatches.length}" style="width:100%; border-color:#25D366; color:#25D366; background:transparent;"><i class="ph ph-whatsapp-logo"></i> Pitch to Sponsor</button>
                    </div>

                    <!-- AI MATCH 3: CINEMA -->
                    <div class="card fp-card" data-category="ai-match" style="display:flex; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:rgba(236, 72, 153, 0.2); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:#ec4899;">
                                <i class="ph ph-film-strip" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-medium" style="font-size:0.75rem; background:var(--primary-color); color:white;"><i class="ph ph-sparkle"></i> AI Match</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">National Cinema Institute</h3>
                        <p class="text-muted" style="font-size:0.875rem; flex:1;">Finding exceptional storytellers and actors from rural, low-income backgrounds.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem; margin-bottom:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">AI Matched Students</span>
                                <span style="font-weight:600;">${cinemaMatches.length} Found</span>
                            </div>
                        </div>
                        <button class="btn btn-secondary wa-sponsor-btn" data-institute="National Cinema Institute" data-talent="Cinema/Acting" data-count="${cinemaMatches.length}" style="width:100%; border-color:#25D366; color:#25D366; background:transparent;"><i class="ph ph-whatsapp-logo"></i> Pitch to Sponsor</button>
                    </div>

                    <!-- Scholarship 1 -->
                    <div class="card fp-card" data-category="scholarship" style="display:none; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:var(--secondary-color); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:var(--primary-color);">
                                <i class="ph ph-graduation-cap" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-active" style="font-size:0.75rem;">Active</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">Agaram Vidhaigal</h3>
                        <p class="text-muted" style="font-size:0.875rem; margin-bottom:1rem; flex:1;">Full college tuition sponsorship for high-performing rural students.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Matches</span>
                                <span style="font-weight:600;">${agaramMatches} Students</span>
                            </div>
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Deadline</span>
                                <span style="font-weight:600; color:var(--status-warning-text);">30 Nov 2023</span>
                            </div>
                        </div>
                    </div>

                    <!-- Scholarship 2 -->
                    <div class="card fp-card" data-category="scholarship" style="display:none; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:rgba(167, 190, 174, 0.2); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:var(--status-success-text);">
                                <i class="ph ph-bank" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-active" style="font-size:0.75rem;">Active</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">Govt Pre-Matric (SC/ST)</h3>
                        <p class="text-muted" style="font-size:0.875rem; margin-bottom:1rem; flex:1;">State government stipend for classes 9 & 10.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Matches</span>
                                <span style="font-weight:600;">${govtMatches} Students</span>
                            </div>
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Status</span>
                                <span style="font-weight:600; color:var(--status-success-text);">${govtDisbursed} Disbursed</span>
                            </div>
                        </div>
                    </div>

                    <!-- Hostel 1 -->
                    <div class="card fp-card" data-category="hostel" style="display:none; flex-direction:column;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem;">
                            <div style="width:48px; height:48px; background:var(--secondary-color); border-radius:var(--border-radius-md); display:flex; align-items:center; justify-content:center; color:var(--primary-color);">
                                <i class="ph ph-house" style="font-size:1.5rem;"></i>
                            </div>
                            <span class="badge badge-high" style="font-size:0.75rem;">FULL</span>
                        </div>
                        <h3 style="font-size:1.125rem; margin-bottom:0.25rem;">Agaram Boys Hostel</h3>
                        <p class="text-muted" style="font-size:0.875rem; margin-bottom:1rem; flex:1;">Safe housing in Chennai for pursuing higher education.</p>
                        
                        <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem; border-top:1px solid var(--border-color); padding-top:1rem;">
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Capacity</span>
                                <span style="font-weight:600;">100 / 100</span>
                            </div>
                            <div style="display:flex; justify-content:space-between;">
                                <span class="text-muted">Waitlist</span>
                                <span style="font-weight:600; color:var(--status-critical);">${boysWaitlist} Students</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Empty State -->
                <div id="fp-empty-state" class="card hidden" style="text-align:center; padding:3rem; color:var(--text-muted); border:1px dashed var(--border-color); background:transparent;">
                    <i class="ph ph-folder-open" style="font-size:3rem; margin-bottom:1rem; opacity:0.5;"></i>
                    <h4 style="font-size:1.125rem; color:var(--text-primary);">No Entries Found</h4>
                    <p style="font-size:0.875rem;">There are currently no pathways listed in this category.</p>
                </div>

                <!-- Automated Matching Explanation -->
                <div class="card" style="margin-top:1rem;">
                    <div style="display:flex; align-items:center; justify-content:center; padding:2rem; flex-direction:column; color:var(--text-muted);">
                        <i class="ph ph-arrow-circle-right" style="font-size:2.5rem; margin-bottom:1rem; color:var(--primary-color);"></i>
                        <h4 style="font-size:1.125rem; color:var(--text-primary); text-align:center;">Vidai AI Matching Engine</h4>
                        <p style="text-align:center; max-width:600px; font-size:0.875rem; margin-top:0.5rem;">Vidai automatically cross-references student <strong>Talent Assessments</strong> with their family's <strong>Wealth Status</strong> (e.g. BPL) to reliably pair high-potential rural students with specialized institute funding.</p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;
        window.I18n.translateDOM(container);

        // Feature Path Tab Interactions
        const tabs = container.querySelectorAll('.fp-tab');
        const cards = container.querySelectorAll('.fp-card');
        const emptyState = container.querySelector('#fp-empty-state');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Reset styling
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.style.color = 'var(--text-muted)';
                    t.style.borderBottom = 'none';
                    t.style.fontWeight = '500';
                });
                
                // Active styling
                tab.classList.add('active');
                tab.style.color = 'var(--primary-color)';
                tab.style.borderBottom = '2px solid var(--primary-color)';
                tab.style.fontWeight = '600';

                const targetCategory = tab.getAttribute('data-tab');
                let found = false;

                cards.forEach(card => {
                    if (card.getAttribute('data-category') === targetCategory) {
                        card.style.display = 'flex';
                        found = true;
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                if (found) {
                    emptyState.classList.add('hidden');
                } else {
                    emptyState.classList.remove('hidden');
                }
            });
        });

        // WhatsApp Sponsor Pitch Logic
        container.querySelectorAll('.wa-sponsor-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const institute = e.currentTarget.getAttribute('data-institute');
                const talent = e.currentTarget.getAttribute('data-talent');
                const count = e.currentTarget.getAttribute('data-count');
                
                const text = `Hello ${institute} Partner! Vidai's AI Engine has analyzed our rural student database and matched exactly ${count} highly-talented students with exceptional ${talent} abilities who are categorized as purely BPL (Below Poverty Line). Can we discuss sponsorship options for this matched cohort?`;
                const encoded = encodeURIComponent(text);
                window.open(`https://wa.me/?text=${encoded}`, '_blank');
                
                if(window.App && window.App.showToast) {
                    window.App.showToast(`Drafting WhatsApp Pitch for ${count} students...`, "success");
                }
            });
        });

        // Add Entry Toast
        const addBtn = container.querySelector('#fp-add-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                if(window.App && window.App.showToast) {
                    window.App.showToast("Add Entry module activated. Awaiting backend linkage.", "success");
                }
            });
        }
    }
};
