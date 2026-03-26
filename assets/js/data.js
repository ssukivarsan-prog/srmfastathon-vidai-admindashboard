/**
 * Vidai Dashboard - Simulated Backend Data API
 * Generates robust deterministic data that responds to date filters.
 */

const VidaiAPI = (function() {
    const districts = ['Madurai', 'Virudhunagar', 'Sivaganga', 'Ramanathapuram', 'Theni', 'Dindigul'];
    
    // Simple deterministic random generator based on a seed string
    const seededRandom = (seedStr) => {
        let h = 0;
        for (let i = 0; i < seedStr.length; i++) {
            h = Math.imul(31, h) + seedStr.charCodeAt(i) | 0;
        }
        return function() {
            h = Math.imul(h ^ (h >>> 15), 1 | h);
            h ^= h + Math.imul(h ^ (h >>> 7), 61 | h);
            return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
        };
    };

    // Shared base data generated using fixed seed
    const rBase = seededRandom("vidai_base_v1");
    
    const schools = Array.from({ length: 49 }).map((_, i) => ({
        id: `SCH${String(i + 1).padStart(3, '0')}`,
        name: `Govt Hr Sec School, Village ${i+1}`,
        district: districts[i % districts.length],
        block: `Block ${i % 10}`,
        totalStudents: 150 + Math.floor(rBase() * 300)
    }));

    const maleNames = ['Karthik', 'Muthu', 'Arun', 'Vignesh', 'Suresh', 'Dinesh', 'Sathish', 'Surya', 'Manoj', 'Balaji', 'Ramesh', 'Vijay'];
    const femaleNames = ['Priya', 'Sowmya', 'Deepa', 'Anitha', 'Kavitha', 'Meena', 'Revathi', 'Lakshmi', 'Divya', 'Gayathri', 'Swathi', 'Shruthi'];
    const lastInitials = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    const students = Array.from({ length: 150 }).map((_, i) => {
        const school = schools[Math.floor(rBase() * schools.length)];
        const gender = (rBase() > 0.5) ? 'Male' : 'Female';
        const nameList = gender === 'Male' ? maleNames : femaleNames;
        const firstName = nameList[Math.floor(rBase() * nameList.length)];
        const fullName = `${firstName} ${lastInitials[Math.floor(rBase() * 26)]}.`;
        const riskScore = rBase();
        let riskLevel = 'LOW';
        let riskReasons = [];
        if (riskScore > 0.85) { riskLevel = 'HIGH'; riskReasons.push(rBase() > 0.5 ? 'Economic Hardship' : 'Child Labour'); }
        else if (riskScore > 0.6) { riskLevel = 'MEDIUM'; riskReasons.push('Distance to School'); }

        const wealthOptions = ['BPL', 'Low Income', 'Middle Income'];
        const talentOptions = ['Dance', 'Swimming', 'Cinema/Acting', 'Drawing', 'Storytelling', 'Sports', 'Mathematics'];
        
        // Ensure some reliable cross-section of BPL and talents
        let wealthStatus = wealthOptions[Math.floor(rBase() * wealthOptions.length)];
        let primaryTalent = talentOptions[Math.floor(rBase() * talentOptions.length)];

        return {
            id: `STU${String(i + 1).padStart(4, '0')}`,
            name: fullName,
            schoolId: school.id,
            schoolName: school.name,
            district: school.district,
            gender: gender,
            currentClass: 6 + Math.floor(rBase() * 5), // 6 to 10
            baseAttendance: 60 + Math.floor(rBase() * 40),
            baseSkill: 40 + Math.floor(rBase() * 50),
            riskLevel: riskLevel,
            riskReasons: riskReasons,
            guardian: `Guardian ${i}`,
            phone: '+91 9' + Math.floor(100000000 + rBase() * 900000000),
            wealthStatus: wealthStatus,
            talents: [primaryTalent]
        };
    });

    const fellows = Array.from({ length: 50 }).map((_, i) => {
        const gender = (i % 2 === 0) ? 'Male' : 'Female';
        const nameList = gender === 'Male' ? maleNames : femaleNames;
        const firstName = nameList[(Math.floor(rBase() * 100) + i) % nameList.length];
        return {
            id: `FEL${String(i + 1).padStart(3, '0')}`,
            name: `${firstName} ${lastInitials[i % 26]}.`,
            schoolId: schools[i % schools.length].id,
        district: schools[i % schools.length].district,
        phone: '+91 9' + Math.floor(100000000 + rBase() * 900000000),
        status: rBase() > 0.1 ? 'Active' : 'Inactive',
        rating: 3 + rBase() * 2
        };
    });

    // Dynamic fetchers based on date
    return {
        // Expose static base data if needed
        schools, 
        fellows,

        // Dynamic API methods
        getStudents(options = {}) {
            let res = [...students];
            if(options.riskLevel) res = res.filter(s => s.riskLevel === options.riskLevel);
            if(options.schoolId) res = res.filter(s => s.schoolId === options.schoolId);
            return res;
        },

        getAttendanceStats(dateStr = new Date().toISOString().split('T')[0]) {
            // Use date to seed random fluctuations
            const rng = seededRandom("attendance_" + dateStr);
            
            // Generate some random leaders for this date
        const leaders = [
            { name: `${maleNames[Math.floor(rng()*maleNames.length)]} ${lastInitials[Math.floor(rng()*26)]}.`, district: districts[Math.floor(rng()*districts.length)], streak: 100 + Math.floor(rng()*40) },
            { name: `${femaleNames[Math.floor(rng()*femaleNames.length)]} ${lastInitials[Math.floor(rng()*26)]}.`, district: districts[Math.floor(rng()*districts.length)], streak: 80 + Math.floor(rng()*20) },
            { name: `${rng()>0.5?maleNames[1]:femaleNames[1]} ${lastInitials[Math.floor(rng()*26)]}.`, district: districts[Math.floor(rng()*districts.length)], streak: 60 + Math.floor(rng()*20) }
        ];

            const alerts = [
                { schoolName: `Govt Hr Sec School, ${districts[Math.floor(rng() * districts.length)]}`, drop: 10 + Math.floor(rng() * 15) }
            ];

            return {
                totalPresent: 15000 + Math.floor(rng() * 4000),
                percentage: (75 + rng() * 20).toFixed(1),
                chronicAbsentees: 200 + Math.floor(rng() * 300),
                activeStreaks: 1000 + Math.floor(rng() * 500),
                leaders: leaders.sort((a,b) => b.streak - a.streak),
                alerts: alerts,
                chartData: [70 + rng()*20, 70 + rng()*20, 70 + rng()*20, 70 + rng()*20]
            };
        },

        getDashboardStats(dateStr = new Date().toISOString().split('T')[0]) {
            const rng = seededRandom("dashboard_" + dateStr);
            return {
                totalStudents: schools.reduce((acc, s) => acc + s.totalStudents, 0),
                activeFellows: fellows.filter(f => f.status === 'Active').length,
                attendanceToday: (75 + rng() * 20).toFixed(1),
                atRisk: {
                    high: students.filter(s => s.riskLevel === 'HIGH').length,
                    medium: students.filter(s => s.riskLevel === 'MEDIUM').length
                },
                feed: Array.from({ length: 8 }).map((_, i) => ({
                    fellowName: fellows[Math.floor(rng() * fellows.length)].name,
                    action: ['logged attendance', 'conducted Number Cricket', 'flagged student', 'updated profile'][Math.floor(rng() * 4)],
                    time: `${Math.floor(rng() * 59) + 1} mins ago`
                })),
                chartData: Array.from({length:6}).map(() => 70 + rng() * 25)
            };
        }
    };
})();

// Provide legacy mapping so current un-refactored components don't crash in between refactoring
window.VidaiData = {
    schools: VidaiAPI.schools,
    fellows: VidaiAPI.fellows,
    dashboardStats: VidaiAPI.getDashboardStats(),
    activityFeed: VidaiAPI.getDashboardStats().feed
};
window.VidaiAPI = VidaiAPI;
