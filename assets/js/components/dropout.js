window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['dropout'] = {
    render(container) {
        this.container = container;
        this.renderDynamicContent();
    },
    
    renderDynamicContent() {
        const students = window.VidaiAPI.getStudents();
        const highRisk = students.filter(s => s.riskLevel === 'HIGH');
        const medRisk = students.filter(s => s.riskLevel === 'MEDIUM');
        const lowRisk = students.filter(s => s.riskLevel === 'LOW').slice(0, 15); // just sample
        
        // Let's divide them into Kanban columns for reality
        const identified = highRisk.slice(0, Math.floor(highRisk.length / 2));
        const contacted = highRisk.slice(Math.floor(highRisk.length / 2));
        const interventionStarted = medRisk;
        const resolved = lowRisk.slice(0, 10);

        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_dropout">Dropout Risk Pipeline</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Monitor at-risk students and track intervention progress.</p>
                    </div>
                    <div>
                        <button class="btn btn-secondary"><i class="ph ph-download"></i> Export Report</button>
                    </div>
                </div>

                <!-- Summary Cards -->
                <div class="grid-cards">
                    <div class="card summary-card interactive" style="border-top: 4px solid var(--status-critical);">
                        <p>Total High Risk</p>
                        <h3 class="text-danger">${highRisk.length}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem;" class="text-muted">Requires urgent intervention</div>
                    </div>
                    <div class="card summary-card interactive" style="border-top: 4px solid var(--status-success);">
                        <p>Dropouts Prevented</p>
                        <h3 class="text-success">${resolved.length}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem;" class="text-muted">Moved back to LOW Risk this month</div>
                    </div>
                    <div class="card summary-card interactive" style="border-top: 4px solid var(--status-warning);">
                        <p>Overdue Interventions</p>
                        <h3 class="text-warning">${Math.floor(contacted.length / 2)}</h3>
                        <div style="font-size:0.75rem; margin-top:0.5rem;" class="text-muted">No action taken in 7+ days</div>
                    </div>
                </div>

                <!-- Kanban Board Pipeline -->
                <div style="display:flex; gap:1rem; overflow-x:auto; padding-bottom:1rem; min-height:400px;">
                    
                    <!-- Column 1: Identified -->
                    <div style="flex: 1; min-width:300px; background:var(--bg-main); border-radius:var(--border-radius-md); border:1px solid var(--border-color); display:flex; flex-direction:column; max-height:600px;">
                        <div style="padding:1rem; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; font-size:0.875rem; color:var(--text-secondary);">1. Identified</h4>
                            <span class="badge" style="background:var(--border-color);">${identified.length}</span>
                        </div>
                        <div style="padding:1rem; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:1rem;">
                            ${identified.map((s, i) => `
                            <!-- Card -->
                            <div class="card interactive" style="padding:1rem;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                    <span style="font-weight:600; font-size:0.875rem;">${s.name}</span>
                                    <span class="badge badge-high" style="font-size:0.6rem;">HIGH</span>
                                </div>
                                <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.5rem;">${s.schoolName}</p>
                                <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
                                    ${s.riskReasons.map(r => `<span class="badge" style="font-size:0.6rem; background:rgba(234,179,8,0.1); color:var(--status-warning-text);">${r}</span>`).join('')}
                                </div>
                                ${i === 0 ? `<div class="text-danger" style="font-size:0.65rem; margin-bottom:1rem;"><i class="ph ph-warning"></i> Overdue (8 days)</div>` : ''}
                                <button class="btn btn-primary" style="width:100%; font-size:0.75rem; padding:0.25rem;" onclick="window.VidaiComponents.dropout.generateAIStrategy('${s.id}')"><i class="ph ph-sparkle"></i> AI Strategy</button>
                                <div id="ai-strategy-${s.id}" style="margin-top:0.5rem; font-size:0.75rem; display:none; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.5rem; border-radius:var(--border-radius-sm);"></div>
                            </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Column 2: Contacted -->
                    <div style="flex: 1; min-width:300px; background:var(--bg-main); border-radius:var(--border-radius-md); border:1px solid var(--border-color); display:flex; flex-direction:column; max-height:600px;">
                        <div style="padding:1rem; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; font-size:0.875rem; color:var(--text-secondary);">2. Contacted</h4>
                            <span class="badge" style="background:var(--border-color);">${contacted.length}</span>
                        </div>
                        <div style="padding:1rem; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:1rem;">
                            ${contacted.map(s => `
                            <div class="card interactive" style="padding:1rem;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                    <span style="font-weight:600; font-size:0.875rem;">${s.name}</span>
                                    <span class="badge badge-high" style="font-size:0.6rem;">HIGH</span>
                                </div>
                                <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.5rem;">${s.schoolName}</p>
                                <div style="font-size:0.75rem; background:rgba(167, 190, 174, 0.1); padding:0.5rem; border-radius:var(--border-radius-sm); margin-bottom:1rem;">
                                    <i class="ph ph-phone"></i> Spoke to parent.
                                </div>
                                <button class="btn btn-secondary" style="width:100%; font-size:0.75rem; padding:0.25rem;">Start Intervention</button>
                            </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Column 3: Intervention Started -->
                    <div style="flex: 1; min-width:300px; background:var(--bg-main); border-radius:var(--border-radius-md); border:1px solid var(--border-color); display:flex; flex-direction:column; max-height:600px;">
                        <div style="padding:1rem; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; font-size:0.875rem; color:var(--primary-color);">3. Intervention Started</h4>
                            <span class="badge" style="background:var(--border-color);">${interventionStarted.length}</span>
                        </div>
                        <div style="padding:1rem; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:1rem;">
                            ${interventionStarted.map(s => `
                            <div class="card interactive" style="padding:1rem; border-left:3px solid var(--primary-color);">
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                    <span style="font-weight:600; font-size:0.875rem;">${s.name}</span>
                                    <span class="badge badge-medium" style="font-size:0.6rem;">MED</span>
                                </div>
                                <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.5rem;">${s.schoolName}</p>
                                <div style="font-size:0.75rem; background:var(--bg-surface); border:1px solid var(--border-color); padding:0.5rem; border-radius:var(--border-radius-sm); margin-bottom:1rem;">
                                    Monitoring progress.
                                </div>
                                <button class="btn btn-secondary" style="width:100%; font-size:0.75rem; padding:0.25rem; background:rgba(167,190,174,0.2); color:var(--status-success-text);"><i class="ph ph-check"></i> Mark Resolved</button>
                            </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Column 4: Resolved / Monitoring -->
                    <div style="flex: 1; min-width:300px; background:var(--secondary-color); border-radius:var(--border-radius-md); border:1px solid #d8d9c1; display:flex; flex-direction:column; max-height:600px;">
                        <div style="padding:1rem; border-bottom:1px solid #d8d9c1; display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; font-size:0.875rem; color:var(--text-primary);"><i class="ph ph-eye"></i> 4. Monitoring (Resolved)</h4>
                            <span class="badge" style="background:#d8d9c1; color:var(--text-primary);">${resolved.length}</span>
                        </div>
                        <div style="padding:1rem; overflow-y:auto; flex:1; display:flex; flex-direction:column; gap:1rem;">
                            ${resolved.map(s => `
                            <div class="card opacity-75" style="padding:1rem;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                                    <span style="font-weight:600; font-size:0.875rem;">${s.name}</span>
                                    <span class="badge badge-low" style="font-size:0.6rem;">LOW</span>
                                </div>
                                <p class="text-muted" style="font-size:0.75rem; margin-bottom:0.5rem;">Returned to normal levels.</p>
                            </div>
                            `).join('')}
                        </div>
                    </div>

                </div>
            </div>
        `;
        this.container.innerHTML = html;
        setTimeout(() => { if(window.I18n) I18n.translateDOM(); }, 0);
    },

    async generateAIStrategy(studentId) {
        const student = window.VidaiAPI.getStudents().find(s => s.id === studentId);
        if(!student) return;

        const container = document.getElementById(`ai-strategy-${studentId}`);
        if(!container) return;

        // Toggle logic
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
