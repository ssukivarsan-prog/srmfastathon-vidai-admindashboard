window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['fellows'] = {
    render(container) {
        this.container = container;
        this.renderDirectory();
    },

    renderDirectory() {
        // Enrich fellows with static mock stats that aren't natively attached
        const fellows = window.VidaiData.fellows.map(f => ({
            ...f,
            joinDate: '12 Jan 2023',
            studentsLoggedToday: Math.floor(Math.random() * 150)
        }));
        
        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_fellows">Fellows Directory</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Manage 50 active and inactive fellowship members across districts.</p>
                    </div>
                    <div style="display:flex; gap:1rem;">
                        <input type="text" id="fellow-search" placeholder="Search fellows..." style="width:250px;" data-i18n="search">
                        <button class="btn btn-secondary"><i class="ph ph-funnel"></i> Filter</button>
                        <button class="btn btn-primary"><i class="ph ph-plus"></i> Add Fellow</button>
                    </div>
                </div>

                <div class="card">
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>District</th>
                                    <th>School Assigned</th>
                                    <th>Phone</th>
                                    <th>Join Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${fellows.map(f => `
                                    <tr>
                                        <td>
                                            <div style="display:flex; align-items:center; gap:0.75rem;">
                                                <div style="width:32px; height:32px; border-radius:50%; background-color:var(--primary-color); color:white; display:flex; align-items:center; justify-content:center; font-size:0.75rem;">
                                                    ${f.name.charAt(0)}
                                                </div>
                                                <span style="font-weight:500; cursor:pointer;" class="text-primary fellow-link" data-id="${f.id}">
                                                    ${f.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td>${f.district}</td>
                                        <td>${f.schoolId}</td>
                                        <td>${f.phone}</td>
                                        <td>${f.joinDate}</td>
                                        <td>
                                            <span class="badge ${f.status === 'Active' ? 'badge-active' : 'badge-inactive'}">${f.status}</span>
                                        </td>
                                        <td>
                                            <button class="btn btn-ghost" style="padding:0.25rem 0.5rem;"><i class="ph ph-dots-three"></i></button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        this.container.innerHTML = html;
        
        // Attach link listeners
        this.container.querySelectorAll('.fellow-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.renderProfile(id);
            });
        });

        // Search Filter
        const searchInput = this.container.querySelector('#fellow-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const rows = this.container.querySelectorAll('.data-table tbody tr');
                rows.forEach(row => {
                    const text = row.innerText.toLowerCase();
                    row.style.display = text.includes(term) ? '' : 'none';
                });
            });
        }
    },

    renderProfile(fellowId) {
        const fellow = window.VidaiData.fellows.find(f => f.id === fellowId);
        if(!fellow) return;

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Header / Back button -->
                <div style="display:flex; align-items:center; gap:1rem;">
                    <button class="btn btn-icon back-btn"><i class="ph ph-arrow-left"></i></button>
                    <h2 style="margin:0; font-size:1.5rem;">Fellow Profile</h2>
                </div>

                <!-- Profile Card -->
                <div class="card" style="display:flex; gap:2rem; align-items:center;">
                    <div style="width:80px; height:80px; border-radius:50%; background-color:var(--primary-color); color:white; display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:600;">
                        ${fellow.name.charAt(0)}
                    </div>
                    <div style="flex:1;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                            <div>
                                <h3 style="font-size:1.5rem; margin-bottom:0.25rem;">${fellow.name}</h3>
                                <p class="text-muted"><i class="ph ph-map-pin"></i> ${fellow.district} | Assigned to ${fellow.schoolId}</p>
                            </div>
                            <span class="badge ${fellow.status === 'Active' ? 'badge-active' : 'badge-inactive'}">${fellow.status}</span>
                        </div>
                        <div style="display:flex; gap:1.5rem; margin-top:1rem;">
                            <div><span class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Phone</span><br><span style="font-weight:500;">${fellow.phone}</span></div>
                            <div><span class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Joined</span><br><span style="font-weight:500;">${fellow.joinDate}</span></div>
                            <div><span class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Rating</span><br><span style="font-weight:500; color:var(--status-success);"><i class="ph ph-star-fill"></i> ${fellow.rating.toFixed(1)}/5.0</span></div>
                        </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:0.5rem;">
                        <button class="btn btn-primary"><i class="ph ph-paper-plane-tilt"></i> Send Message</button>
                        <button class="btn btn-secondary"><i class="ph ph-file-pdf"></i> Export Report</button>
                    </div>
                </div>

                <!-- Stats & Activities Grid -->
                <div class="grid-dashboard">
                    <div class="card">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-activity"></i> Recent Activity Log</h3>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:1rem;">
                            <!-- Mock activities -->
                            <div style="display:flex; gap:1rem; border-left: 2px solid var(--accent-color); padding-left:1rem;">
                                <div style="flex:1;">
                                    <div style="font-size:0.875rem; font-weight:500;">Logged Attendance for Class 8</div>
                                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">Today, 10:30 AM</div>
                                </div>
                            </div>
                            <div style="display:flex; gap:1rem; border-left: 2px solid var(--border-color); padding-left:1rem;">
                                <div style="flex:1;">
                                    <div style="font-size:0.875rem; font-weight:500;">Conducted "Number Cricket" Activity</div>
                                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">Yesterday, 2:15 PM</div>
                                </div>
                            </div>
                            <div style="display:flex; gap:1rem; border-left: 2px solid var(--border-color); padding-left:1rem;">
                                <div style="flex:1;">
                                    <div style="font-size:0.875rem; font-weight:500;">Flagged Student Profile for Drop-out Risk</div>
                                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">Oct 12, 11:00 AM</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-target"></i> Performance Metrics</h3>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:1.5rem;">
                            <div>
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.875rem;">
                                    <span>Data Completion Score</span>
                                    <span style="font-weight:600;">85%</span>
                                </div>
                                <div style="height:8px; background-color:var(--border-color); border-radius:4px; overflow:hidden;">
                                    <div style="height:100%; width:85%; background-color:var(--status-success);"></div>
                                </div>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.875rem;">
                                    <span>Students Logged Today</span>
                                    <span style="font-weight:600;">${fellow.studentsLoggedToday} / 150</span>
                                </div>
                                <div style="height:8px; background-color:var(--border-color); border-radius:4px; overflow:hidden;">
                                    <div style="height:100%; width:${(fellow.studentsLoggedToday/150)*100}%; background-color:var(--primary-color);"></div>
                                </div>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem; font-size:0.875rem;">
                                    <span>Monthly Attendance</span>
                                    <span style="font-weight:600;">22 / 24 Days</span>
                                </div>
                                <div style="height:8px; background-color:var(--border-color); border-radius:4px; overflow:hidden;">
                                    <div style="height:100%; width:91%; background-color:var(--accent-color);"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        
        this.container.querySelector('.back-btn').addEventListener('click', () => {
            this.renderDirectory();
        });
    }
};
