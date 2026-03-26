window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['skills'] = {
    render(container) {
        // Fetch students for dynamic pairing
        let highRisk = window.VidaiAPI.getStudents({riskLevel: 'HIGH'});
        let lowRisk = window.VidaiAPI.getStudents({riskLevel: 'LOW'});
        let allStudents = window.VidaiAPI.getStudents();

        // Generate 3 pairs if enough students exist
        let pairsHtml = '';
        const limit = Math.min(3, highRisk.length, lowRisk.length);
        
        if(limit === 0) {
            pairsHtml = `<tr><td colspan="4" class="text-muted" style="text-align:center;">No pairs could be generated currently.</td></tr>`;
        } else {
            for(let i=0; i<limit; i++) {
                let mentor = lowRisk[i];
                let mentee = highRisk[i];
                let improvement = (i % 2 === 0) 
                    ? `<span class="text-success" style="font-weight:500; font-size:0.875rem;"><i class="ph ph-trend-up"></i> +12% this month</span>`
                    : `<span class="text-warning" style="font-weight:500; font-size:0.875rem;"><i class="ph ph-minus"></i> Stagnant</span>`;

                pairsHtml += `
                    <tr>
                        <td><span style="font-weight:500; cursor:pointer;" class="text-primary student-link" data-id="${mentor.id}">${mentor.name}</span> <span class="text-muted" style="font-size:0.75rem;">(${mentor.baseAttendance}%)</span></td>
                        <td><span style="font-weight:500; cursor:pointer;" class="text-primary student-link" data-id="${mentee.id}">${mentee.name}</span> <span class="text-muted" style="font-size:0.75rem;">(${mentee.baseAttendance}%)</span></td>
                        <td>${ i % 2 === 0 ? 'Math' : 'Science' }</td>
                        <td>${improvement}</td>
                    </tr>
                `;
            }
        }

        // Generate 2 most improved randomly seeded by date
        const dateStr = (window.App && window.App.state && window.App.state.currentDate) ? window.App.state.currentDate : new Date().toISOString().split('T')[0];
        const d = new Date(dateStr);
        const daySeed = d.getDate();
        let improvedHtml = '';
        if(allStudents.length >= 2) {
            const s1 = allStudents[(daySeed * 7) % allStudents.length];
            const s2 = allStudents[(daySeed * 11) % allStudents.length];
            
            const renderImproved = (stu, subj, start, end) => `
                <div style="display:flex; align-items:center; gap:1rem; background:var(--bg-main); padding:1rem; border-radius:var(--border-radius-md); border-left:3px solid var(--status-success);">
                    <div style="width:40px; height:40px; border-radius:50%; background-color:var(--secondary-color); color:var(--primary-color); display:flex; align-items:center; justify-content:center; overflow:hidden;">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(stu.name)}&background=E7E8D1&color=B85042&size=40" alt="${stu.name}">
                    </div>
                    <div>
                        <div style="font-weight:600; font-size:0.875rem; cursor:pointer;" class="text-primary student-link" data-id="${stu.id}">${stu.name}</div>
                        <div class="text-muted" style="font-size:0.75rem;">${subj}: ${start} &rarr; ${end}</div>
                    </div>
                </div>
            `;
            
            improvedHtml += renderImproved(s1, "Tamil", 45, 68 + (daySeed % 10));
            improvedHtml += renderImproved(s2, "Science", 50, 72 + ((daySeed+5) % 10));
        }

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Header -->
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_skills">Skill Assessment Module</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Track subject-wise performance, peer buddy pairing, and activity bank effectiveness.</p>
                    </div>
                </div>

                <!-- Tabs (Mocked) -->
                <div style="display:flex; gap:1rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">
                    <div style="font-weight:600; color:var(--primary-color); border-bottom:2px solid var(--primary-color); padding-bottom:0.25rem; cursor:pointer;">Overview</div>
                    <div style="font-weight:500; color:var(--text-muted); padding-bottom:0.25rem; cursor:pointer;">Peer Buddy Pairs</div>
                    <div style="font-weight:500; color:var(--text-muted); padding-bottom:0.25rem; cursor:pointer;">Activity Bank</div>
                </div>

                <div class="grid-dashboard">
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        <!-- AI Peer Buddy Pairings -->
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0; display:flex; align-items:center; gap:0.5rem;">
                                    <i class="ph ph-users-three"></i> Active Peer Buddy Pairs
                                </h3>
                                <span class="badge badge-low" style="background:rgba(167, 190, 174, 0.2);"><i class="ph ph-sparkle text-success"></i> AI Suggested</span>
                            </div>
                            <div class="table-container">
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th>Mentor (Strong)</th>
                                            <th>Mentee (Needs Help)</th>
                                            <th>Subject</th>
                                            <th>Improvement Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${pairsHtml}
                                    </tbody>
                                </table>
                            </div>
                            <button class="btn btn-ghost action-toast" style="width:100%; border-top:1px solid var(--border-color); margin-top:1rem; padding-top:1rem;">Generate New Pairs</button>
                        </div>
                        
                        <!-- Most Improved Students -->
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-rocket"></i> Most Improved This Month</h3>
                            </div>
                            <div style="display:flex; gap:1.5rem; flex-wrap:wrap;">
                                ${improvedHtml}
                            </div>
                        </div>
                    </div>

                    <!-- Right Column (Activity Bank Summary) -->
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-cards"></i> Activity Bank Effectiveness</h3>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:1rem;">
                                <!-- Activity 1 -->
                                <div style="padding:1rem; border:1px solid var(--border-color); border-radius:var(--border-radius-md);">
                                    <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; align-items:center;">
                                        <h4 style="margin:0; font-size:0.875rem; color:var(--text-primary);">Number Cricket</h4>
                                        <span class="badge badge-low" style="background:rgba(167, 190, 174, 0.2);"><i class="ph ph-star-fill text-success"></i> 4.8/5</span>
                                    </div>
                                    <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.75rem;">Used 450 times this month. Highly effective for basic arithmetic engagement.</p>
                                </div>
                                <!-- Activity 2 -->
                                <div style="padding:1rem; border:1px solid var(--border-color); border-radius:var(--border-radius-md);">
                                    <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; align-items:center;">
                                        <h4 style="margin:0; font-size:0.875rem; color:var(--text-primary);">Story Chain</h4>
                                        <span class="badge badge-medium" style="background:rgba(234, 179, 8, 0.2);"><i class="ph ph-star-fill text-warning"></i> 4.1/5</span>
                                    </div>
                                    <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.75rem;">Used 320 times. Good for English vocabulary, but struggles in large groups.</p>
                                </div>
                            </div>
                            <button class="btn btn-primary action-toast" style="width:100%; margin-top:1rem;"><i class="ph ph-plus"></i> Submit New Activity</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;

        // Navigation to student profiles
        container.querySelectorAll('.student-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                window.VidaiEvents.emit('navigate', 'students');
                
                // Hack: after a brief timeout to let the page render, force click the student in the table
                setTimeout(() => {
                    const selector = document.querySelector(`.student-link[data-id="${id}"]`);
                    if(selector) selector.click();
                }, 100);
            });
        });

        container.querySelectorAll('.action-toast').forEach(btn => {
            btn.addEventListener('click', () => {
                App.showToast("Action logged successfully", "success");
            });
        });

        window.I18n.translateDOM(container);
    }
};
