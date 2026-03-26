window.VidaiComponents = window.VidaiComponents || {};

window.VidaiComponents['donor-report'] = {
    render(container) {
        let html = `
            <div class="fade-in" style="display:flex; flex-direction:column; gap:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h2 style="margin:0; font-size:1.5rem;" data-i18n="nav_repo">Donor Impact Report</h2>
                        <p class="text-muted" style="margin-top:0.25rem;">Generate and schedule professional branded impact statements.</p>
                    </div>
                </div>

                <div class="grid-dashboard">
                    <!-- Configuration Form -->
                    <div class="card">
                        <div class="card-header">
                            <h3 style="font-size:1rem; margin:0;"><i class="ph ph-sliders"></i> Report Builder</h3>
                        </div>
                        
                        <div class="form-group">
                            <label>Date Range</label>
                            <select id="report-date">
                                <option value="Oct 2023">This Month (October 2023)</option>
                                <option value="Q3 2023">Last Quarter (Q3 2023)</option>
                                <option value="YTD 2023">Year to Date (2023)</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Language Preset</label>
                            <div style="display:flex; gap:1rem;">
                                <label style="font-weight:400; display:flex; gap:0.5rem; align-items:center;">
                                    <input type="radio" name="repolang" value="en" checked> English
                                </label>
                                <label style="font-weight:400; display:flex; gap:0.5rem; align-items:center;">
                                    <input type="radio" name="repolang" value="ta"> Tamil
                                </label>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Include Metrics</label>
                            <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:0.5rem; font-size:0.875rem;">
                                <label><input class="metric-checkbox" type="checkbox" checked> Attendance Improvement Stats</label>
                                <label><input class="metric-checkbox" type="checkbox" checked> Scholarships Matched & Secured</label>
                                <label><input class="metric-checkbox" type="checkbox" checked> Dropouts Prevented (Kanban Data)</label>
                            </div>
                        </div>

                        <div style="display:flex; gap:1rem; margin-top:2rem;">
                            <button id="export-pdf-btn" class="btn btn-primary" style="flex:1;"><i class="ph ph-file-pdf"></i> Generate PDF</button>
                            <button id="schedule-btn" class="btn btn-secondary"><i class="ph ph-clock"></i> Schedule Monthly</button>
                        </div>
                    </div>

                    <!-- Preview -->
                    <div class="card" style="background:#f0f0f0; border-radius:0;">
                        <div class="card-header" style="justify-content:center; border-bottom:1px solid #ccc; padding-bottom:1rem; margin-bottom:1.5rem;">
                            <h3 style="font-size:0.875rem; text-transform:uppercase; letter-spacing:1px; color:#666;">Document Preview</h3>
                        </div>
                        
                        <div id="print-area" style="background:white; padding:2rem; box-shadow:0 10px 25px rgba(0,0,0,0.1); max-width:400px; margin:0 auto; font-family:'Inter', sans-serif;">
                            <div class="header-row" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:2rem; border-bottom:2px solid #B85042; padding-bottom:1rem;">
                                <div style="color:#B85042; font-weight:700; font-size:1.5rem;">Vidai</div>
                                <div style="text-align:right;">
                                    <div style="font-size:0.75rem; font-weight:600; text-transform:uppercase; color:#888;">Nammadhu Palli</div>
                                    <div style="font-size:0.75rem; color:#888;">Impact Report • <span id="preview-date-str">Oct '23</span></div>
                                </div>
                            </div>
                            
                            <h1 id="preview-title" style="font-size:1.25rem; color:#333; margin-bottom:1rem;">Executive Summary</h1>
                            <p id="preview-desc" style="font-size:0.6rem; color:#555; line-height:1.6; margin-bottom:1.5rem;">
                                This month, the Vidai Coordinator network successfully engaged thousands of students. Attendance rates across 49 schools stabilized at 82.4%. Through early intervention, 42 high-risk students were retained in the education system.
                            </p>
                            
                            <div class="preview-outcomes" style="background:rgba(184,80,66,0.1); border-left:3px solid #B85042; padding:0.75rem; margin-bottom:1rem;">
                                <p id="preview-outcomes" style="font-size:0.6rem; font-weight:600; color:#913a2f; margin:0;">
                                    12 students were moved from High Risk to Low Risk.<br>3 students received the Agaram scholarship.<br>2 students secured safe hostel placements.
                                </p>
                            </div>

                            <div style="height:100px; background:#f5f5f5; border:1px dashed #ccc; display:flex; align-items:center; justify-content:center; color:#999; font-size:0.7rem;">
                                [ Chart Graphic Pre-rendered ]
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;

        // Dynamic State Binders
        const dateSelect = container.querySelector('#report-date');
        const previewDateStr = container.querySelector('#preview-date-str');
        dateSelect.addEventListener('change', (e) => {
            previewDateStr.textContent = e.target.value;
        });

        const radios = container.querySelectorAll('input[name="repolang"]');
        const previewTitle = container.querySelector('#preview-title');
        const previewDesc = container.querySelector('#preview-desc');
        const previewOutcomes = container.querySelector('#preview-outcomes');

        const texts = {
            en: {
                title: "Executive Summary",
                desc: "This month, the Vidai Coordinator network successfully engaged thousands of students. Attendance rates across 49 schools stabilized at 82.4%. Through early intervention, 42 high-risk students were retained in the education system.",
                outcomes: "12 students were moved from High Risk to Low Risk.<br>3 students received the Agaram scholarship.<br>2 students secured safe hostel placements."
            },
            ta: {
                title: "செயல்பாட்டு சுருக்கம்",
                desc: "இந்த மாதம், விடை ஒருங்கிணைப்பாளர் வலையமைப்பு ஆயிரக்கணக்கான மாணவர்களை வெற்றிகரமாக ஈடுபடுத்தியுள்ளது. 49 பள்ளிகளில் வருகை வீதம் 82.4% ஆக நிலையாக உள்ளது. ஆரம்பகால தலையீட்டின் மூலம், 42 அதிக ஆபத்துள்ள மாணவர்கள் கல்வி அமைப்பில் தக்கவைக்கப்பட்டுள்ளனர்.",
                outcomes: "12 மாணவர்கள் அதிக ஆபத்திலிருந்து குறைந்த ஆபத்து நிலைக்கு மாற்றப்பட்டனர்.<br>3 மாணவர்கள் அகரம் உதவித்தொகை பெற்றனர்.<br>2 மாணவர்களுக்கு பாதுகாப்பான விடுதி வசதி பாதுகாக்கப்பட்டது."
            }
        };

        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                const t = texts[e.target.value];
                previewTitle.innerHTML = t.title;
                previewDesc.innerHTML = t.desc;
                previewOutcomes.innerHTML = t.outcomes;
            });
        });

        container.querySelectorAll('.metric-checkbox').forEach(cb => {
            cb.addEventListener('change', () => {
                if(window.App && window.App.showToast) {
                    window.App.showToast("Preview metrics updated based on configuration", "success");
                }
            });
        });

        container.querySelector('#schedule-btn').addEventListener('click', () => {
             if(window.App && window.App.showToast) {
                 window.App.showToast("Monthly PDF digest successfully scheduled.", "success");
             }
        });

        // PDF Exporter using Hidden Iframe
        container.querySelector('#export-pdf-btn').addEventListener('click', () => {
            const printContent = document.getElementById('print-area').innerHTML;
            const reportDate = document.getElementById('report-date').value;
            const filename = `Vidai_Impact_Report_${reportDate.replace(/\s+/g, '_')}`;

            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            document.body.appendChild(iframe);
            
            iframe.contentDocument.write(`
                <html>
                <head>
                    <title>${filename}</title>
                    <style>
                        body { font-family: 'Inter', sans-serif; color: #333; }
                        * { box-sizing: border-box; }
                        .header-row { display: flex; justify-content: space-between; border-bottom: 2px solid #B85042; padding-bottom: 1rem; margin-bottom: 2rem; }
                        h1 { font-size: 1.5rem; margin-bottom: 1rem; color: #333; }
                        p { font-size: 0.9rem; color: #555; line-height: 1.6; }
                        .preview-outcomes { background: #fdf3f2; border-left: 4px solid #B85042; padding: 1rem; margin-bottom: 1.5rem; }
                        .preview-outcomes p { color: #913a2f; font-weight: 600; font-size: 0.9rem; margin: 0; }
                    </style>
                </head>
                <body>
                    <div style="max-width: 800px; margin: 0 auto; padding: 2rem;">
                        ${printContent}
                    </div>
                    <script>
                        window.onload = function() {
                            setTimeout(function() {
                                window.print();
                            }, 250);
                        };
                    </script>
                </body>
                </html>
            `);
            iframe.contentDocument.close();

            // Cleanup after print dialog closes
            setTimeout(() => {
                document.body.removeChild(iframe);
            }, 5000);
        });
    }
};
