export const SKILL_CATEGORIES = {
    coreCS: ["DSA", "OOP", "DBMS", "OS", "Networks"],
    languages: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go"],
    web: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
    data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
    cloud: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
    testing: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"],
    other: []
};

export function analyzeJD(company, role, jdText) {
    const text = (jdText + " " + role).toLowerCase();

    let extractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };
    let categoryCount = 0;

    // 1) Extract skills
    for (const [category, skills] of Object.entries(SKILL_CATEGORIES)) {
        if (category === 'other') continue;
        const found = skills.filter(skill => text.includes(skill.toLowerCase()));
        if (found.length > 0) {
            extractedSkills[category] = found;
            categoryCount++;
        }
    }

    if (categoryCount === 0) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    // 2) Company Intel Heuristics
    const enterpriseKeywords = [
        "amazon", "google", "microsoft", "meta", "facebook", "apple", "netflix",
        "tcs", "infosys", "wipro", "hcl", "cognizant", "tech mahindra", "ibm",
        "oracle", "cisco", "intel", "amd", "nvidia", "salesforce", "adobe",
        "sap", "deloitte", "accenture", "capgemini", "ey", "pwc", "kpmg",
        "jpmorgan", "goldman sachs", "morgan stanley", "samsung", "sony"
    ];

    const cName = company.toLowerCase().trim();
    let companySize = "Startup (<200)";
    let companySizeCategory = "Startup";
    if (cName) {
        if (enterpriseKeywords.some(kw => cName.includes(kw))) {
            companySize = "Enterprise (2000+)";
            companySizeCategory = "Enterprise";
        } else if (cName.includes("bank") || cName.length > 15) {
            // Very fuzzy crude heuristic just to have some mid-size hits if it's long or a bank
            companySize = "Mid-size (200-2000)";
            companySizeCategory = "Mid-size";
        }
    }

    let industry = "Technology Services";
    if (cName.includes("bank") || cName.includes("fin") || cName.includes("capital")) industry = "FinTech / Banking";
    if (cName.includes("health") || cName.includes("care") || cName.includes("med")) industry = "Healthcare Tech";
    if (cName.includes("edu") || cName.includes("learn") || cName.includes("teach")) industry = "EdTech";
    if (cName.includes("auto") || cName.includes("motor")) industry = "Automotive Tech";

    let hiringFocus = companySizeCategory === "Enterprise"
        ? "Structured DSA + Core CS Fundamentals + Behavioral"
        : "Practical Problem Solving + Tech Stack Depth + Culture Fit";

    const companyIntel = {
        name: company || "Unknown Company",
        industry,
        size: companySize,
        category: companySizeCategory,
        hiringFocus
    };

    // 3) Readiness score
    let score = 35;
    score += Math.min(categoryCount * 5, 30);
    if (company.trim().length > 0) score += 10;
    if (role.trim().length > 0) score += 10;
    if (jdText.length > 800) score += 10;
    score = Math.min(score, 100);

    // 2B) Dynamic Round Mapping
    const hasDsa = text.includes("dsa") || categoryCount > 0;
    const hasDb = text.includes("sql") || text.includes("dbms");
    const hasWeb = extractedSkills.web.length > 0;
    const hasCloud = extractedSkills.cloud.length > 0;

    // We keep the checklist object for backward compatibility and text export
    let checklist = [];
    let roundMapping = [];

    if (companySizeCategory === "Enterprise") {
        checklist = [
            {
                roundTitle: "Round 1: Online Assessment", items: [
                    "Quantitative Aptitude & Logical Reasoning",
                    "Verbal Ability",
                    "Basic Coding (Arrays/Strings)"
                ]
            },
            {
                roundTitle: "Round 2: Technical (DSA + Core CS)", items: [
                    ...(hasDsa ? ["Advanced Data Structures (Trees/Graphs)", "Dynamic Programming"] : ["Data Structures Basics"]),
                    "OS concepts (Threads, Deadlocks)",
                    "DBMS (Normalization, ACID properties)",
                    "OOP Principles"
                ]
            },
            {
                roundTitle: "Round 3: Tech + Projects", items: [
                    "Deep dive into resume projects",
                    "System Design Basics (Scaling, DB choice)",
                    ...(hasWeb ? ["Web Architecture & API design"] : []),
                ]
            },
            {
                roundTitle: "Round 4: HR / Behavioral", items: [
                    "STAR method for behavioral questions",
                    "Company core values and culture fit"
                ]
            }
        ];
        roundMapping = [
            { roundTitle: "Round 1: Online Assessment", whyItMatters: "Filters out candidates based on raw problem-solving speed and basic aptitude.", focusAreas: checklist[0].items },
            { roundTitle: "Round 2: Technical (DSA + Core CS)", whyItMatters: "Tests your fundamental computer science knowledge and ability to write optimal code.", focusAreas: checklist[1].items },
            { roundTitle: "Round 3: Tech + Projects", whyItMatters: "Evaluates your practical experience, system design thinking, and how you apply technology.", focusAreas: checklist[2].items },
            { roundTitle: "Round 4: HR / Behavioral", whyItMatters: "Assesses communication skills, culture fit, and long-term potential.", focusAreas: checklist[3].items }
        ];
    } else {
        // Startup or Mid-size flow
        checklist = [
            {
                roundTitle: "Round 1: Practical Coding / Take-home", items: [
                    "Build a small feature or fix a bug",
                    "Write clean, modular code",
                    ...(hasWeb ? ["Framework-specific practical test (e.g. React component)"] : ["API development test"])
                ]
            },
            {
                roundTitle: "Round 2: System Discussion & Stack", items: [
                    "Code review of the Round 1 assignment",
                    "Deep dive into your primary stack",
                    ...(hasDb ? ["Database schema design for a specific use case"] : []),
                    ...(hasCloud ? ["Deployment and DevOps discussions"] : [])
                ]
            },
            {
                roundTitle: "Round 3: Culture Fit / Founder Round", items: [
                    "Discussing startup mindset and adaptability",
                    "Impact of your past work",
                    "Aligning with the company mission"
                ]
            }
        ];
        roundMapping = [
            { roundTitle: "Round 1: Practical Coding", whyItMatters: "Startups care more about what you can build today rather than theoretical knowledge.", focusAreas: checklist[0].items },
            { roundTitle: "Round 2: System Discussion", whyItMatters: "Tests your depth in the specific technologies the startup uses and your architectural tradeoffs.", focusAreas: checklist[1].items },
            { roundTitle: "Round 3: Culture Fit", whyItMatters: "Ensures you can thrive in a fast-paced, sometimes ambiguous environment.", focusAreas: checklist[2].items }
        ];
    }

    // 2C) 7-day plan
    const plan7Days = [
        { day: "Day 1-2", focus: "Basics + Core CS", tasks: ["Revise OOP, DBMS, OS, Networks.", extractedSkills.data.length > 0 ? "Heavy focus on SQL." : ""] },
        { day: "Day 3-4", focus: "DSA + Coding Practice", tasks: ["Solve top 50 interview coding problems.", hasDsa ? "Focus on DP & Graphs." : "Focus on Arrays & Strings."] },
        { day: "Day 5", focus: "Project + Resume Alignment", tasks: ["Align your projects to the JD.", "Practice explaining your logic."] },
        { day: "Day 6", focus: "Mock Interview & Tech", tasks: ["Mock interviews focusing on core skills", hasWeb ? "Web framework questions." : "Core logic."] },
        { day: "Day 7", focus: "Revision + Weak Areas", tasks: ["Go over all notes.", "Do light behavioral practice."] }
    ];

    // 2D) 10 likely interview questions
    const qBank = [];
    if (extractedSkills.coreCS.includes("OOP")) qBank.push("Explain the 4 pillars of OOP with real-world examples.");
    if (extractedSkills.coreCS.includes("DBMS")) qBank.push("What is normalization? Explain 1NF, 2NF, 3NF.");
    if (extractedSkills.coreCS.includes("DSA")) qBank.push("How would you optimize search in sorted data?");
    if (extractedSkills.languages.includes("Java")) qBank.push("Explain the internal working of HashMap in Java.");
    if (extractedSkills.languages.includes("Python")) qBank.push("What are decorators, and how do they work in Python?");
    if (extractedSkills.languages.includes("JavaScript") || extractedSkills.languages.includes("TypeScript")) qBank.push("Explain event loop, promises, and async/await in JS.");
    if (extractedSkills.web.includes("React")) qBank.push("Explain state management options and useEffect hook lifecycle.");
    if (extractedSkills.web.includes("Node.js")) qBank.push("How does Node.js handle concurrency despite being single-threaded?");
    if (extractedSkills.data.includes("SQL")) qBank.push("Explain indexing and when it helps vs hurts performance.");
    if (extractedSkills.cloud.includes("Docker")) qBank.push("What is the difference between a container and a virtual machine?");

    const genericQs = [
        "Describe the most challenging bug you've fixed.",
        "Walk me through your most complex project.",
        "How do you handle disagreements on technical decisions?",
        "Explain what happens when you type a URL into the browser.",
        "What is your approach to writing unit tests?",
        "How do you optimize an application that is running slow?",
        "What metrics do you track to ensure application health?",
        "Tell me about a time you had to learn a new technology quickly.",
        "How do you ensure your code is secure?",
        "Describe your experience with code reviews."
    ];

    let questions = [...qBank];
    for (let g of genericQs) {
        if (questions.length >= 10) break;
        questions.push(g);
    }

    // 1) Set default confidence map (Need practice)
    const skillConfidenceMap = {};
    for (const skills of Object.values(extractedSkills)) {
        for (const skill of skills) {
            skillConfidenceMap[skill] = "practice";
        }
    }

    const now = new Date().toISOString();
    return {
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
        company,
        role,
        jdText,
        companyIntel,
        extractedSkills,
        skillConfidenceMap,
        baseScore: score,
        finalScore: score,
        plan7Days,
        checklist,
        roundMapping,
        questions
    };
}

export function updateHistoryEntry(updatedResult) {
    const history = getHistory();
    const idx = history.findIndex(h => h.id === updatedResult.id);
    if (idx !== -1) {
        history[idx] = updatedResult;
        localStorage.setItem('placement_history', JSON.stringify(history));
    }
}

export function saveToHistory(result) {
    const history = getHistory();
    history.unshift(result);
    localStorage.setItem('placement_history', JSON.stringify(history));
}

export function getHistory() {
    const str = localStorage.getItem('placement_history');
    if (!str) return [];
    try {
        return JSON.parse(str);
    } catch (e) {
        return [];
    }
}
