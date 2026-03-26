window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['students'] = {
    render(container) {
        this.container = container;
        this.renderDirectory();
    },

    renderDirectory() {
        // Build school options dynamically
        const schools = window.VidaiAPI.schools;
        const schoolOptions = schools.map(s => `<option value="${s.id}">${s.name}</option>`).join('');

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_students">Student Directory</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Search and filter thousands of students across all schools.</p>
                    </div>
                    <div style="display:flex; gap:1rem; align-items:center;">
                        <input type="text" id="student-search-input" placeholder="Search by name..." style="width:250px; padding:0.5rem; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); background:var(--bg-main); color:var(--text-primary);">
                        <select id="student-school-filter" style="width:180px; padding:0.5rem; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); background:var(--bg-main); color:var(--text-primary);">
                            <option value="">All Schools</option>
                            ${schoolOptions}
                        </select>
                        <select id="student-risk-filter" style="width:120px; padding:0.5rem; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); background:var(--bg-main); color:var(--text-primary);">
                            <option value="">Risk Level</option>
                            <option value="HIGH">High Risk</option>
                            <option value="MEDIUM">Medium Risk</option>
                            <option value="LOW">Low Risk</option>
                        </select>
                        <button id="student-export-btn" class="btn btn-secondary"><i class="ph ph-export"></i> Export</button>
                    </div>
                </div>

                <div class="card">
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Student Name</th>
                                    <th>School / Class</th>
                                    <th>Gender</th>
                                    <th>Attendance</th>
                                    <th>Dropout Risk</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody id="student-table-body">
                                <!-- Populated dynamically -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        this.container.innerHTML = html;
        this.renderTable(window.VidaiAPI.getStudents());

        // Setup filter handlers
        const handleFilters = () => {
            const term = document.getElementById('student-search-input').value.toLowerCase();
            const schoolId = document.getElementById('student-school-filter').value;
            const riskLevel = document.getElementById('student-risk-filter').value;

            // Use backend mock to filter first
            let options = {};
            if(schoolId) options.schoolId = schoolId;
            if(riskLevel) options.riskLevel = riskLevel;
            
            let results = window.VidaiAPI.getStudents(options);
            
            // Client-side search for name
            if(term) {
                results = results.filter(s => s.name.toLowerCase().includes(term));
            }

            this.renderTable(results);
        };

        document.getElementById('student-search-input').addEventListener('input', handleFilters);
        document.getElementById('student-school-filter').addEventListener('change', handleFilters);
        document.getElementById('student-risk-filter').addEventListener('change', handleFilters);

        // Export CSV
        const exportBtn = this.container.querySelector('#student-export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const results = window.VidaiAPI.getStudents();
                let csvContent = "Student Name,School,Class,Gender,Attendance,Dropout Risk\\n";
                results.forEach(s => {
                    csvContent += `${s.name},${s.schoolName},${s.currentClass},${s.gender},${s.baseAttendance}%,${s.riskLevel}\\n`;
                });
                
                const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.setAttribute('href', url);
                link.setAttribute('download', 'vidai_students_export.csv');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            });
        }
    },

    renderTable(students) {
        const tbody = document.getElementById('student-table-body');
        if(!tbody) return;

        if (students.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem;" class="text-muted">No students found matching criteria.</td></tr>`;
            return;
        }

        tbody.innerHTML = students.map(s => {
            let badgeClass = 'badge-low';
            if(s.riskLevel === 'HIGH') badgeClass = 'badge-high';
            if(s.riskLevel === 'MEDIUM') badgeClass = 'badge-medium';

            return `
            <tr>
                <td>
                    <div style="display:flex; align-items:center; gap:0.75rem;">
                        <div style="width:32px; height:32px; border-radius:50%; background-color:var(--secondary-color); color:var(--primary-color); display:flex; align-items:center; justify-content:center;">
                            <i class="ph ph-student"></i>
                        </div>
                        <span style="font-weight:500; cursor:pointer;" class="text-primary student-link" data-id="${s.id}">
                            ${s.name}
                        </span>
                    </div>
                </td>
                <td>${s.schoolName} <br><span style="font-size:0.75rem; color:var(--text-muted);">Class ${s.currentClass}</span></td>
                <td>${s.gender}</td>
                <td>${s.baseAttendance}%</td>
                <td><span class="badge ${badgeClass}">${s.riskLevel}</span></td>
                <td><button class="btn btn-ghost student-link" data-id="${s.id}" style="padding:0.25rem 0.5rem;"><i class="ph ph-eye"></i></button></td>
            </tr>
            `;
        }).join('');

        // Bind clicks for profiles
        tbody.querySelectorAll('.student-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const student = students.find(s => s.id === id);
                if(student) this.renderProfile(student);
            });
        });
    },

    renderProfile(student) {
        let badgeClass = 'badge-low';
        if(student.riskLevel === 'HIGH') badgeClass = 'badge-high';
        if(student.riskLevel === 'MEDIUM') badgeClass = 'badge-medium';

        let avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=E7E8D1&color=B85042&size=100`;

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Header Actions -->
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div style="display:flex; align-items:center; gap:1rem;">
                        <button class="btn btn-icon back-btn"><i class="ph ph-arrow-left"></i></button>
                        <h2 style="margin:0; font-size:1.5rem;">Student Profile</h2>
                    </div>
                    <div style="display:flex; gap:0.5rem;">
                        <button class="btn btn-ghost text-danger action-toast"><i class="ph ph-flag"></i> Flag Urgent</button>
                        <button class="btn btn-secondary print-btn"><i class="ph ph-printer"></i> Print Report</button>
                        <button class="btn btn-primary action-toast"><i class="ph ph-note-pencil"></i> Add Intervention</button>
                    </div>
                </div>

                <!-- Main Profile Top Area -->
                <div style="display:grid; grid-template-columns: 2fr 1fr; gap:1.5rem;">
                    
                    <!-- Basic Info -->
                    <div class="card" style="display:flex; gap:2rem; align-items:center;">
                        <div style="width:100px; height:100px; border-radius:50%; background-color:var(--secondary-color); border:4px solid var(--border-color); display:flex; align-items:center; justify-content:center; overflow:hidden;">
                            <img src="${avatarUrl}" alt="Student">
                        </div>
                        <div style="flex:1;">
                            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                                <div>
                                    <h3 style="font-size:1.75rem; margin-bottom:0.25rem; color:var(--primary-color);">${student.name}</h3>
                                    <p class="text-muted" style="font-size:0.875rem;"><i class="ph ph-student"></i> Class ${student.currentClass} | ${student.schoolName} | ${student.gender}</p>
                                </div>
                            </div>
                            <div style="display:flex; gap:2rem; margin-top:1.5rem; font-size:0.875rem;">
                                <div>
                                    <span class="text-muted" style="display:block; text-transform:uppercase; font-size:0.75rem;">Guardian Name</span>
                                    <span style="font-weight:500;">${student.guardian}</span>
                                </div>
                                <div>
                                    <span class="text-muted" style="display:block; text-transform:uppercase; font-size:0.75rem;">Contact Number</span>
                                    <span style="font-weight:500;">${student.phone}</span>
                                </div>
                                <div>
                                    <span class="text-muted" style="display:block; text-transform:uppercase; font-size:0.75rem;">District</span>
                                    <span style="font-weight:500;">${student.district}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- AI Summary -->
                    <div class="card" style="background-color:rgba(167, 190, 174, 0.1); border:1px solid var(--accent-color);">
                        <h4 style="display:flex; align-items:center; gap:0.5rem; color:var(--status-success-text); margin-bottom:0.75rem;">
                            <i class="ph ph-sparkle"></i> AI Summary
                        </h4>
                        <p style="font-size:0.875rem; color:var(--text-primary); margin-bottom:1rem;">
                            ${student.name} shows strong baseline skills but has a risk factor of <strong>${student.riskReasons.join(', ')}</strong>. Recommend localized interventions to stabilize the education path.
                        </p>
                        <button class="btn btn-ghost" style="padding:0; font-size:0.75rem; color:var(--primary-color);"><i class="ph ph-translate"></i> View in Tamil</button>
                    </div>

                </div>

                <!-- Detailed Grids -->
                <div class="grid-dashboard">
                    <!-- Left Col -->
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        
                        <!-- Future Path Card Section -->
                        <div class="card" style="border-top:4px solid var(--primary-color);">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-map-trifold"></i> Future Path Card</h3>
                            </div>
                            
                            <div style="display:flex; flex-direction:column; gap:1rem;">
                                <div style="padding:1rem; border:1px solid var(--border-color); border-radius:var(--border-radius-md);">
                                    <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                        <h4 style="margin:0; font-size:0.875rem; color:var(--primary-color);">Agaram Vidhaigal Scholarship</h4>
                                        <span class="badge badge-low">90% Match</span>
                                    </div>
                                    <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.75rem;">Eligibility: Rural, Govt school. Deadline: 30 Nov.</p>
                                    <button class="btn btn-primary" style="padding:0.25rem 0.75rem; font-size:0.75rem;">Apply Now</button>
                                </div>
                                <div style="padding:1rem; border:1px solid var(--border-color); border-radius:var(--border-radius-md);">
                                    <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                        <h4 style="margin:0; font-size:0.875rem; color:var(--text-primary);">${student.district} Educational Grant</h4>
                                        <span class="badge badge-medium">Waitlisted</span>
                                    </div>
                                    <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.75rem;">Recommended to mitigate risk.</p>
                                    <button class="btn btn-secondary" style="padding:0.25rem 0.75rem; font-size:0.75rem;">Check Status</button>
                                </div>
                            </div>
                        </div>

                        <!-- Skills and Talents -->
                        <div class="card">
                            <div class="card-header" style="display:flex; justify-content:space-between; align-items:center;">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-star"></i> Extracurricular Talents</h3>
                                <button id="wa-share-btn" class="btn btn-ghost" style="padding:0.25rem 0.5rem; color:#25D366; border:1px solid #25D366; font-size:0.75rem;"><i class="ph ph-whatsapp-logo" style="font-size:1rem;"></i> Share via WhatsApp</button>
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                                ${student.talents ? student.talents.map(t => `<span class="badge" style="background:var(--secondary-color); color:var(--text-primary); border:1px solid var(--border-color); padding:0.5rem 1rem; font-size:0.875rem;"><i class="ph ph-sparkle" style="color:var(--primary-color);"></i> ${t}</span>`).join('') : '<span class="text-muted">No specific talents logged.</span>'}
                            </div>
                            <p class="text-muted" style="font-size:0.875rem; background:var(--bg-main); padding:0.75rem; border-radius:var(--border-radius-sm); border-left:3px solid var(--primary-color);">
                                <strong>Observation Note:</strong> Participates well in creative activities during class.
                            </p>
                        </div>
                    </div>

                    <!-- Right Col -->
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        
                        <!-- Dropout Risk Status -->
                        <div class="card" style="border: 1px solid var(--status-critical);">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-warning-octagon text-danger"></i> Dropout Risk</h3>
                                <span class="badge ${badgeClass}" style="font-size:0.875rem;">${student.riskLevel}</span>
                            </div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                                ${student.riskReasons.map(r => `<span class="badge" style="background-color:rgba(220,38,38,0.1); color:var(--status-critical);">${r}</span>`).join('')}
                            </div>
                            
                            <h4 style="font-size:0.875rem; margin-bottom:0.5rem;">Intervention History</h4>
                            <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.75rem;">
                                <div style="display:flex; gap:0.5rem; padding:0.5rem; background:var(--bg-main); border-radius:var(--border-radius-sm);">
                                    <i class="ph ph-phone text-primary" style="font-size:1rem;"></i>
                                    <div>
                                        <div style="font-weight:600;">Called ${student.guardian}</div>
                                        <div class="text-muted">Discussed attendance performance.</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Attendance Mini View -->
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-calendar-check"></i> Attendance Stats</h3>
                                <h3 style="margin:0; color:var(--primary-color);">${student.baseAttendance}%</h3>
                            </div>
                            <div style="display:flex; flex-direction:column; align-items:center; padding:1rem;">
                                <div style="width:60px; height:60px; border-radius:50%; background:rgba(234,179,8,0.2); display:flex; align-items:center; justify-content:center; color:var(--status-warning); font-size:2rem; margin-bottom:0.5rem;">
                                    <i class="ph ph-fire"></i>
                                </div>
                                <div style="font-weight:600; font-size:1.25rem;">Active Streak</div>
                            </div>
                            <button class="btn btn-ghost" style="width:100%; border-top:1px solid var(--border-color); margin-top:0.5rem; padding-top:0.75rem; font-size:0.75rem;">View Full Calendar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.container.innerHTML = html;
        this.container.querySelector('.back-btn').addEventListener('click', () => {
            this.renderDirectory();
        });

        const printBtn = this.container.querySelector('.print-btn');
        if(printBtn) {
            printBtn.addEventListener('click', () => window.print());
        }
        
        const waShareBtn = this.container.querySelector('#wa-share-btn');
        if(waShareBtn) {
            waShareBtn.addEventListener('click', () => {
                const talentsStr = student.talents ? student.talents.join(', ') : 'their subjects';
                const text = `Hello! Nammadhu Palli student, ${student.name} (Class ${student.currentClass} at ${student.schoolName}), has been identified by our AI Engine as having exceptional potential in ${talentsStr}. Given their family's wealth status (${student.wealthStatus || 'Low Income'}), they would greatly benefit from your specialized institute's funding and mentorship. Can we discuss potential sponsorship?`;
                const encoded = encodeURIComponent(text);
                window.open(`https://wa.me/?text=${encoded}`, '_blank');
                if(window.App && window.App.showToast) {
                    window.App.showToast("Redirecting to WhatsApp with AI Match Pitch...", "success");
                }
            });
        }
        
        // Add toast feedback to mock buttons
        this.container.querySelectorAll('.action-toast').forEach(btn => {
            btn.addEventListener('click', () => {
                App.showToast("Action recorded successfully", "success");
            });
        });
    }
};
