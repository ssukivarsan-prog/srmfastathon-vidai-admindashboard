window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['analytics'] = {
    render(container) {
        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Header -->
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_analytics">Program Analytics</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Macro-level trends, comparative metrics, and SDG mapping.</p>
                    </div>
                    <div style="display:flex; gap:1rem;">
                        <select style="width:150px;"><option>Year 2023</option><option>Year 2022</option></select>
                    </div>
                </div>

                <!-- KPI Strip -->
                <div style="display:flex; gap:1rem;">
                    <div class="card" style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2rem 1rem;">
                        <i class="ph ph-trend-up text-success" style="font-size:2rem; margin-bottom:0.5rem;"></i>
                        <h3 style="font-size:1.5rem; margin:0;">+14.2%</h3>
                        <p class="text-muted" style="font-size:0.75rem;">Y-o-Y Attendance Growth</p>
                    </div>
                    <div class="card" style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2rem 1rem;">
                        <i class="ph ph-shield-check text-primary" style="font-size:2rem; margin-bottom:0.5rem;"></i>
                        <h3 style="font-size:1.5rem; margin:0;">89%</h3>
                        <p class="text-muted" style="font-size:0.75rem;">Dropout Prevention Rate</p>
                    </div>
                    <div class="card" style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2rem 1rem;">
                        <i class="ph ph-globe-hemisphere-east text-warning" style="font-size:2rem; margin-bottom:0.5rem;"></i>
                        <h3 style="font-size:1.5rem; margin:0;">4 SDGs</h3>
                        <p class="text-muted" style="font-size:0.75rem;">Global Goals Targeted</p>
                    </div>
                </div>

                <div class="grid-dashboard">
                    <div class="card" style="display:flex; flex-direction:column;">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;">Skill Growth by District</h3>
                        </div>
                        <div style="flex:1; min-height:300px; display:flex; align-items:center; justify-content:center; border:1px dashed var(--border-color); background:var(--bg-main);">
                            <!-- Chart Placeholder -->
                            <div class="text-muted" style="text-align:center;">
                                <i class="ph ph-chart-polar" style="font-size:3rem; margin-bottom:0.5rem; opacity:0.5;"></i>
                                <p>Interactive Radar Chart Mapping (Scripts needed to mock complex multi-axis)</p>
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:1.5rem;">
                        <div class="card">
                            <div class="card-header">
                                <h3 style="font-size:1rem; margin:0;">SDG Impact Metrics</h3>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:1rem;">
                                <!-- SDG 4 -->
                                <div style="display:flex; gap:1rem; align-items:center;">
                                    <div style="width:48px; height:48px; background:#C5192D; color:white; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.25rem;">4</div>
                                    <div style="flex:1;">
                                        <div style="font-size:0.875rem; font-weight:600;">Quality Education</div>
                                        <div style="height:6px; background-color:var(--border-color); border-radius:3px; margin:0.25rem 0;">
                                            <div style="height:100%; width:92%; background-color:#C5192D; border-radius:3px;"></div>
                                        </div>
                                    </div>
                                    <span style="font-weight:600; font-size:0.875rem;">92% Target</span>
                                </div>
                                
                                <!-- SDG 10 -->
                                <div style="display:flex; gap:1rem; align-items:center;">
                                    <div style="width:48px; height:48px; background:#DD1367; color:white; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.25rem;">10</div>
                                    <div style="flex:1;">
                                        <div style="font-size:0.875rem; font-weight:600;">Reduced Inequalities</div>
                                        <div style="height:6px; background-color:var(--border-color); border-radius:3px; margin:0.25rem 0;">
                                            <div style="height:100%; width:78%; background-color:#DD1367; border-radius:3px;"></div>
                                        </div>
                                    </div>
                                    <span style="font-weight:600; font-size:0.875rem;">78% Target</span>
                                </div>

                                <!-- SDG 1 -->
                                <div style="display:flex; gap:1rem; align-items:center;">
                                    <div style="width:48px; height:48px; background:#E5243B; color:white; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.25rem;">1</div>
                                    <div style="flex:1;">
                                        <div style="font-size:0.875rem; font-weight:600;">No Poverty (via scholarships)</div>
                                        <div style="height:6px; background-color:var(--border-color); border-radius:3px; margin:0.25rem 0;">
                                            <div style="height:100%; width:45%; background-color:#E5243B; border-radius:3px;"></div>
                                        </div>
                                    </div>
                                    <span style="font-weight:600; font-size:0.875rem;">45% Target</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="card bg-surface-alt">
                            <h3 style="font-size:1rem; margin-top:0; margin-bottom:1rem;">Performance Rankings</h3>
                            <ul style="font-size:0.875rem; margin:0; padding:0; display:flex; flex-direction:column; gap:0.5rem; list-style:none;">
                                <li style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">
                                    <span>1. Govt Hr Sec School, Madurai</span><span class="text-success"><i class="ph ph-caret-up"></i></span>
                                </li>
                                <li style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">
                                    <span>2. Govt High School, Theni</span><span class="text-muted"><i class="ph ph-minus"></i></span>
                                </li>
                                <li style="display:flex; justify-content:space-between;">
                                    <span>3. Govt Hr Sec School, Sivaganga</span><span class="text-danger"><i class="ph ph-caret-down"></i></span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;
    }
};
