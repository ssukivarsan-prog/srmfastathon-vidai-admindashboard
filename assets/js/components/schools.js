window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['schools'] = {
    render(container) {
        this.container = container;
        this.renderDirectory();
    },

    renderDirectory() {
        const schools = window.VidaiData.schools;
        
        // Enrich the schools with dynamic data from VidaiAPI
        const enrichedSchools = schools.map(s => {
            const students = window.VidaiAPI.getStudents({schoolId: s.id});
            let attendanceRate = 0;
            let avgSkillScore = 0;
            let riskCount = 0;

            if (students.length > 0) {
                attendanceRate = students.reduce((acc, stu) => acc + stu.baseAttendance, 0) / students.length;
                avgSkillScore = students.reduce((acc, stu) => acc + stu.baseSkill, 0) / students.length;
                riskCount = students.filter(stu => stu.riskLevel === 'HIGH').length;
            } else {
                // Fallbacks if no mock students are assigned to this school
                attendanceRate = 60 + Math.random() * 35;
                avgSkillScore = 40 + Math.random() * 50;
                riskCount = Math.floor(Math.random() * 10);
            }

            return {
                ...s,
                attendanceRate,
                avgSkillScore,
                riskCount
            };
        });
        
        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_schools">Schools Directory</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Monitor 49 assigned schools across 6 districts.</p>
                    </div>
                    <div style="display:flex; gap:1rem;">
                        <input type="text" id="school-search" placeholder="Search schools..." style="width:250px;" data-i18n="search">
                        <button class="btn btn-secondary"><i class="ph ph-funnel"></i> Filter</button>
                    </div>
                </div>

                <div class="card">
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>School ID</th>
                                    <th>School Name</th>
                                    <th>District / Block</th>
                                    <th>Total Students</th>
                                    <th>Attendance</th>
                                    <th>Skill Avg</th>
                                    <th>At-Risk</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${enrichedSchools.map(s => `
                                    <tr>
                                        <td style="font-weight:600; color:var(--text-muted);">${s.id}</td>
                                        <td>
                                            <span style="font-weight:500; cursor:pointer;" class="text-primary school-link" data-id="${s.id}">
                                                ${s.name}
                                            </span>
                                        </td>
                                        <td>${s.district} <br><span style="font-size:0.75rem; color:var(--text-muted);">${s.block}</span></td>
                                        <td>${s.totalStudents}</td>
                                        <td>
                                            <div style="display:flex; align-items:center; gap:0.5rem;">
                                                <div style="flex:1; height:6px; background:var(--border-color); border-radius:3px;">
                                                    <div style="height:100%; width:${s.attendanceRate}%; background:${s.attendanceRate > 80 ? 'var(--status-success)' : 'var(--status-warning)'}; border-radius:3px;"></div>
                                                </div>
                                                <span style="font-size:0.75rem; font-weight:600;">${s.attendanceRate.toFixed(1)}%</span>
                                            </div>
                                        </td>
                                        <td>${s.avgSkillScore.toFixed(1)}</td>
                                        <td><span class="badge ${s.riskCount > 5 ? 'badge-high' : 'badge-low'}">${s.riskCount}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        this.container.innerHTML = html;
        
        this.container.querySelectorAll('.school-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.renderProfile(id);
            });
        });

        // Search Filter
        const searchInput = this.container.querySelector('#school-search');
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

    renderProfile(schoolId) {
        const baseSchool = window.VidaiData.schools.find(s => s.id === schoolId);
        if(!baseSchool) return;

        // Compute dynamic stats
        const students = window.VidaiAPI.getStudents({schoolId: schoolId});
        let attendanceRate = 0;
        let avgSkillScore = 0;
        let riskCount = 0;

        if (students.length > 0) {
            attendanceRate = students.reduce((acc, stu) => acc + stu.baseAttendance, 0) / students.length;
            avgSkillScore = students.reduce((acc, stu) => acc + stu.baseSkill, 0) / students.length;
            riskCount = students.filter(stu => stu.riskLevel === 'HIGH').length;
        } else {
            attendanceRate = 60 + Math.random() * 35;
            avgSkillScore = 40 + Math.random() * 50;
            riskCount = Math.floor(Math.random() * 10);
        }

        const school = {
            ...baseSchool,
            attendanceRate,
            avgSkillScore,
            riskCount
        };

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; align-items:center; gap:1rem;">
                    <button class="btn btn-icon back-btn"><i class="ph ph-arrow-left"></i></button>
                    <h2 style="margin:0; font-size:1.5rem;">School Dashboard: ${school.name}</h2>
                </div>

                <!-- School Summary -->
                <div class="grid-cards">
                    <div class="card summary-card interactive">
                        <p>Total Students</p>
                        <h3>${school.totalStudents}</h3>
                    </div>
                    <div class="card summary-card interactive">
                        <p>Current Attendance Rate</p>
                        <h3>${school.attendanceRate.toFixed(1)}%</h3>
                        <div class="text-success" style="font-size:0.75rem; margin-top:0.5rem;"><i class="ph ph-trend-up"></i> Improved from last week</div>
                    </div>
                    <div class="card summary-card interactive">
                        <p>At-Risk Students</p>
                        <h3 class="text-danger">${school.riskCount}</h3>
                         <div style="font-size:0.75rem; margin-top:0.5rem;">Require immediate intervention</div>
                    </div>
                </div>

                <!-- Deep Dive Grids -->
                <div class="grid-dashboard">
                    <div class="card">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-chalkboard-teacher"></i> Class-wise Breakdown</h3>
                        </div>
                        <div class="table-container">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Class</th>
                                        <th>Students</th>
                                        <th>Attendance</th>
                                        <th>Skill Avg</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Class 6</td><td>${Math.floor(school.totalStudents*0.2)}</td><td>88%</td><td>45.2</td></tr>
                                    <tr><td>Class 7</td><td>${Math.floor(school.totalStudents*0.25)}</td><td>82%</td><td>48.1</td></tr>
                                    <tr><td>Class 8</td><td>${Math.floor(school.totalStudents*0.3)}</td><td>79%</td><td>52.4</td></tr>
                                    <tr><td>Class 9</td><td>${Math.floor(school.totalStudents*0.25)}</td><td>75%</td><td>50.0</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-info"></i> School Profile</h3>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:1rem; font-size:0.875rem;">
                            <div>
                                <div class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Headmaster</div>
                                <div style="font-weight:500;">Mr. R. Venkatraman</div>
                            </div>
                            <div>
                                <div class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Total Teachers</div>
                                <div style="font-weight:500;">14</div>
                            </div>
                            <div>
                                <div class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Infrastructure Notes</div>
                                <div style="font-weight:500;">Has library, requires computer lab repairs. RO water available.</div>
                            </div>
                            <div>
                                <div class="text-muted" style="font-size:0.75rem; text-transform:uppercase;">Assigned Fellow</div>
                                <div style="font-weight:500; color:var(--primary-color);">View Fellow assigned to this school <i class="ph ph-arrow-right"></i></div>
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
