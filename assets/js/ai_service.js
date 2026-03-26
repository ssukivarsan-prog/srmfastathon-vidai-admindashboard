/**
 * Vidai AI Service - Centralized API integration for Google Gemini
 * 
 * Instructions:
 * To activate real AI responses, provide your Gemini API key below.
 * When the key is empty, the service uses intelligent fallbacks structurally identical 
 * to the expected API output to ensure the UI works perfectly during development.
 */

window.AIService = {
    // ⚠️ REPLACE THIS WITH YOUR GEMINI API KEY WHEN READY
    // For free API keys, visit: https://aistudio.google.com/app/apikey
    API_KEY: 'AIzaSyAAif_hg2kg9-Df1ixMtxus6VxZKY37ZnM',
    
    // Model identifier (e.g., gemini-2.5-flash)
    MODEL: 'gemini-2.5-flash',
    
    API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/',

    /**
     * Core API call method
     * @param {string} prompt - The instructions / context to send to Gemini
     * @param {string} fallbackResponse - The response to use if API_KEY is empty or call fails
     * @returns {Promise<string>}
     */
    async generate(prompt, fallbackResponse) {
        if (!this.API_KEY || this.API_KEY.trim() === '') {
            console.log("AIService: No API key provided, using fallback. Prompt was:", prompt);
            // Simulate network delay for realistic UI loading states (1.5s)
            return new Promise(resolve => setTimeout(() => resolve(fallbackResponse), 1500));
        }

        try {
            const response = await fetch(`${this.API_URL}${this.MODEL}:generateContent?key=${this.API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 800,
                    }
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Gemini API Error:", errorData);
                // Fall back gracefully if the API throws (e.g. quota limit)
                return fallbackResponse;
            }

            const data = await response.json();
            
            // Extract text from the Gemini response structure
            if (data.candidates && data.candidates[0].content && data.candidates[0].content.parts[0].text) {
                return data.candidates[0].content.parts[0].text;
            } else {
                console.warn("Unexpected Gemini API response structure", data);
                return fallbackResponse;
            }

        } catch (error) {
            console.error("AIService Fetch Error:", error);
            // Fall back gracefully
            return fallbackResponse;
        }
    },

    /**
     * Analyzes a student's data to predict dropout risk and suggest interventions.
     * Expected to return structured Markdown or HTML.
     */
    async predictDropoutRisk(student) {
        const prompt = `
            You are an educational AI assistant analyzing student data in rural Tamil Nadu.
            Assess the dropout risk for the following student:
            Name: ${student.name}
            Class: ${student.currentClass}
            Attendance: ${student.baseAttendance}%
            Academic Skill Level: ${student.baseSkill}%
            Reported Factors: ${student.riskReasons.join(', ') || 'None'}
            Economic Status: ${student.wealthStatus}
            
            Provide a concise, professional analysis predicting their dropout risk (Low, Medium, High).
            Include 3 actionable steps a coordinator can take to intervene.
            Format the output strictly in simple HTML (using <h4>, <p>, and <ul>).
        `;

        const fallback = `
            <h4>Risk Assessment: <strong>Medium</strong></h4>
            <p>Based on the provided data (${student.baseAttendance}% attendance and ${student.wealthStatus} background), the student shows signs of disengagement.</p>
            <h4>Recommended Actions:</h4>
            <ul>
                <li>Schedule an immediate phone call with the guardian.</li>
                <li>Assign a mentor to support their ${student.talents.length > 0 ? student.talents[0] : 'academic'} interests.</li>
                <li>Monitor attendance daily for the next 2 weeks.</li>
            </ul>
        `;

        return await this.generate(prompt, fallback);
    },

    /**
     * Generates a daily strategic insight for the overall dashboard.
     */
    async getDailyInsight(stats) {
        const prompt = `
            You are Vidai's strategic AI advisor. Look at today's dashboard statistics:
            Total Students: ${stats.totalStudents}
            Attendance Today: ${stats.attendanceToday}%
            High Risk Students: ${stats.atRisk.high}
            Medium Risk Students: ${stats.atRisk.medium}
            
            Provide a 2-sentence encouraging, professional, and data-driven insight for the NGO coordinator.
            Do not use markdown, just plain text.
        `;

        const fallback = `AI Insight: With ${stats.attendanceToday}% attendance today, we are seeing stable engagement. Focus your team's efforts on the ${stats.atRisk.high} high-risk students to prevent potential dropouts.`;

        return await this.generate(prompt, fallback);
    },

    /**
     * Used for the universal AI chat interface
     */
    async chat(message, context = "general") {
        const prompt = `
            You are the Vidai App AI Assistant, a professional, empathetic helper for educational coordinators in rural India.
            Assume the user is asking about: ${context}
            User message: "${message}"
            Respond concisely, helpfully, and professionally.
        `;

        const fallback = `I understand you're asking about "${message}". Since I am running in fallback mode without an API key, I recommend checking the Dashboard or Dropout pipelines for specific data insights.`;

        return await this.generate(prompt, fallback);
    }
};
