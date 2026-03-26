window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['dashboard'] = {
    render(container) {
        this.container = container;
        const today = new Date().toISOString().split('T')[0];
        
        container.innerHTML = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:flex-end; align-items:center;">
                    <div style="display:flex; gap:1rem; align-items:center;">
                        <span class="text-muted" style="font-size:0.875rem;">Viewing Data For:</span>
                        <input type="date" id="dash-date" value="${today}" style="width:180px; padding:0.5rem; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); background:var(--bg-main); color:var(--text-primary);">
                    </div>
                </div>
                <div id="dash-dynamic-content"></div>
            </div>
        `;
        
        // Bind date change event
        const dateInput = document.getElementById('dash-date');
        dateInput.addEventListener('change', (e) => {
            this.renderDynamicContent(e.target.value);
        });

        // Initial render
        this.renderDynamicContent(today);
    },

    renderDynamicContent(dateStr) {
        const stats = window.VidaiAPI.getDashboardStats(dateStr);
        const feed = stats.feed;
        const highRiskStudents = window.VidaiAPI.getStudents({riskLevel: 'HIGH'}).slice(0, 4); // Get top 4
        
        const contentContainer = document.getElementById('dash-dynamic-content');
        if(!contentContainer) return;

        let priorityHtml = highRiskStudents.map(s => `
            <tr>
                <td><div style="font-weight:600; font-size:0.875rem;">${s.name}</div><div class="text-muted" style="font-size:0.75rem;">${s.schoolName}</div></td>
                <td>
                    ${s.riskReasons.map(r => `<span class="badge badge-high" style="margin-right:0.25rem;">${r}</span>`).join('')}
                </td>
                <td style="white-space: nowrap; text-align: right; position: relative;">
                    <button class="btn btn-primary" style="padding:0.25rem 0.5rem; font-size:0.7rem;" onclick="window.VidaiComponents.dashboard.generateAIStrategy('${s.id}')"><i class="ph ph-sparkle"></i> AI Strategy</button>
                    <div id="dash-ai-strategy-${s.id}" style="margin-top:0.5rem; font-size:0.75rem; display:none; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.5rem; border-radius:var(--border-radius-sm); text-align:left; white-space:normal; position:absolute; right:1.5rem; width:300px; box-shadow:var(--shadow-lg); z-index:100;"></div>
                </td>
            </tr>
        `).join('');

        contentContainer.innerHTML = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- AI Insight Banner -->
                <div class="card" style="background: linear-gradient(135deg, rgba(184,80,66,0.05), rgba(167,190,174,0.1)); border: 1px solid var(--primary-color); border-left: 4px solid var(--primary-color);">
                    <div style="display:flex; gap:1rem; align-items:center;">
                        <i class="ph ph-sparkle text-primary" style="font-size:1.5rem;"></i>
                        <div id="dash-ai-insight" style="font-size:0.9rem; font-weight:500; flex:1;">
                            <div class="typing-indicator" style="display:inline-block; padding:0;"><span></span><span></span><span></span></div>
                        </div>
                    </div>
                </div>

                <!-- Summary Cards Row -->
                <div class="grid-cards">
                    <div class="card summary-card interactive">
                        <p data-i18n="dash_enrolled">Total Students Enrolled</p>
                        <h3>${stats.totalStudents.toLocaleString()}</h3>
                        <div class="text-success" style="font-size:0.75rem; margin-top:0.5rem;"><i class="ph ph-trend-up"></i> +12% this month</div>
                    </div>
                    <div class="card summary-card interactive">
                        <p data-i18n="dash_active_fellows">Active Fellows Today</p>
                        <h3>${stats.activeFellows} <span style="font-size:1rem; color:var(--text-muted)">/ 50</span></h3>
                        <div class="text-success" style="font-size:0.75rem; margin-top:0.5rem;">92% logged in</div>
                    </div>
                    <div class="card summary-card interactive">
                        <p data-i18n="dash_attendance">Attendance Rate Today</p>
                        <h3>${stats.attendanceToday}%</h3>
                        <div class="text-warning" style="font-size:0.75rem; margin-top:0.5rem;"><i class="ph ph-trend-down"></i> -2.4% avg drop</div>
                    </div>
                    <div class="card summary-card interactive" style="border-left: 4px solid var(--status-critical);">
                        <p data-i18n="dash_at_risk">At-Risk Students</p>
                        <h3>${stats.atRisk.high + stats.atRisk.medium}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem; display:flex; gap:0.5rem;">
                            <span class="badge badge-high">${stats.atRisk.high} <span data-i18n="high">HIGH</span></span>
                            <span class="badge badge-medium">${stats.atRisk.medium} <span data-i18n="medium">MED</span></span>
                        </div>
                    </div>
                </div>

                <!-- Main Grid -->
                <div class="grid-dashboard">
                    <!-- Left Column -->
                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        
                        <!-- Charts Section -->
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;"><i class="ph ph-chart-line-up"></i> Weekly Trends</h3>
                                <div style="display:flex; gap:0.5rem;">
                                    <button class="btn btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.75rem;">Attendance</button>
                                    <button class="btn btn-ghost" style="padding:0.25rem 0.5rem; font-size:0.75rem;">Skills</button>
                                </div>
                            </div>
                            <div style="position: relative; height:250px; width:100%">
                                <canvas id="attendanceChart"></canvas>
                            </div>
                        </div>

                        <!-- Priority Actions & District Map Mock -->
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem;">
                            <div class="card" style="overflow-x:auto;">
                                <div class="card-header">
                                    <h3 style="font-size:1rem; margin:0;"><i class="ph ph-warning"></i> Priority Action List</h3>
                                </div>
                                <div class="table-container">
                                    <table class="data-table">
                                        <tbody>
                                            ${priorityHtml}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="card">
                                <div class="card-header">
                                    <h3 style="font-size:1rem; margin:0;"><i class="ph ph-map-pin"></i> District Status</h3>
                                </div>
                                <div style="display:flex; flex-direction:column; gap:0.75rem;">
                                    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem; background:rgba(167, 190, 174, 0.1); border-radius:var(--border-radius-sm);">
                                        <span style="font-size:0.875rem;font-weight:500;">Madurai</span>
                                        <div style="width:12px;height:12px;border-radius:50%;background-color:var(--status-success);"></div>
                                    </div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem; background:rgba(234, 179, 8, 0.1); border-radius:var(--border-radius-sm);">
                                        <span style="font-size:0.875rem;font-weight:500;">Virudhunagar</span>
                                        <div style="width:12px;height:12px;border-radius:50%;background-color:var(--status-warning);"></div>
                                    </div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem; background:rgba(220, 38, 38, 0.1); border-radius:var(--border-radius-sm);">
                                        <span style="font-size:0.875rem;font-weight:500;">Ramanathapuram</span>
                                        <div style="width:12px;height:12px;border-radius:50%;background-color:var(--status-critical);"></div>
                                    </div>
                                    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem; background:rgba(167, 190, 174, 0.1); border-radius:var(--border-radius-sm);">
                                        <span style="font-size:0.875rem;font-weight:500;">Sivaganga</span>
                                        <div style="width:12px;height:12px;border-radius:50%;background-color:var(--status-success);"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column (Activity Feed) -->
                    <div class="card" style="display:flex; flex-direction:column;">
                        <div class="card-header" style="padding-bottom:1rem; border-bottom:1px solid var(--border-color);">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-activity"></i> Live Activity Feed</h3>
                        </div>
                        <div style="flex:1; overflow-y:auto; padding-top:1rem; display:flex; flex-direction:column; gap:1rem;">
                            ${feed.map(item => `
                                <div style="display:flex; gap:1rem; align-items:flex-start;">
                                    <div style="width:32px; height:32px; border-radius:50%; background-color:var(--secondary-color); color:var(--primary-color); display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                                        <i class="ph ph-user"></i>
                                    </div>
                                    <div>
                                        <div style="font-size:0.875rem;">
                                            <span style="font-weight:600; color:var(--text-primary);">${item.fellowName}</span>
                                            <span style="color:var(--text-secondary);">${item.action}</span>
                                        </div>
                                        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">
                                            <i class="ph ph-clock"></i> ${item.time}
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn btn-ghost" style="margin-top:1rem; width:100%; border-top:1px solid var(--border-color); border-radius:0 0 8px 8px; padding-top:1rem;" data-i18n="view_all">View All Activity</button>
                    </div>
                </div>
            </div>
        `;

        // Translate injected dynamic DOM nodes immediately
        setTimeout(() => { if(window.I18n) I18n.translateDOM(); }, 0);
        this.initCharts(stats.chartData);

        // Fetch AI Insight
        if (window.AIService) {
            window.AIService.getDailyInsight(stats).then(insight => {
                const el = document.getElementById('dash-ai-insight');
                if (el) el.textContent = insight;
            });
        }
    },

    initCharts(chartData) {
        // Destroy existing chart to avoid overlay bugs
        if(this.chartInstance) this.chartInstance.destroy();
        const ctx = document.getElementById('attendanceChart');
        if(!ctx) return;
        
        // CSS variable reading
        const style = getComputedStyle(document.documentElement);
        const primary = style.getPropertyValue('--primary-color').trim() || '#B85042';
        const accent = style.getPropertyValue('--accent-color').trim() || '#A7BEAE';
        const gridColor = style.getPropertyValue('--border-color').trim() || '#e5e7eb';
        const textColor = style.getPropertyValue('--text-secondary').trim() || '#4b5563';

        this.chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                datasets: [{
                    label: 'Overall Attendance %',
                    data: chartData,
                    borderColor: primary,
                    backgroundColor: 'rgba(184, 80, 66, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: primary
                },
                {
                    label: 'Target Limit %',
                    data: [80, 80, 80, 80, 80, 80],
                    borderColor: accent,
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0,
                    fill: false,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { color: textColor, font: {family: "'Inter', sans-serif"} }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 60,
                        max: 100,
                        grid: { color: gridColor },
                        ticks: { color: textColor }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: textColor }
                    }
                }
            }
        });
    },

    async generateAIStrategy(studentId) {
        const student = window.VidaiAPI.getStudents().find(s => s.id === studentId);
        if(!student) return;

        const container = document.getElementById(`dash-ai-strategy-${studentId}`);
        if(!container) return;

        if (container.style.display !== 'none') {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'block';
        container.innerHTML = '<div class="typing-indicator" style="display:inline-block; padding:0;"><span></span><span></span><span></span></div>';

        if (window.AIService) {
            const strategyMarkdown = await window.AIService.predictDropoutRisk(student);
            container.innerHTML = strategyMarkdown;
        }
    }
};
