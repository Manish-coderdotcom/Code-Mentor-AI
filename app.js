/* ==========================================================================
   CODE MENTOR AI - CORE APPLICATION LOGIC
   ========================================================================== */

// --- VIEW NAVIGATION ---
function switchView(viewId) {
    // Update active nav button
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find matching nav button
    const targetNav = document.getElementById(`btn-nav-${viewId}`);
    if (targetNav) targetNav.classList.add('active');

    // Update active view section
    document.querySelectorAll('.view-section').forEach(view => {
        view.classList.remove('active');
    });
    const targetView = document.getElementById(`${viewId}-view`);
    if (targetView) targetView.classList.add('active');

    // Update Top bar titles
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    
    if (viewId === 'dashboard') {
        pageTitle.innerText = "Dashboard Overview";
        pageSubtitle.innerText = "Real-time psychometrics and code quality metrics.";
        updateSkillTree();
    } else if (viewId === 'test') {
        pageTitle.innerText = "Adaptive Coding Assessment";
        pageSubtitle.innerText = "Item Response Theory (IRT) calibrated testing environment.";
        initAdaptiveTest();
    } else if (viewId === 'analyzer') {
        pageTitle.innerText = "AI Code Diagnostic Workspace";
        pageSubtitle.innerText = "Static analysis scanner and automated learning roadmap.";
        updateLineNumbers();
    } else if (viewId === 'simulator') {
        pageTitle.innerText = "Simulation & Validation Lab";
        pageSubtitle.innerText = "Large-scale virtual coder cohorts and reliability calibration.";
        initSimulatorCharts();
    }
}

// Helper to update range sliders value display
function updateSliderVal(sliderId, labelId) {
    const slider = document.getElementById(sliderId);
    const label = document.getElementById(labelId);
    if (slider && label) {
        label.innerText = slider.value;
    }
}

// --- QUESTION BANK DATA ---
// Calibrated psychometric parameters for 20 coding items
// a = discrimination (how well it separates high vs low ability, 0.5 to 2.5)
// b = difficulty (easier items negative, harder positive, -2.5 to 2.5)
// c = guessing probability (probability of guessing correct, 0.25 for 4 choices)
const questionBank = [
    {
        id: 1,
        category: "DATA STRUCTURES",
        title: "What is the worst-case time complexity of inserting an element into a balanced binary search tree (like an AVL tree)?",
        options: [
            "O(1)",
            "O(log N)",
            "O(N)",
            "O(N log N)"
        ],
        correctIndex: 1,
        a: 1.8, b: -1.0, c: 0.25
    },
    {
        id: 2,
        category: "MEMORY MANAGEMENT",
        title: "In C++, what is the primary consequence of allocating memory on the heap with 'new' and failing to call 'delete'?",
        options: [
            "Segmentation Fault immediately upon function exit",
            "A memory leak where allocated bytes remain reserved until program termination",
            "Compilation error: dangling pointer detected",
            "Automatic memory reclamation by the runtime garbage collector"
        ],
        correctIndex: 1,
        a: 1.5, b: -1.5, c: 0.25
    },
    {
        id: 3,
        category: "CONCURRENCY",
        title: "Which condition is NOT one of the Coffman conditions required for a deadlock to occur in concurrent execution?",
        options: [
            "Mutual Exclusion",
            "Hold and Wait",
            "Preemption",
            "Circular Wait"
        ],
        correctIndex: 2,
        a: 1.9, b: 0.8, c: 0.25
    },
    {
        id: 4,
        category: "COMPLEXITY & ALGORITHMS",
        title: "What is the space complexity of a recursive implementation of Depth-First Search (DFS) on a graph with V vertices and E edges, in the worst case?",
        options: [
            "O(V)",
            "O(E)",
            "O(V + E)",
            "O(1)"
        ],
        correctIndex: 0,
        a: 1.6, b: 0.2, c: 0.25
    },
    {
        id: 5,
        category: "DATABASES",
        title: "What represents the main cause of the 'N+1 queries' performance issue in Object-Relational Mapping (ORM) tools?",
        options: [
            "Using N joins in a single SQL statement",
            "Querying the parent entity once, then querying the database separately for child entities of each of the N records",
            "Creating N indices on a database table containing N columns",
            "Executing N transactions concurrently without read committed isolation level"
        ],
        correctIndex: 1,
        a: 2.1, b: 0.5, c: 0.25
    },
    {
        id: 6,
        category: "NETWORKING & ARCHITECTURE",
        title: "In the context of distributed systems, CAP theorem states that a system can guarantee at most two of which three properties?",
        options: [
            "Consistency, Availability, Partition Tolerance",
            "Concurrency, Atomicity, Performance",
            "Caching, Authentication, Portability",
            "Complexity, Accuracy, Predictability"
        ],
        correctIndex: 0,
        a: 1.4, b: -0.8, c: 0.25
    },
    {
        id: 7,
        category: "CONCURRENCY",
        title: "In Go, what occurs if you close a channel that has already been closed?",
        options: [
            "It returns false as a status flag",
            "Nothing, it is a safe operation",
            "A runtime panic occurs",
            "The program blocks indefinitely"
        ],
        correctIndex: 2,
        a: 2.0, b: 1.2, c: 0.25
    },
    {
        id: 8,
        category: "DATA STRUCTURES",
        title: "Which of the following data structures has an O(1) average time complexity for insertion, deletion, and lookup operations?",
        options: [
            "Red-Black Tree",
            "Hash Table",
            "Singly Linked List",
            "Binary Heap"
        ],
        correctIndex: 1,
        a: 1.3, b: -1.8, c: 0.25
    },
    {
        id: 9,
        category: "COMPLEXITY & ALGORITHMS",
        title: "What is the optimal time complexity to find the shortest path between all pairs of nodes in a weighted graph with negative edge weights but no negative cycles?",
        options: [
            "O(V^2) via Dijkstra",
            "O(VE) via Bellman-Ford",
            "O(V^3) via Floyd-Warshall",
            "O(V + E) via Breadth-First Search"
        ],
        correctIndex: 2,
        a: 2.2, b: 1.5, c: 0.25
    },
    {
        id: 10,
        category: "MEMORY MANAGEMENT",
        title: "In Rust, how does the borrow checker ensure memory safety without a garbage collector?",
        options: [
            "It compiles code to run within a lightweight sandbox",
            "It statically enforces ownership, borrowing rules, and lifetimes at compile-time",
            "It translates references into smart pointers that count references at runtime",
            "It automatically moves all variables to heap memory"
        ],
        correctIndex: 1,
        a: 2.4, b: 0.6, c: 0.25
    },
    {
        id: 11,
        category: "DATA STRUCTURES",
        title: "For a Trie (Prefix Tree) containing words of maximum length L, what is the time complexity to search for a word?",
        options: [
            "O(L)",
            "O(N) where N is the number of words",
            "O(log N)",
            "O(L log N)"
        ],
        correctIndex: 0,
        a: 1.7, b: -0.1, c: 0.25
    },
    {
        id: 12,
        category: "COMPLEXITY & ALGORITHMS",
        title: "Which design pattern is best suited for solving the Longest Common Subsequence (LCS) problem?",
        options: [
            "Greedy Algorithm",
            "Divide and Conquer",
            "Dynamic Programming",
            "Backtracking"
        ],
        correctIndex: 2,
        a: 1.5, b: -0.4, c: 0.25
    },
    {
        id: 13,
        category: "CONCURRENCY",
        title: "What is the purpose of the 'Compare-And-Swap' (CAS) CPU instruction in lock-free concurrency?",
        options: [
            "To swap memory contents between two threads",
            "To atomically update a memory location only if it matches an expected value",
            "To verify if a thread holds a mutex",
            "To cache compare instructions for pipelining"
        ],
        correctIndex: 1,
        a: 2.3, b: 1.6, c: 0.25
    },
    {
        id: 14,
        category: "DATABASES",
        title: "In SQL databases, which isolation level prevents dirty reads, non-repeatable reads, and phantom reads?",
        options: [
            "Read Uncommitted",
            "Read Committed",
            "Repeatable Read",
            "Serializable"
        ],
        correctIndex: 3,
        a: 1.8, b: 1.1, c: 0.25
    },
    {
        id: 15,
        category: "MEMORY MANAGEMENT",
        title: "What is a 'dangling pointer' in lower-level programming languages?",
        options: [
            "A pointer that points to a memory address that has been deallocated or freed",
            "A pointer declared but never initialized",
            "A pointer containing a NULL memory address",
            "A pointer that points to a function instead of a variable"
        ],
        correctIndex: 0,
        a: 1.4, b: -1.2, c: 0.25
    },
    {
        id: 16,
        category: "DATA STRUCTURES",
        title: "What is the worst-case lookup time in a Hash Table when a poor hash function maps all keys to the same bucket?",
        options: [
            "O(1)",
            "O(log N)",
            "O(N)",
            "O(N^2)"
        ],
        correctIndex: 2,
        a: 1.6, b: -0.9, c: 0.25
    },
    {
        id: 17,
        category: "COMPLEXITY & ALGORITHMS",
        title: "Which algorithm is optimal for finding the strongly connected components of a directed graph in linear time O(V + E)?",
        options: [
            "Kruskal's Algorithm",
            "Kosaraju's or Tarjan's Algorithm",
            "Prim's Algorithm",
            "Floyd-Warshall Algorithm"
        ],
        correctIndex: 1,
        a: 2.1, b: 1.8, c: 0.25
    },
    {
        id: 18,
        category: "CONCURRENCY",
        title: "What is a primary risk of implementing a 'Spinlock' in systems with a single CPU core?",
        options: [
            "Deadlock due to circular references",
            "Complete CPU starvation of the thread holding the lock, preventing release",
            "Memory corruption due to race conditions",
            "Loss of data consistency in the registers"
        ],
        correctIndex: 1,
        a: 1.9, b: 1.4, c: 0.25
    },
    {
        id: 19,
        category: "DATABASES",
        title: "Which database indexing structure is most optimal for range queries (e.g. WHERE age BETWEEN 20 AND 30)?",
        options: [
            "Hash Index",
            "B-Tree / B+ Tree Index",
            "Inverted Index",
            "Bitmap Index"
        ],
        correctIndex: 1,
        a: 1.7, b: 0.3, c: 0.25
    },
    {
        id: 20,
        category: "COMPLEXITY & ALGORITHMS",
        title: "Which complexity class represents problems whose solutions can be verified in polynomial time, but not necessarily solved in polynomial time?",
        options: [
            "P",
            "NP",
            "NP-Hard",
            "EXP"
        ],
        correctIndex: 1,
        a: 1.9, b: 0.9, c: 0.25
    }
];

// --- IRT ENGINE MATHEMATICS ---

// 3PL probability function
// P(theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
function getProbabilityOfCorrect(theta, a, b, c) {
    const expTerm = Math.exp(-a * (theta - b));
    return c + (1.0 - c) / (1.0 + expTerm);
}

// Bayesian Expected A Posteriori (EAP) Theta Estimator
// Using grid estimation over theta range [-3, 3] with steps of 0.1 (61 points)
class IRT_EAP_Engine {
    constructor() {
        this.thetaGrid = [];
        this.prior = [];
        this.posterior = [];
        
        // Setup Grid
        const minTheta = -3.0;
        const maxTheta = 3.0;
        const steps = 60;
        const stepSize = (maxTheta - minTheta) / steps;
        
        for (let i = 0; i <= steps; i++) {
            const th = minTheta + i * stepSize;
            this.thetaGrid.push(th);
            
            // Standard normal prior: phi(theta)
            const priorVal = Math.exp(-0.5 * th * th) / Math.sqrt(2 * Math.PI);
            this.prior.push(priorVal);
        }
        
        // Normalize prior
        const sumPrior = this.prior.reduce((sum, val) => sum + val, 0);
        this.prior = this.prior.map(val => val / sumPrior);
        
        // Initial posterior is prior
        this.posterior = [...this.prior];
    }
    
    // Update posterior based on a response
    // item: { a, b, c }
    // correct: 0 or 1
    update(item, correct) {
        let sumPost = 0;
        
        for (let j = 0; j < this.thetaGrid.length; j++) {
            const th = this.thetaGrid[j];
            const p = getProbabilityOfCorrect(th, item.a, item.b, item.c);
            const likelihood = correct ? p : (1.0 - p);
            
            this.posterior[j] = this.posterior[j] * likelihood;
            sumPost += this.posterior[j];
        }
        
        // Re-normalize posterior
        if (sumPost > 0) {
            this.posterior = this.posterior.map(val => val / sumPost);
        } else {
            // Reset to uniform/normal prior in case of numerical underflow
            this.posterior = [...this.prior];
        }
    }
    
    // Estimate theta (Mean of posterior)
    getEstimate() {
        let mean = 0;
        for (let j = 0; j < this.thetaGrid.length; j++) {
            mean += this.thetaGrid[j] * this.posterior[j];
        }
        return mean;
    }
    
    // Get Standard Error (SD of posterior)
    getStandardError(mean) {
        let variance = 0;
        for (let j = 0; j < this.thetaGrid.length; j++) {
            const diff = this.thetaGrid[j] - mean;
            variance += diff * diff * this.posterior[j];
        }
        return Math.sqrt(variance);
    }
    
    // Calculate Item Information for a given question at ability theta
    // I(theta) = a^2 * (P(theta) - c)^2 * Q(theta) / ((1 - c)^2 * P(theta))
    getItemInformation(item, theta) {
        const p = getProbabilityOfCorrect(theta, item.a, item.b, item.c);
        const q = 1.0 - p;
        if (p <= 0 || q <= 0) return 0;
        
        const num = item.a * item.a * Math.pow(p - item.c, 2) * q;
        const den = Math.pow(1.0 - item.c, 2) * p;
        return num / den;
    }
}

// --- ADAPTIVE TESTING INTERFACE ENGINE ---

let activeTestEngine = null;
let testHistory = []; // { questionId, correct, thetaBefore, thetaAfter, se }
let testQuestionsAdministered = []; // list of question objects admin'd
let currentQuestionIndex = 0; // 0 to 9
let selectedOptionIndex = null;
let currentQuestion = null;
let liveChart = null;

function initAdaptiveTest() {
    activeTestEngine = new IRT_EAP_Engine();
    testHistory = [{
        step: 0,
        theta: 0.00,
        se: 1.00
    }];
    testQuestionsAdministered = [];
    currentQuestionIndex = 0;
    selectedOptionIndex = null;
    
    // Reset Views
    document.getElementById('test-active-container').style.display = 'flex';
    document.getElementById('test-completed-container').style.display = 'none';
    document.getElementById('submit-answer-btn').classList.add('btn-disabled');
    document.getElementById('submit-answer-btn').disabled = true;

    // Load first question
    currentQuestion = selectNextQuestion();
    renderQuestion(currentQuestion);
    
    // Init Live Chart
    initLiveThetaChart();
    updateLiveMetrics(0.00, 1.00);
}

function selectNextQuestion() {
    const currentTheta = activeTestEngine.getEstimate();
    
    // Filter questions not already administered
    const administeredIds = testQuestionsAdministered.map(q => q.id);
    const availableQuestions = questionBank.filter(q => !administeredIds.includes(q.id));
    
    if (availableQuestions.length === 0) {
        return questionBank[0]; // fallback
    }
    
    // Find question that maximizes Item Information at current theta
    let bestQuestion = availableQuestions[0];
    let maxInfo = -1;
    
    availableQuestions.forEach(q => {
        const info = activeTestEngine.getItemInformation(q, currentTheta);
        if (info > maxInfo) {
            maxInfo = info;
            bestQuestion = q;
        }
    });
    
    return bestQuestion;
}

function renderQuestion(q) {
    if (!q) return;
    
    // Progress
    document.getElementById('test-progress-text').innerText = `Question ${currentQuestionIndex + 1} of 10`;
    
    // Difficulty
    document.getElementById('current-q-difficulty').innerText = q.b.toFixed(2);
    
    // Category & Title
    document.getElementById('current-q-category').innerText = q.category;
    document.getElementById('current-q-title').innerText = q.title;
    
    // Code block if applicable (simulated structure)
    const codeBlock = document.getElementById('current-q-code-container');
    if (q.code) {
        codeBlock.style.display = 'block';
        document.getElementById('current-q-code').innerText = q.code;
    } else {
        codeBlock.style.display = 'none';
    }
    
    // Options
    const optionsContainer = document.getElementById('current-q-options');
    optionsContainer.innerHTML = '';
    
    q.options.forEach((opt, idx) => {
        const item = document.createElement('div');
        item.className = 'option-item';
        item.id = `opt-item-${idx}`;
        item.onclick = () => selectOption(idx);
        
        item.innerHTML = `
            <div class="option-radio">
                <div class="option-radio-dot"></div>
            </div>
            <span>${opt}</span>
        `;
        optionsContainer.appendChild(item);
    });
    
    selectedOptionIndex = null;
    document.getElementById('submit-answer-btn').className = 'btn btn-disabled width-100';
    document.getElementById('submit-answer-btn').disabled = true;
}

function selectOption(idx) {
    selectedOptionIndex = idx;
    
    // Reset visually
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    const selectedItem = document.getElementById(`opt-item-${idx}`);
    if (selectedItem) selectedItem.classList.add('selected');
    
    // Enable submit
    const submitBtn = document.getElementById('submit-answer-btn');
    submitBtn.className = 'btn btn-primary width-100';
    submitBtn.disabled = false;
}

function submitAnswer() {
    if (selectedOptionIndex === null || !currentQuestion) return;
    
    const correct = (selectedOptionIndex === currentQuestion.correctIndex) ? 1 : 0;
    
    // Record administered
    testQuestionsAdministered.push(currentQuestion);
    
    // Update IRT Engine
    activeTestEngine.update(currentQuestion, correct);
    
    const newTheta = activeTestEngine.getEstimate();
    const newSE = activeTestEngine.getStandardError(newTheta);
    
    // Save history
    testHistory.push({
        step: currentQuestionIndex + 1,
        theta: newTheta,
        se: newSE
    });
    
    // Update live metrics & charts
    updateLiveMetrics(newTheta, newSE);
    updateLiveThetaChart();
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < 10) {
        // Load next
        currentQuestion = selectNextQuestion();
        renderQuestion(currentQuestion);
    } else {
        // Finished
        finishAdaptiveTest(newTheta, newSE);
    }
}

function updateLiveMetrics(theta, se) {
    document.getElementById('live-theta').innerText = (theta >= 0 ? '+' : '') + theta.toFixed(2);
    document.getElementById('live-se').innerText = se.toFixed(2);
    
    // Estimate Rank
    let rank = "Beginner";
    if (theta > 1.5) rank = "Expert Lead";
    else if (theta > 0.6) rank = "Advanced Dev";
    else if (theta > -0.6) rank = "Intermediate Dev";
    else if (theta > -1.5) rank = "Junior Dev";
    
    document.getElementById('live-rank').innerText = rank;
}

function finishAdaptiveTest(finalTheta, finalSE) {
    document.getElementById('test-active-container').style.display = 'none';
    document.getElementById('test-completed-container').style.display = 'flex';
    
    document.getElementById('final-theta-val').innerText = (finalTheta >= 0 ? '+' : '') + finalTheta.toFixed(2);
    
    // Convert to percentile
    // Using normal CDF approximation
    const z = finalTheta;
    const percentile = Math.round(100 * (1 / (1 + Math.exp(-1.654 * z))));
    
    let percentileText = `${percentile}th Percentile`;
    if (percentile === 50) percentileText = "50th Percentile (Average)";
    else if (percentile > 98) percentileText = "99th Percentile (Elite)";
    document.getElementById('final-percentile-val').innerText = percentileText;
    
    // Strengths & Weaknesses summary based on categories
    // Map responses by category
    const categoryScores = {};
    for (let i = 0; i < testQuestionsAdministered.length; i++) {
        const q = testQuestionsAdministered[i];
        const correct = testHistory[i + 1].theta > testHistory[i].theta; // simple proxy for correct
        
        if (!categoryScores[q.category]) {
            categoryScores[q.category] = { correct: 0, total: 0 };
        }
        categoryScores[q.category].total++;
        if (correct) categoryScores[q.category].correct++;
    }
    
    const summaryContainer = document.getElementById('test-matrix-summary');
    summaryContainer.innerHTML = '';
    
    Object.keys(categoryScores).forEach(cat => {
        const data = categoryScores[cat];
        const pct = (data.correct / data.total) * 100;
        const isStrength = pct >= 60;
        
        const card = document.createElement('div');
        card.className = `matrix-item ${isStrength ? 'strength' : 'weakness'}`;
        card.innerHTML = `
            <i class="fa-solid ${isStrength ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
            <div>
                <strong style="display:block; text-transform:uppercase; font-size:10px; letter-spacing:0.5px;">${cat}</strong>
                <span>${isStrength ? 'Proficiency Demonstrated' : 'Skill Gap Identified'} (${data.correct}/${data.total})</span>
            </div>
        `;
        summaryContainer.appendChild(card);
    });
}

function resetAdaptiveTest() {
    initAdaptiveTest();
}

// Chart.js configuration for Theta assessment tracker
function initLiveThetaChart() {
    const ctx = document.getElementById('liveThetaChart').getContext('2d');
    
    if (liveChart) {
        liveChart.destroy();
    }
    
    const dataObj = {
        labels: [0],
        datasets: [
            {
                label: 'Estimated Ability (θ)',
                data: [0],
                borderColor: '#00f2fe',
                backgroundColor: 'rgba(0, 242, 254, 0.1)',
                borderWidth: 3,
                tension: 0.25,
                fill: false,
                z: 10
            },
            {
                label: '95% Upper Bound',
                data: [1.96],
                borderColor: 'rgba(157, 78, 221, 0.4)',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            },
            {
                label: '95% Lower Bound',
                data: [-1.96],
                borderColor: 'rgba(157, 78, 221, 0.4)',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }
        ]
    };

    liveChart = new Chart(ctx, {
        type: 'line',
        data: dataObj,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Questions Administered',
                        color: '#a0aec0'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                },
                y: {
                    min: -3.0,
                    max: 3.0,
                    title: {
                        display: true,
                        text: 'Latent Ability (θ)',
                        color: '#a0aec0'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#a0aec0'
                    }
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#f8f9fa'
                    }
                }
            }
        }
    });
}

function updateLiveThetaChart() {
    if (!liveChart) return;
    
    const steps = testHistory.map(h => h.step);
    const thetas = testHistory.map(h => h.theta);
    const uppers = testHistory.map(h => h.theta + 1.96 * h.se);
    const lowers = testHistory.map(h => h.theta - 1.96 * h.se);
    
    liveChart.data.labels = steps;
    liveChart.data.datasets[0].data = thetas;
    liveChart.data.datasets[1].data = uppers;
    liveChart.data.datasets[2].data = lowers;
    
    liveChart.update();
}


// --- AI CODE DIAGNOSTIC SCAN ENGINE ---

// Preset bug database
const presetSnippets = {
    memory_leak: {
        code: `// C++ memory leak sample\n#include <iostream>\n\nvoid processUserData() {\n    int* userArray = new int[1024]; // Dynamic allocation\n    \n    for(int i = 0; i < 1024; i++) {\n        userArray[i] = i * 2;\n    }\n    \n    std::cout << "Data processed." << std::endl;\n    // Missing: delete[] userArray;\n}`,
        language: "cpp"
    },
    race_condition: {
        code: `// Go concurrent race condition sample\npackage main\n\nimport (\n    "fmt"\n    "time"\n)\n\nvar counter int = 0\n\nfunc worker() {\n    for i := 0; i < 1000; i++ {\n        counter++ // Shared mutable variable accessed directly\n    }\n}\n\nfunc main() {\n    go worker()\n    go worker()\n    time.Sleep(time.Millisecond * 100)\n    fmt.Println("Counter:", counter)\n}`,
        language: "go"
    },
    sql_nplusone: {
        code: `# Python Django N+1 query issue\ndef get_user_achievements(request):\n    # Fetches all profiles in 1 query\n    users = CoderProfile.objects.all()\n    \n    data = []\n    for user in users:\n        # Executes an additional query for each user loop iteration!\n        badges = user.badges.all() \n        data.append({\n            "username": user.username,\n            "badges_count": len(badges)\n        })\n    return JsonResponse(data)`,
        language: "python"
    },
    off_by_one: {
        code: `// Java Off-by-one index traversal\npublic class ArrayProcessor {\n    public static void computeAverages(int[] dataset) {\n        int totalSum = 0;\n        \n        // Issue: Condition is 'i <= dataset.length'\n        // will throw ArrayIndexOutOfBoundsException\n        for (int i = 0; i <= dataset.length; i++) {\n            totalSum += dataset[i];\n        }\n        \n        System.out.println("Average: " + (totalSum / dataset.length));\n    }\n}`,
        language: "java"
    }
};

function loadPresetSnippet() {
    const val = document.getElementById('code-snippet-select').value;
    const txtArea = document.getElementById('code-textarea');
    
    if (val === 'custom') {
        txtArea.value = '';
    } else if (presetSnippets[val]) {
        txtArea.value = presetSnippets[val].code;
    }
    
    updateLineNumbers();
}

function updateLineNumbers() {
    const textarea = document.getElementById('code-textarea');
    const linesContainer = document.getElementById('editor-line-numbers');
    
    if (!textarea || !linesContainer) return;
    
    const linesCount = textarea.value.split('\n').length;
    let numbersHTML = '';
    
    for (let i = 1; i <= Math.max(linesCount, 12); i++) {
        numbersHTML += `<div>${i}</div>`;
    }
    
    linesContainer.innerHTML = numbersHTML;
}

// Add scroll syncing
document.getElementById('code-textarea').addEventListener('scroll', function() {
    document.getElementById('editor-line-numbers').scrollTop = this.scrollTop;
});

// Watch input changes to update line numbers
document.getElementById('code-textarea').addEventListener('input', updateLineNumbers);

function runCodeAnalysis() {
    const code = document.getElementById('code-textarea').value.trim();
    if (!code) return;
    
    // Switch states
    document.getElementById('analyzer-empty-state').style.display = 'none';
    document.getElementById('analyzer-results-state').style.display = 'none';
    document.getElementById('analyzer-loading-state').style.display = 'flex';
    
    // Simulate compilation / analysis timing
    setTimeout(() => {
        document.getElementById('analyzer-loading-state').style.display = 'none';
        document.getElementById('analyzer-results-state').style.display = 'flex';
        
        performAIParsing(code);
    }, 1200);
}

function performAIParsing(code) {
    const annotationsContainer = document.getElementById('annotations-container');
    annotationsContainer.innerHTML = '';
    
    let scores = { correctness: 100, memory: 100, concurrency: 100 };
    let annotations = [];
    let learningPath = "";
    
    // Rule-based diagnostic classifier scanning for issues
    
    // 1. C++ New / Delete Leak Scan
    if (code.includes('new') && !code.includes('delete')) {
        scores.correctness -= 20;
        scores.memory -= 60;
        
        annotations.push({
            severity: 'critical',
            title: 'Memory Leak: Unreleased Heap Memory',
            line: getLineOfTerm(code, 'new'),
            desc: "Dynamic resource allocation detected via 'new' keyword, but no corresponding release call ('delete' or 'delete[]') was found. This causes system RAM leakage.",
            fix: "delete[] userArray; // Insert deallocation at the end of execution scope"
        });
        
        learningPath = "Focus on Manual Resource Allocation concepts. Study C++ smart pointers (std::unique_ptr, std::shared_ptr) to leverage RAII (Resource Acquisition Is Initialization) patterns, bypassing manual deallocation.";
    }
    
    // 2. Go Concurrent race conditions
    if (code.includes('go') && !code.includes('sync.Mutex') && !code.includes('Mutex') && !code.includes('atomic')) {
        scores.correctness -= 30;
        scores.concurrency -= 70;
        
        annotations.push({
            severity: 'critical',
            title: 'Concurrency Safety: Write Race Condition',
            line: getLineOfTerm(code, '++') || getLineOfTerm(code, '='),
            desc: "Goroutine invokes write operations on shared global state variables directly. Concurrent write/read cycles without lock barriers cause unpredictable data corruption.",
            fix: "mu.Lock(); counter++; mu.Unlock(); // Synchronize access via Mutex guard"
        });
        
        if (!learningPath) {
            learningPath = "Study CSP (Communicating Sequential Processes) principles and synchronization primitives in Go. Implement channels for message passing or go sync locks to secure shared mutable structures.";
        }
    }
    
    // 3. Database N+1 Queries python Django/SQL
    if (code.includes('for') && (code.includes('.all()') || code.includes('.filter(') || code.includes('select')) && code.split('for').length > 1) {
        scores.correctness -= 40;
        scores.concurrency -= 10; // secondary impact
        
        annotations.push({
            severity: 'warning',
            title: 'Suboptimal Query Execution: N+1 ORM Loops',
            line: getLineOfTerm(code, 'all') || getLineOfTerm(code, 'filter'),
            desc: "Nested database query calls evaluated dynamically inside a loop. The interpreter runs N queries consecutively instead of a single merged table join, degrading database connection pipes.",
            fix: "CoderProfile.objects.prefetch_related('badges').all() // Prefetch relations"
        });
        
        if (!learningPath) {
            learningPath = "Review Database optimization patterns. Focus on using ORM join mechanisms (e.g., prefetch_related, select_related in Django) to consolidate multiple transactional fetches into a single SQL join.";
        }
    }
    
    // 4. Java/C Off-By-One Index Bound
    if (code.includes('<=') && (code.includes('.length') || code.includes('.size') || code.includes('len'))) {
        scores.correctness -= 50;
        
        annotations.push({
            severity: 'critical',
            title: 'Correctness: ArrayIndexOutOfBounds Boundary Violation',
            line: getLineOfTerm(code, '<='),
            desc: "Array iteration boundary includes the length value directly (i <= length). In 0-indexed structures, traversing the final index position throws memory bounds violation.",
            fix: "for (int i = 0; i < dataset.length; i++) // Replace '<=' with strictly less '<'"
        });
        
        if (!learningPath) {
            learningPath = "Review zero-indexed boundary rules. Practice testing edge cases and indexing bounds. Study static analyzers that assert index safety invariants during compilation.";
        }
    }
    
    // If no preset bugs found, create generic correct report or generic warning
    if (annotations.length === 0) {
        scores.correctness = 95;
        scores.memory = 90;
        scores.concurrency = 95;
        
        annotations.push({
            severity: 'warning',
            title: 'Diagnostic Scan: Minor Optimization Code smells',
            line: 1,
            desc: "Main architectural scan succeeded. Code correctness looks solid, but recommend implementing static typing assertions and documentation headers to improve code readability.",
            fix: "// TODO: Add functional docstrings and type annotations"
        });
        
        learningPath = "Codebase shows excellent baseline architecture. Focus on software patterns, modular architecture, and decoupling logic for scalable developer workflows.";
    }
    
    // Update Score UI
    document.getElementById('bar-correctness').style.width = `${scores.correctness}%`;
    document.getElementById('val-correctness').innerText = `${scores.correctness}%`;
    
    document.getElementById('bar-memory').style.width = `${scores.memory}%`;
    document.getElementById('val-memory').innerText = `${scores.memory}%`;
    
    document.getElementById('bar-concurrency').style.width = `${scores.concurrency}%`;
    document.getElementById('val-concurrency').innerText = `${scores.concurrency}%`;
    
    // Render Annotations
    annotations.forEach(ann => {
        const item = document.createElement('div');
        item.className = `annotation-item ${ann.severity}`;
        item.innerHTML = `
            <div class="annotation-header">
                <span>${ann.title} (Line ${ann.line})</span>
                <span class="severity">${ann.severity}</span>
            </div>
            <p class="annotation-desc">${ann.desc}</p>
            <div class="annotation-fix">Proposed Fix: ${ann.fix}</div>
        `;
        annotationsContainer.appendChild(item);
    });
    
    // Set Learning Path Recommendation text
    document.getElementById('learning-path-text').innerText = learningPath;
}

// Find line number of term
function getLineOfTerm(code, term) {
    const lines = code.split('\n');
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes(term)) {
            return i + 1;
        }
    }
    return 1;
}

// --- USER PROFILE ADAPTIVE SIMULATOR ---

let simScatterChart = null;
let simRMSEChart = null;
let simICCChart = null;
let simConsoleLogs = [];
let simRunning = false;

// Box-Muller transform for Gaussian random numbers N(0, 1)
function gaussianRandom(mean = 0, stdev = 1) {
    const u = 1 - Math.random();
    const v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdev + mean;
}

function clearSimConsole() {
    simConsoleLogs = [];
    document.getElementById('sim-console-output').innerHTML = "[Console Cleared. System ready.]";
}

function writeToSimConsole(msg) {
    simConsoleLogs.push(msg);
    const consoleBox = document.getElementById('sim-console-output');
    
    // Render logs
    consoleBox.innerHTML = simConsoleLogs.join('\n');
    consoleBox.scrollTop = consoleBox.scrollHeight;
}

function initSimulatorCharts() {
    // Populate ICC item select if empty
    const select = document.getElementById('icc-item-select');
    if (select.children.length === 0) {
        questionBank.forEach(q => {
            const opt = document.createElement('option');
            opt.value = q.id;
            opt.innerText = `Q${q.id} (${q.category}) - difficulty ${q.b.toFixed(1)}`;
            select.appendChild(opt);
        });
    }
    
    // Draw initial charts with sample values
    renderScatterChart([], []);
    renderRMSEChart([]);
    renderICCChart();
}

function switchSimTab(tabName) {
    document.querySelectorAll('.small-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(`tab-btn-${tabName}`).classList.add('active');

    document.querySelectorAll('.sim-tab-view').forEach(view => {
        view.classList.remove('active-tab');
    });
    document.getElementById(`sim-tab-${tabName}`).classList.add('active-tab');
}

function runProfileSimulation() {
    if (simRunning) return;
    simRunning = true;
    
    const count = parseInt(document.getElementById('sim-profile-count').value);
    const testLen = parseInt(document.getElementById('sim-question-count').value);
    
    document.getElementById('run-sim-btn').classList.add('btn-disabled');
    document.getElementById('run-sim-btn').innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Simulating...';
    
    clearSimConsole();
    writeToSimConsole(`[START] Initializing batch adaptive simulator for ${count} virtual coders...`);
    writeToSimConsole(`[CONFIG] Target questions per test session: ${testLen}`);
    
    const simulatedTrueThetas = [];
    const simulatedEstThetas = [];
    
    // Store errors at each question position [1..testLen] for RMSE calculations
    const squaredErrorsAtPos = Array(testLen).fill(0);
    
    // Perform simulations asynchronously to keep UI responsive and print live console logs
    let index = 0;
    
    function simulateNextUser() {
        if (index >= count) {
            // Done
            simRunning = false;
            document.getElementById('run-sim-btn').classList.remove('btn-disabled');
            document.getElementById('run-sim-btn').innerHTML = '<i class="fa-solid fa-circle-play"></i> Run Simulation';
            
            // Calculate final statistics
            const averageRMSE = [];
            for (let s = 0; s < testLen; s++) {
                averageRMSE.push(Math.sqrt(squaredErrorsAtPos[s] / count));
            }
            
            writeToSimConsole(`\n[COMPLETE] Simulated all ${count} users successfully.`);
            writeToSimConsole(`[METRIC] Final convergence RMSE at Step ${testLen}: ${averageRMSE[testLen-1].toFixed(3)}`);
            
            // Calculate Pearson Correlation
            const correlation = getPearsonCorrelation(simulatedTrueThetas, simulatedEstThetas);
            writeToSimConsole(`[METRIC] Correlation between True & Estimated Ability (r): ${correlation.toFixed(3)}`);
            
            // Update charts
            renderScatterChart(simulatedTrueThetas, simulatedEstThetas);
            renderRMSEChart(averageRMSE);
            return;
        }
        
        // Generate simulated true ability
        const trueTheta = gaussianRandom(0, 1.0);
        simulatedTrueThetas.push(trueTheta);
        
        // Simulate IRT Adaptive test run for this user
        const engine = new IRT_EAP_Engine();
        const userAdministeredIds = [];
        
        for (let step = 0; step < testLen; step++) {
            const currentThetaEst = engine.getEstimate();
            
            // Selection: select item with max information at current estimate
            const availableItems = questionBank.filter(q => !userAdministeredIds.includes(q.id));
            let nextItem = availableItems[0];
            let maxInfo = -1;
            
            availableItems.forEach(q => {
                const info = engine.getItemInformation(q, currentThetaEst);
                if (info > maxInfo) {
                    maxInfo = info;
                    nextItem = q;
                }
            });
            
            userAdministeredIds.push(nextItem.id);
            
            // Respond: simulate correct response via Bernoulli trial based on P(trueTheta)
            const prob = getProbabilityOfCorrect(trueTheta, nextItem.a, nextItem.b, nextItem.c);
            const roll = Math.random();
            const correct = roll < prob ? 1 : 0;
            
            // Update engine
            engine.update(nextItem, correct);
            
            // Record squared error
            const estThetaAfter = engine.getEstimate();
            const err = estThetaAfter - trueTheta;
            squaredErrorsAtPos[step] += err * err;
        }
        
        const finalEstTheta = engine.getEstimate();
        simulatedEstThetas.push(finalEstTheta);
        
        // Console print
        const sign = trueTheta >= 0 ? '+' : '';
        const estSign = finalEstTheta >= 0 ? '+' : '';
        writeToSimConsole(`[Sim User #${index + 1}] Latent Ability (True θ): ${sign}${trueTheta.toFixed(2)} | Estimate: ${estSign}${finalEstTheta.toFixed(2)} | Abs Error: ${Math.abs(finalEstTheta - trueTheta).toFixed(2)}`);
        
        index++;
        
        // Schedule next user iteration asynchronously to give browser rendering loop breathing room
        setTimeout(simulateNextUser, 10);
    }
    
    simulateNextUser();
}

// Calculate Pearson Correlation Coefficient
function getPearsonCorrelation(x, y) {
    const n = x.length;
    if (n === 0) return 0;
    
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
    
    for (let i = 0; i < n; i++) {
        sumX += x[i];
        sumY += y[i];
        sumXY += x[i] * y[i];
        sumX2 += x[i] * x[i];
        sumY2 += y[i] * y[i];
    }
    
    const num = n * sumXY - sumX * sumY;
    const den = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    
    if (den === 0) return 0;
    return num / den;
}

// --- RENDER SIMULATION VISUALIZATIONS ---

function renderScatterChart(trues, ests) {
    const ctx = document.getElementById('simScatterChart').getContext('2d');
    
    if (simScatterChart) {
        simScatterChart.destroy();
    }
    
    // Build data points
    const dataPoints = [];
    for (let i = 0; i < trues.length; i++) {
        dataPoints.push({ x: trues[i], y: ests[i] });
    }
    
    // Add reference line y = x points
    const refLinePoints = [
        { x: -3.0, y: -3.0 },
        { x: 3.0, y: 3.0 }
    ];

    simScatterChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Virtual User Ability (Est vs True)',
                    data: dataPoints,
                    backgroundColor: 'rgba(0, 242, 254, 0.6)',
                    borderColor: 'rgba(0, 242, 254, 1)',
                    borderWidth: 1,
                    pointRadius: 4,
                    z: 5
                },
                {
                    label: 'Perfect Calibration (y = x)',
                    data: refLinePoints,
                    type: 'line',
                    borderColor: 'rgba(157, 78, 221, 0.8)',
                    borderWidth: 1.5,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    z: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    min: -3.2,
                    max: 3.2,
                    title: {
                        display: true,
                        text: 'True Latent Ability (θ true)',
                        color: '#a0aec0'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                },
                y: {
                    min: -3.2,
                    max: 3.2,
                    title: {
                        display: true,
                        text: 'Estimated Ability (θ est)',
                        color: '#a0aec0'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#f8f9fa' }
                }
            }
        }
    });
}

function renderRMSEChart(rmseValues) {
    const ctx = document.getElementById('simRMSEChart').getContext('2d');
    
    if (simRMSEChart) {
        simRMSEChart.destroy();
    }
    
    // Labels 1 to testLen
    const labels = rmseValues.map((_, idx) => `Q${idx + 1}`);
    
    // Standard baseline error mock (decreasing RMSE)
    const displayData = rmseValues.length > 0 ? rmseValues : [0.95, 0.85, 0.76, 0.68, 0.61, 0.54, 0.48, 0.43, 0.39, 0.35];

    simRMSEChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.length > 0 ? labels : ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10'],
            datasets: [
                {
                    label: 'Mean Ability Estimation Error (RMSE)',
                    data: displayData,
                    borderColor: '#ff007f',
                    backgroundColor: 'rgba(255, 0, 127, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                },
                y: {
                    min: 0.0,
                    max: 1.0,
                    title: {
                        display: true,
                        text: 'RMSE Error Rate',
                        color: '#a0aec0'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#f8f9fa' }
                }
            }
        }
    });
}

function renderICCChart() {
    const select = document.getElementById('icc-item-select');
    if (!select || select.children.length === 0) return;
    
    const qId = parseInt(select.value);
    const item = questionBank.find(q => q.id === qId);
    if (!item) return;
    
    const ctx = document.getElementById('simICCChart').getContext('2d');
    
    if (simICCChart) {
        simICCChart.destroy();
    }
    
    // Draw P(theta) curves over theta grid from -3.0 to 3.0
    const thetas = [];
    const probabilities = [];
    
    const pointsCount = 61;
    for (let i = 0; i < pointsCount; i++) {
        const th = -3.0 + i * (6.0 / (pointsCount - 1));
        thetas.push(th.toFixed(1));
        
        const p = getProbabilityOfCorrect(th, item.a, item.b, item.c);
        probabilities.push(p);
    }
    
    simICCChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: thetas,
            datasets: [
                {
                    label: `ICC for Question ${item.id} (a=${item.a.toFixed(1)}, b=${item.b.toFixed(1)}, c=${item.c.toFixed(2)})`,
                    data: probabilities,
                    borderColor: '#ff9f1c',
                    backgroundColor: 'rgba(255, 159, 28, 0.05)',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Latent Coding Ability (θ)',
                        color: '#a0aec0'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0', maxTicksLimit: 13 }
                },
                y: {
                    min: 0.0,
                    max: 1.0,
                    title: {
                        display: true,
                        text: 'Probability of Correct Response',
                        color: '#a0aec0'
                    },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#f8f9fa' }
                }
            }
        }
    });
}

// --- SKILL TREE & SANDBOX LOGIC IMPLEMENTATION ---

// Global Skill Tree States
const userSkillTreeState = {
    root: "Intermediate - Est. Ability θ = 0.00",
    ds: "Uncalibrated - Data structures and tree traversals logic pending",
    algo: "Uncalibrated - Complexity bounds and search algorithms pending",
    mem: "Uncalibrated - Manual allocation and memory safety scans pending",
    conc: "Uncalibrated - Race condition and synchronization metrics pending",
    db: "Uncalibrated - Query execution optimization and caching index pending"
};

// Switch dashboard tabs
function switchDashboardTab(tabId) {
    document.querySelectorAll('#dashboard-view .small-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    const targetTabBtn = document.getElementById(`btn-dash-${tabId}`);
    if (targetTabBtn) targetTabBtn.classList.add('active');

    document.querySelectorAll('.dash-tab-view').forEach(view => {
        view.style.display = 'none';
        view.classList.remove('active-tab');
    });
    
    const targetView = document.getElementById(`dash-tab-${tabId}`);
    if (targetView) {
        targetView.style.display = (tabId === 'skill' ? 'flex' : 'flex');
        targetView.classList.add('active-tab');
    }

    const tabTitle = document.getElementById('dashboard-tab-title');
    if (tabTitle) {
        tabTitle.innerText = tabId === 'skill' ? 'Interactive Skill Map' : 'System Architecture';
    }
}

// Update SVG Skill Tree nodes color coding based on performance
function updateSkillTree() {
    // 1. Update Core Node based on current test engine theta if available
    let currentTheta = 0.00;
    let currentSE = 1.00;
    
    if (activeTestEngine) {
        currentTheta = activeTestEngine.getEstimate();
        currentSE = activeTestEngine.getStandardError(currentTheta);
    }
    
    // Update core description
    let rank = "Intermediate";
    if (currentTheta > 1.5) rank = "Expert Lead";
    else if (currentTheta > 0.6) rank = "Advanced Dev";
    else if (currentTheta > -0.6) rank = "Intermediate Dev";
    else if (currentTheta > -1.5) rank = "Junior Dev";
    
    userSkillTreeState.root = `${rank} - Latent Ability θ = ${currentTheta >= 0 ? '+' : ''}${currentTheta.toFixed(2)} (SE: ${currentSE.toFixed(2)})`;
    
    // 2. Map test answers categories to update node states
    if (testQuestionsAdministered.length > 0) {
        const categoryCorrect = {};
        for (let i = 0; i < testQuestionsAdministered.length; i++) {
            const q = testQuestionsAdministered[i];
            const correct = testHistory[i + 1].theta > testHistory[i].theta;
            
            if (!categoryCorrect[q.category]) {
                categoryCorrect[q.category] = { correct: 0, total: 0 };
            }
            categoryCorrect[q.category].total++;
            if (correct) categoryCorrect[q.category].correct++;
        }
        
        // Map category codes to node IDs
        const catMap = {
            "DATA STRUCTURES": { node: "ds", label: "Data Structures" },
            "COMPLEXITY & ALGORITHMS": { node: "algo", label: "Algorithms" },
            "MEMORY MANAGEMENT": { node: "mem", label: "Memory Safety" },
            "CONCURRENCY": { node: "conc", label: "Concurrency" },
            "DATABASES": { node: "db", label: "Databases" }
        };
        
        Object.keys(catMap).forEach(catName => {
            const mapInfo = catMap[catName];
            const stat = categoryCorrect[catName];
            
            if (stat) {
                const ratio = stat.correct / stat.total;
                if (ratio >= 0.75) {
                    userSkillTreeState[mapInfo.node] = `Proficient - ${mapInfo.label} conceptual analysis verified (${stat.correct}/${stat.total} correct)`;
                    updateNodeColor(mapInfo.node, 'proficient');
                } else if (ratio >= 0.4) {
                    userSkillTreeState[mapInfo.node] = `Caution - ${mapInfo.label} shows structural anomalies (${stat.correct}/${stat.total} correct)`;
                    updateNodeColor(mapInfo.node, 'caution');
                } else {
                    userSkillTreeState[mapInfo.node] = `Gap - ${mapInfo.label} weakness detected (${stat.correct}/${stat.total} correct)`;
                    updateNodeColor(mapInfo.node, 'gap');
                }
            }
        });
    }

    initSkillTreeEvents();
}

function updateNodeColor(nodeId, stateClass) {
    const nodeCircle = document.getElementById(`node-${nodeId}`);
    if (nodeCircle) {
        // Reset classes
        nodeCircle.className.baseVal = `skill-node ${stateClass}`;
        
        // Highlight corresponding lines
        let lines = [];
        if (nodeId === 'ds') lines = ['line-ds'];
        else if (nodeId === 'algo') lines = ['line-algo'];
        else if (nodeId === 'mem') lines = ['line-mem'];
        else if (nodeId === 'conc') lines = ['line-conc'];
        else if (nodeId === 'db') lines = ['line-db1', 'line-db2'];
        
        lines.forEach(lId => {
            const line = document.getElementById(lId);
            if (line) {
                if (stateClass === 'proficient') line.style.stroke = '#00f5d4';
                else if (stateClass === 'caution') line.style.stroke = '#ff9f1c';
                else if (stateClass === 'gap') line.style.stroke = '#ff007f';
            }
        });
    }
}

// Hover event setup for SVG nodes
function initSkillTreeEvents() {
    const tooltip = document.getElementById('skill-node-tooltip');
    if (!tooltip) return;

    document.querySelectorAll('.skill-node').forEach(node => {
        const domainId = node.id.replace('node-', '');
        
        // Remove duplicate handlers
        const clone = node.cloneNode(true);
        node.parentNode.replaceChild(clone, node);
        
        clone.addEventListener('mouseenter', (e) => {
            const domainName = clone.getAttribute('data-domain');
            const dataText = userSkillTreeState[domainId];
            
            tooltip.innerHTML = `<strong>${domainName}</strong>: ${dataText}`;
            tooltip.style.opacity = 1;
        });
        
        clone.addEventListener('mouseleave', () => {
            tooltip.style.opacity = 1; // keep visible as instructions but reset text
            tooltip.innerHTML = "Hover over a skill node to read profile analytics.";
        });
    });
}

// --- CODING SANDBOX ENGINE ---

let sandboxActiveTab = 'scanner'; // scanner or sandbox

const sandboxChallenges = {
    reverse: {
        title: "Challenge 1: Reverse String (JavaScript)",
        desc: "Write a function <code>reverseString(str)</code> that takes a string parameter and returns the reversed string. <br>E.g., <code>reverseString('hello')</code> yields <code>'olleh'</code>.",
        boilerplate: `function reverseString(str) {\n    // Write your code here\n    return str.split('').reverse().join('');\n}`,
        testCases: [
            { input: "hello", expected: "olleh" },
            { input: "world", expected: "dlrow" },
            { input: "CodeMentor", expected: "rotneMedoC" }
        ]
    },
    two_sum: {
        title: "Challenge 2: Two Sum (JavaScript)",
        desc: "Write a function <code>twoSum(nums, target)</code> that returns an array containing indices of the two elements in <code>nums</code> that sum up to <code>target</code>. Assume exactly one solution.<br>E.g., <code>twoSum([2, 7, 11], 9)</code> yields <code>[0, 1]</code>.",
        boilerplate: `function twoSum(nums, target) {\n    // Write your code here\n    const map = {};\n    for(let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (diff in map) {\n            return [map[diff], i];\n        }\n        map[nums[i]] = i;\n    }\n    return [];\n}`,
        testCases: [
            { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
            { input: [[3, 2, 4], 6], expected: [1, 2] }
        ]
    },
    fibonacci: {
        title: "Challenge 3: Fibonacci Sequence (JavaScript)",
        desc: "Write a function <code>fib(n)</code> that returns the Nth Fibonacci number (0-indexed, where <code>fib(0)=0</code> and <code>fib(1)=1</code>).<br>E.g., <code>fib(5)</code> yields <code>5</code>.",
        boilerplate: `function fib(n) {\n    // Write your code here\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}`,
        testCases: [
            { input: 0, expected: 0 },
            { input: 1, expected: 1 },
            { input: 5, expected: 5 },
            { input: 10, expected: 55 }
        ]
    }
};

function switchAnalyzerTab(tabId) {
    sandboxActiveTab = tabId;
    
    // Toggle active tab buttons
    document.getElementById('tab-btn-scanner').classList.remove('active');
    document.getElementById('tab-btn-sandbox').classList.remove('active');
    document.getElementById(`tab-btn-${tabId}`).classList.add('active');

    // Display wrappers toggle
    const scannerSelect = document.getElementById('scanner-selector-wrapper');
    const sandboxSelect = document.getElementById('sandbox-selector-wrapper');
    const descPanel = document.getElementById('sandbox-desc-panel');
    const consolePanel = document.getElementById('sandbox-console-container');
    const analyzeBtn = document.getElementById('analyze-code-btn');
    const sandboxBtn = document.getElementById('run-sandbox-btn');
    const langInfo = document.getElementById('editor-language-info');

    if (tabId === 'scanner') {
        scannerSelect.style.display = 'block';
        sandboxSelect.style.display = 'none';
        descPanel.style.display = 'none';
        consolePanel.style.display = 'none';
        analyzeBtn.style.display = 'inline-flex';
        sandboxBtn.style.display = 'none';
        langInfo.innerHTML = '<i class="fa-solid fa-code"></i> UTF-8 | Languages Supported: C++, Go, Python, Java, JS';
        
        // Reset editor contents to current preset or custom
        loadPresetSnippet();
    } else {
        scannerSelect.style.display = 'none';
        sandboxSelect.style.display = 'block';
        descPanel.style.display = 'block';
        consolePanel.style.display = 'flex';
        analyzeBtn.style.display = 'none';
        sandboxBtn.style.display = 'inline-flex';
        langInfo.innerHTML = '<i class="fa-solid fa-code"></i> Runtime Environment: V8 Engine (Javascript)';
        
        // Switch right side panel UI to clear scanner feedback
        document.getElementById('analyzer-empty-state').style.display = 'flex';
        document.getElementById('analyzer-loading-state').style.display = 'none';
        document.getElementById('analyzer-results-state').style.display = 'none';
        
        // Load default challenge
        loadSandboxChallenge();
    }
}

function loadSandboxChallenge() {
    const cKey = document.getElementById('sandbox-challenge-select').value;
    const challenge = sandboxChallenges[cKey];
    if (!challenge) return;

    document.getElementById('sandbox-challenge-title').innerHTML = challenge.title;
    document.getElementById('sandbox-challenge-desc').innerHTML = challenge.desc;
    
    document.getElementById('code-textarea').value = challenge.boilerplate;
    document.getElementById('sandbox-console-output').innerHTML = "[Terminal Idle] Edit code above and hit 'Run Sandbox Tests' to trace compiler assertions.";
    updateLineNumbers();
}

function writeToSandboxConsole(text) {
    const terminal = document.getElementById('sandbox-console-output');
    terminal.innerHTML += text + "\n";
    terminal.scrollTop = terminal.scrollHeight;
}

function runSandboxTests() {
    const code = document.getElementById('code-textarea').value;
    const consoleOut = document.getElementById('sandbox-console-output');
    const cKey = document.getElementById('sandbox-challenge-select').value;
    const challenge = sandboxChallenges[cKey];
    if (!challenge) return;

    consoleOut.innerHTML = ''; // Clear terminal
    writeToSandboxConsole(`[COMPILE] Initializing V8 engine runner context...`);
    writeToSandboxConsole(`[COMPILE] Asserting solution function invariants for: ${cKey.toUpperCase()}`);

    try {
        // Safe evaluation of JS boilerplate
        let userFn;
        if (cKey === 'reverse') {
            userFn = new Function(code + "\nreturn typeof reverseString !== 'undefined' ? reverseString : null;")();
        } else if (cKey === 'two_sum') {
            userFn = new Function(code + "\nreturn typeof twoSum !== 'undefined' ? twoSum : null;")();
        } else if (cKey === 'fibonacci') {
            userFn = new Function(code + "\nreturn typeof fib !== 'undefined' ? fib : null;")();
        }

        if (!userFn) {
            throw new Error(`Target function signature for '${cKey}' challenge is not declared in sandbox.`);
        }

        let allPassed = true;

        challenge.testCases.forEach((tc, idx) => {
            let res;
            let passed = false;

            if (cKey === 'reverse') {
                res = userFn(tc.input);
                passed = (res === tc.expected);
            } else if (cKey === 'two_sum') {
                res = userFn(tc.input[0], tc.input[1]);
                passed = Array.isArray(res) && res.length === 2 && 
                         ((res[0] === tc.expected[0] && res[1] === tc.expected[1]) ||
                          (res[0] === tc.expected[1] && res[1] === tc.expected[0]));
            } else if (cKey === 'fibonacci') {
                res = userFn(tc.input);
                passed = (res === tc.expected);
            }

            if (passed) {
                writeToSandboxConsole(`<span class="assert-pass">[PASSED]</span> Test case #${idx + 1}: Input ${JSON.stringify(tc.input)} | Yields: ${JSON.stringify(res)}`);
            } else {
                allPassed = false;
                writeToSandboxConsole(`<span class="assert-fail">[FAILED]</span> Test case #${idx + 1}: Input ${JSON.stringify(tc.input)} | Expected: ${JSON.stringify(tc.expected)} | Got: ${JSON.stringify(res)}`);
            }
        });

        if (allPassed) {
            writeToSandboxConsole(`\n<span class="assert-pass">[SUCCESS]</span> Verification complete. All assertions passed.`);
            
            // Upgrade Skill Tree
            if (cKey === 'reverse') {
                userSkillTreeState.ds = "Proficient - String indices logic verified via sandbox test.";
                updateNodeColor('ds', 'proficient');
            } else if (cKey === 'two_sum') {
                userSkillTreeState.algo = "Proficient - Two Sum search complexity verified via sandbox test.";
                updateNodeColor('algo', 'proficient');
            } else if (cKey === 'fibonacci') {
                userSkillTreeState.algo = "Proficient - Recursive stack tree logic verified via sandbox test.";
                updateNodeColor('algo', 'proficient');
            }
            
            showChatToast();
        } else {
            writeToSandboxConsole(`\n<span class="assert-fail">[FAILURE]</span> Calibration failed. Some assertions returned mismatch evaluations.`);
            
            // Demote Skill Tree
            if (cKey === 'reverse') {
                userSkillTreeState.ds = "Caution - String reversals fail on specific index permutations.";
                updateNodeColor('ds', 'caution');
            } else {
                userSkillTreeState.algo = "Caution - Algorithms returns incorrect values on boundary checks.";
                updateNodeColor('algo', 'caution');
            }
        }

    } catch (err) {
        writeToSandboxConsole(`\n<span class="assert-fail">[RUNTIME ERROR]</span> compilation crash: ${err.message}`);
    }
}

// Toast utility to notify user to ask AI Chat Mentor
function showChatToast() {
    const badge = document.getElementById('chat-badge-bubble');
    if (badge) {
        badge.innerText = '1';
        badge.style.display = 'flex';
        badge.classList.add('animate-pulse');
    }
    
    // Add system notification in AI Chat
    const chatBox = document.getElementById('chat-messages-container');
    const msg = document.createElement('div');
    const cKey = document.getElementById('sandbox-challenge-select').value;
    msg.className = 'chat-msg system';
    msg.innerHTML = `<p><i class="fa-solid fa-trophy text-amber"></i> Sandbox challenge: '${cKey}' completed successfully! Click to chat with AI Mentor about optimizations.</p>`;
    chatBox.appendChild(msg);
}

// --- AI CHAT MENTOR ENGINE ---

function toggleChatDrawer(open) {
    const drawer = document.getElementById('chat-drawer');
    const overlay = document.getElementById('chat-drawer-overlay');
    const badge = document.getElementById('chat-badge-bubble');
    
    if (open) {
        drawer.classList.add('open');
        overlay.classList.add('open');
        // Hide badge on open
        if (badge) badge.style.display = 'none';
    } else {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
    }
}

function handleChatKeyDown(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input-field');
    const text = input.value.trim();
    if (!text) return;
    
    input.value = ''; // Reset input
    
    const chatContainer = document.getElementById('chat-messages-container');
    
    // 1. Post User message bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-msg user';
    userBubble.innerHTML = `<p>${escapeHTML(text)}</p>`;
    chatContainer.appendChild(userBubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // 2. Add loader/typing indicator bubble
    const typingBubble = document.createElement('div');
    typingBubble.className = 'chat-msg assistant';
    typingBubble.innerHTML = `<p class="animate-pulse">AI Mentor is analyzing query...</p>`;
    chatContainer.appendChild(typingBubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // 3. Generate response with delay
    setTimeout(() => {
        chatContainer.removeChild(typingBubble);
        
        const responseText = getAIMentorResponse(text);
        const aiBubble = document.createElement('div');
        aiBubble.className = 'chat-msg assistant';
        
        // Print message with quick word-by-word animation
        chatContainer.appendChild(aiBubble);
        typeResponse(aiBubble, responseText, chatContainer);
        
    }, 1000);
}

function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Word by word typing effect
function typeResponse(element, fullText, container) {
    const words = fullText.split(' ');
    let currentIdx = 0;
    
    element.innerHTML = '';
    
    function appendWord() {
        if (currentIdx < words.length) {
            element.innerHTML += (currentIdx === 0 ? '' : ' ') + words[currentIdx];
            currentIdx++;
            container.scrollTop = container.scrollHeight;
            setTimeout(appendWord, 40);
        }
    }
    
    appendWord();
}

function getAIMentorResponse(query) {
    const q = query.toLowerCase();
    
    if (q.includes('leak') || q.includes('delete') || q.includes('memory')) {
        return "A **memory leak** occurs when developers allocate heap memory dynamically (like utilizing `new` in C++) and fail to release it via `delete` when execution scope completes. Over time, this consumes system RAM, degrading OS capabilities. In modern development, rely on smart pointers like `std::unique_ptr` or `std::shared_ptr` to trigger automatic garbage collection via RAII principles. Let me know if you would like a code snippet of a smart pointer wrapper!";
    }
    
    if (q.includes('race') || q.includes('concurrency') || q.includes('mutex') || q.includes('lock')) {
        return "A **concurrency race condition** occurs when multiple computational threads or Goroutines read and write to a shared mutable memory address simultaneously without boundary locks. This causes data corruptions. To resolve this, use mutual exclusion guards like Go's `sync.Mutex` or design thread communication channels to share variables safely without concurrency collisions.";
    }
    
    if (q.includes('n+1') || q.includes('query') || q.includes('database') || q.includes('sql')) {
        return "An **N+1 SQL Queries** performance issue happens when Object-Relational Mappers fetch a list of entities (1 query) and iterate through loops to fetch relations for each record separately (N queries). This floods the database backend. Resolve this by forcing table joins using Django's `.select_related()` or `.prefetch_related()` methods, merging N transaction fetches into a single SQL join fetch.";
    }

    if (q.includes('irt') || q.includes('theta') || q.includes('item response') || q.includes('adaptive')) {
        return "Our **Item Response Theory (IRT)** engine uses a mathematical logistic curve to calculate your coding capability. Instead of giving flat scores, it models questions using three parameters: **Difficulty (b)**, **Discrimination (a)**, and **Guessing (c)**. After each question, a Bayesian EAP estimator recalculates your latent ability &theta; and serves a corresponding easier or harder question to pinpoint your weaknesses quickly.";
    }
    
    if (q.includes('reverse') || q.includes('two sum') || q.includes('fibonacci') || q.includes('challenge')) {
        return "For algorithmic challenges in the sandbox: \n1. **Reverse String**: Use string splitting `str.split('')`, reverse it, and rejoin it. \n2. **Two Sum**: Use a Hash Map to store numbers we have visited. A lookup takes O(1) time complexity. \n3. **Fibonacci**: Try using Dynamic Programming (memoization) to cache computed indices and avoid recursive stack crashes.";
    }

    if (q.includes('hello') || q.includes('hi ') || q.includes('hey')) {
        return "Hello! I am your AI Coding Mentor. I can assist you in explaining algorithmic time complexities, dynamic memory safety mechanisms, deadlock prevention systems, or the psychometrics behind our IRT adaptive test engine. Ask me any coding question!";
    }

    // Default response
    return "That is an excellent computer science query! Software engineering scales through clean code decoupling, strict static profiling, and algorithmic efficiency. Could you clarify your question, or ask about memory leaks, race conditions, database optimizations, or our IRT adaptive test model?";
}

// Initial App Bootstrapping
window.addEventListener('load', () => {
    switchView('dashboard');
    updateSkillTree(); // Call initially
});

