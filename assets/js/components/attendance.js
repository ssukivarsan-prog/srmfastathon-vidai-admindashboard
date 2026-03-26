window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['attendance'] = {
    render(container) {
        this.container = container;
        const today = new Date().toISOString().split('T')[0];
        
        // CSS Variable read for charts
        const style = getComputedStyle(document.documentElement);
        this.primaryColor = style.getPropertyValue('--primary-color').trim() || '#B85042';
        this.chartInstance = null;

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_attendance">Attendance Dashboard</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Monitor daily presence, streak leaderboards, and chronic absenteeism.</p>
                    </div>
                    <div style="display:flex; gap:1rem; align-items:center;">
                        <input type="date" id="attendance-date" value="${today}" style="width:180px; padding:0.5rem; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); background:var(--bg-main); color:var(--text-primary);">
                        <button class="btn btn-secondary"><i class="ph ph-file-csv"></i> Export CSV</button>
                    </div>
                </div>
                <div id="attendance-dynamic-content"></div>
            </div>
        `;
        
        this.container.innerHTML = html;
        
        // Bind date change event
        const dateInput = document.getElementById('attendance-date');
        dateInput.addEventListener('change', (e) => {
            this.renderDynamicContent(e.target.value);
        });

        // Initial render
        this.renderDynamicContent(today);
    },

    renderDynamicContent(dateStr) {
        const data = window.VidaiAPI.getAttendanceStats(dateStr);
        const contentContainer = document.getElementById('attendance-dynamic-content');
        if(!contentContainer) return;

        let leaderboardHtml = data.leaders.map((l, i) => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:0.5rem; border-bottom:1px solid var(--border-color);">
                <span>${i+1}. ${l.name} <span class="text-muted" style="font-size:0.7rem;">(${l.district})</span></span>
                <span class="badge badge-low" style="background:rgba(234,179,8,0.2); color:var(--status-warning-text);"><i class="ph ph-fire"></i> ${l.streak} Days</span>
            </div>
        `).join('');

        let alertsHtml = data.alerts.map(a => `
            <div style="font-size:0.875rem; padding:0.5rem; background:var(--bg-main); border-radius:var(--border-radius-sm);">
                <span class="text-danger" style="font-weight:600;">${a.schoolName}</span>
                <p class="text-muted" style="margin-top:0.25rem; font-size:0.75rem;">Attendance dropped by ${a.drop}% today. Potential transport issue.</p>
            </div>
        `).join('');

        contentContainer.innerHTML = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Stats summary -->
                <div class="grid-cards">
                    <div class="card summary-card interactive">
                        <p>Total Present</p>
                        <h3>${data.totalPresent.toLocaleString()}</h3>
                        <div class="text-success" style="font-size:0.75rem; margin-top:0.5rem;">${data.percentage}% Across 49 Schools</div>
                    </div>
                    <div class="card summary-card interactive" style="border-left: 4px solid var(--status-critical);">
                        <p>Chronic Absenteeism</p>
                        <h3 class="text-danger">${data.chronicAbsentees}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem;" class="text-muted">Students missing >25% days</div>
                    </div>
                    <div class="card summary-card interactive" style="border-left: 4px solid var(--status-success);">
                        <p>Active Streaks > 30 Days</p>
                        <h3 class="text-success">${data.activeStreaks}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem;" class="text-muted">Students awarded streak badge</div>
                    </div>
                </div>

                <div class="grid-dashboard">
                    <!-- Trends Chart -->
                    <div class="card" style="display:flex; flex-direction:column;">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-chart-bar"></i> 30-Day Attendance Trend</h3>
                            <div>
                                <select style="padding:0.25rem; font-size:0.75rem; background:var(--bg-main); color:var(--text-primary); border:1px solid var(--border-color);">
                                    <option>All Districts</option>
                                    <option>Madurai</option>
                                </select>
                            </div>
                        </div>
                        <div style="flex:1; min-height:250px; position:relative;">
                            <canvas id="attendanceModuleChart"></canvas>
                        </div>
                    </div>

                    <!-- Alerts & Leaderboard -->
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        <div class="card" style="border: 1px solid var(--status-warning);">
                            <div class="card-header" style="margin-bottom:0.5rem;">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-bell-ringing text-warning"></i> Anomaly Alerts</h3>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:0.5rem;">
                                ${alertsHtml}
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-medal text-primary"></i> Streak Leaderboard</h3>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:0.5rem; font-size:0.875rem;">
                                ${leaderboardHtml}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.initChart(data.chartData);
    },

    initChart(chartData) {
        if(this.chartInstance) this.chartInstance.destroy();
        const ctx = document.getElementById('attendanceModuleChart');
        if(!ctx) return;

        this.chartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Average %',
                    data: chartData,
                    backgroundColor: this.primaryColor,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { min: 50, max: 100 }
                }
            }
        });
    }
};
