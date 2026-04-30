// ==========================================
// ELECTIONPATH AI - CORE SCRIPT
// ==========================================

// ==========================================
// 1. App State
// ==========================================
let state = {
    progress: {
        role: false,
        timeline: false,
        quiz: false,
        checklist: false,
        badge: false,
        reminder: false
    },
    quizScore: 0,
    interactions: 0,
    currentRole: null,
    overallReadiness: 0
};

// Data Constants
const facts = [
    "India's 2019 general election was the largest democratic exercise in human history, with over 600 million voters.",
    "The VVPAT system was first introduced in India in 2013 during a by-election in Nagaland.",
    "NOTA (None of the Above) was introduced in India in 2013 following a Supreme Court directive.",
    "The Election Commission of India was established on January 25, 1950.",
    "An EVM can record a maximum of 2,000 votes and cater to a maximum of 64 candidates including NOTA."
];

const rolesData = {
    "first-time": {
        title: "First-Time Voter Guide",
        steps: [
            "<strong>1. Register:</strong> Ensure you are 18+ and register online via the official portal.",
            "<strong>2. Verification:</strong> Check your name in the Electoral Roll.",
            "<strong>3. ID Preparation:</strong> Get your Voter ID (EPIC) or keep an approved alternate photo ID ready.",
            "<strong>4. Voting Day:</strong> Find your polling booth, stand in line, and cast your vote using the EVM."
        ]
    },
    "student": {
        title: "Student Guide",
        steps: [
            "<strong>1. Awareness:</strong> Educate yourself about the democratic process and the importance of voting.",
            "<strong>2. Registration:</strong> If you are turning 18, apply for your Voter ID as early as possible.",
            "<strong>3. Address:</strong> Ensure you are registered in the constituency where you currently reside.",
            "<strong>4. Participation:</strong> Encourage peers and family to participate."
        ]
    },
    "citizen": {
        title: "General Citizen Guide",
        steps: [
            "<strong>1. Verify Details:</strong> Regularly check your name on the electoral roll.",
            "<strong>2. Update Info:</strong> If you shift residence, transfer your registration.",
            "<strong>3. Know Polling Booth:</strong> Check the location of your designated polling station beforehand.",
            "<strong>4. Ethical Voting:</strong> Vote without any external influence or inducement."
        ]
    },
    "candidate": {
        title: "Candidate Guide (Educational)",
        steps: [
            "<strong>1. Eligibility:</strong> Must be an elector, typically 25+ years of age.",
            "<strong>2. Nomination:</strong> File nomination papers before the Returning Officer.",
            "<strong>3. Campaign Rules:</strong> Adhere strictly to the Model Code of Conduct (MCC).",
            "<strong>4. Result:</strong> Await the Returning Officer's official declaration of results."
        ]
    }
};

const timelineData = [
    { title: "Voter Registration", desc: "Citizens enroll their names in the electoral roll. You must be 18+ to register.", meta: "Crucial Step" },
    { title: "Notification of Election", desc: "The Election Commission officially announces the election dates.", meta: "Official Start" },
    { title: "Candidate Nomination", desc: "Candidates file their nomination papers and affidavits.", meta: "Candidate Phase" },
    { title: "Scrutiny & Withdrawal", desc: "Nominations are checked for validity.", meta: "Finalizing Candidates" },
    { title: "Campaign Period", desc: "Candidates present their manifestos.", meta: "Model Code Applies" },
    { title: "Polling Day", desc: "Voters cast their votes using EVMs.", meta: "Action Day" },
    { title: "Counting of Votes", desc: "Votes are counted under strict security.", meta: "Results" },
    { title: "Declaration of Result", desc: "The Returning Officer officially declares the winner.", meta: "Conclusion" }
];

const simJourneySteps = [
    {
        q: "The Election Commission has announced the election dates. What is your very first step to ensure you can vote?",
        options: [
            { text: "Wait for the voting slip to arrive at my house.", isCorrect: false, feedback: "Voting slips are only delivered to registered voters. If you aren't registered, you won't get one." },
            { text: "Verify my name in the official Electoral Roll.", isCorrect: true, feedback: "Excellent! Checking the electoral roll ensures you are officially registered to vote." },
            { text: "Go to the nearest polling booth immediately.", isCorrect: false, feedback: "Polling booths are only active on election day. Verify registration first." }
        ],
        learning: "Always verify your name in the electoral roll well in advance."
    },
    {
        q: "You verified your name in the roll. Tomorrow is polling day. What should you prepare tonight?",
        options: [
            { text: "Only memorize the name of the candidate.", isCorrect: false, feedback: "You must carry official identification to the booth." },
            { text: "Keep my Voter ID (EPIC) or an approved photo ID ready.", isCorrect: true, feedback: "Correct! You must present a valid, approved photo ID." },
            { text: "Print my own ballot paper at home.", isCorrect: false, feedback: "Bringing outside voting material is illegal." }
        ],
        learning: "Keep your Voter ID ready before polling day."
    },
    {
        q: "You arrive at the polling booth. What is the correct sequence of actions inside?",
        options: [
            { text: "Go straight to the EVM and press a button.", isCorrect: false, feedback: "You must first be verified by the polling officers." },
            { text: "Show ID, get finger inked, sign register, then vote at EVM.", isCorrect: true, feedback: "Perfect! This strict sequence ensures verification." },
            { text: "Hand my ID to the security guard and cast my vote on my phone.", isCorrect: false, feedback: "Mobile phones are not allowed inside." }
        ],
        learning: "Follow the strict verification sequence inside the booth."
    },
    {
        q: "You press the blue button on the EVM. What should you do next?",
        options: [
            { text: "Look at the VVPAT machine window.", isCorrect: true, feedback: "Spot on! The VVPAT prints a slip confirming your choice." },
            { text: "Take a selfie with the EVM.", isCorrect: false, feedback: "Photography is strictly prohibited inside the voting compartment." },
            { text: "Ask the polling officer if my vote went to the right person.", isCorrect: false, feedback: "Your vote is secret." }
        ],
        learning: "Verify your vote by checking the VVPAT slip immediately."
    }
];

const quizData = [
    { q: "What is the minimum age to be eligible to vote in general elections in India?", options: ["16", "18", "21", "25"], ans: 1, exp: "Every citizen who is 18 years old on the qualifying date is eligible to enroll as a voter." },
    { q: "What does VVPAT stand for?", options: ["Voter Verified Paper Audit Trail", "Voting Verification Process And Technique", "Visual Voter Print Audit Trail", "Verified Voting Paper Assessment Tool"], ans: 0, exp: "VVPAT allows voters to verify that their vote was cast correctly by viewing a printed slip." },
    { q: "Which document is essential to cast a vote on polling day?", options: ["Ration Card only", "Name in Electoral Roll + Valid ID", "Birth Certificate", "Electricity Bill"], ans: 1, exp: "Having your name in the electoral roll is mandatory. A valid ID is used to verify your identity at the booth." },
    { q: "Who conducts the national and state elections in India?", options: ["Supreme Court", "Parliament", "Election Commission of India", "President"], ans: 2, exp: "The Election Commission of India is an autonomous constitutional authority responsible for administering election processes neutrally." },
    { q: "What is the Model Code of Conduct?", options: ["A dress code for voters", "Rules for candidates and parties during elections", "Guidelines for media reporting", "Instructions for EVM manufacturing"], ans: 1, exp: "It is a set of guidelines issued for the conduct of political parties and candidates to ensure free and fair elections." }
];

// ==========================================
// 2. DOM Cache
// ==========================================
const dom = {
    // Navigation
    sections: null,
    navLinks: null,
    mobileBtn: null,
    navLinksList: null,
    navLogo: null,
    backToTop: null,
    toastContainer: null,

    // Dashboard
    journeyProgress: null,
    progressText: null,
    factText: null,
    refreshFact: null,

    // Readiness
    overallScore: null,
    scoreAwareness: null,
    scorePreparation: null,
    scoreUnderstanding: null,

    // Roles
    roleBtns: null,
    roleError: null,
    roleTitle: null,
    roleSteps: null,
    roleContent: null,

    // Timeline
    timelineContainer: null,

    // Simulator
    simActiveArea: null,
    simSummaryArea: null,
    simQuestion: null,
    simOptions: null,
    simFeedbackBox: null,
    simNextBtn: null,
    simCurrentStep: null,
    simProgressFill: null,
    simSummaryTitle: null,
    simSummaryStats: null,
    simLearningPoints: null,
    simRestart: null,

    // Assistant
    chatInput: null,
    chatSend: null,
    messages: null,
    chatError: null,
    quickBtns: null,

    // Quiz
    quizArea: null,
    quizResultArea: null,
    quizQuestion: null,
    quizOptions: null,
    quizNextBtn: null,
    quizExpBox: null,
    quizCurrentQNum: null,
    quizProgressFill: null,
    quizScoreTitle: null,
    quizExplanation: null,
    quizRestart: null,

    // Checklist
    checkboxes: null,

    // Reminders
    exportIcsBtn: null,

    // Badge
    imageUpload: null,
    genBadgeBtn: null,
    badgePreview: null,
    previewImg: null,
    canvasWrap: null,
    badgeLoader: null,
    badgeError: null,
    badgeCanvas: null,
    fileNameSpan: null,
    downloadBadgeBtn: null,

    // Firebase
    firebaseStatus: null,
    btnSaveProgress: null,
    btnLoadProgress: null,
    btnClearProgress: null
};

function initDomCache() {
    dom.sections = document.querySelectorAll('.section');
    dom.navLinks = document.querySelectorAll('.nav-link');
    dom.mobileBtn = document.getElementById('mobile-menu-btn');
    dom.navLinksList = document.getElementById('nav-links');
    dom.navLogo = document.querySelector('.nav-logo');
    dom.backToTop = document.getElementById('back-to-top');
    dom.toastContainer = document.getElementById('toast-container');
    
    dom.journeyProgress = document.getElementById('journey-progress');
    dom.progressText = document.getElementById('progress-text');
    dom.factText = document.getElementById('fact-text');
    dom.refreshFact = document.getElementById('refresh-fact');

    dom.overallScore = document.getElementById('overall-score');
    dom.scoreAwareness = document.getElementById('score-awareness');
    dom.scorePreparation = document.getElementById('score-preparation');
    dom.scoreUnderstanding = document.getElementById('score-understanding');

    dom.roleBtns = document.querySelectorAll('.role-btn');
    dom.roleError = document.getElementById('role-error');
    dom.roleTitle = document.getElementById('role-title');
    dom.roleSteps = document.getElementById('role-steps');
    dom.roleContent = document.getElementById('role-content');

    dom.timelineContainer = document.getElementById('timeline-container');

    dom.simActiveArea = document.getElementById('sim-active-area');
    dom.simSummaryArea = document.getElementById('sim-summary-area');
    dom.simQuestion = document.getElementById('sim-question');
    dom.simOptions = document.getElementById('sim-options');
    dom.simFeedbackBox = document.getElementById('sim-feedback-box');
    dom.simNextBtn = document.getElementById('sim-next-btn');
    dom.simCurrentStep = document.getElementById('sim-current-step');
    dom.simProgressFill = document.getElementById('sim-progress-fill');
    dom.simSummaryTitle = document.getElementById('sim-summary-title');
    dom.simSummaryStats = document.getElementById('sim-summary-stats');
    dom.simLearningPoints = document.getElementById('sim-learning-points');
    dom.simRestart = document.getElementById('sim-restart');

    dom.chatInput = document.getElementById('chat-input');
    dom.chatSend = document.getElementById('chat-send');
    dom.messages = document.getElementById('chat-messages');
    dom.chatError = document.getElementById('chat-error');
    dom.quickBtns = document.querySelectorAll('.quick-btn');

    dom.quizArea = document.getElementById('quiz-area');
    dom.quizResultArea = document.getElementById('quiz-result-area');
    dom.quizQuestion = document.getElementById('quiz-question');
    dom.quizOptions = document.getElementById('quiz-options');
    dom.quizNextBtn = document.getElementById('quiz-next-btn');
    dom.quizExpBox = document.getElementById('quiz-explanation-box');
    dom.quizCurrentQNum = document.getElementById('current-q-num');
    dom.quizProgressFill = document.getElementById('quiz-progress-fill');
    dom.quizScoreTitle = document.getElementById('quiz-score-title');
    dom.quizExplanation = document.getElementById('quiz-explanation');
    dom.quizRestart = document.getElementById('quiz-restart');

    dom.checkboxes = document.querySelectorAll('.task-check');
    dom.exportIcsBtn = document.getElementById('export-ics');

    dom.imageUpload = document.getElementById('image-upload');
    dom.genBadgeBtn = document.getElementById('generate-badge');
    dom.badgePreview = document.getElementById('badge-preview');
    dom.previewImg = document.getElementById('preview-img');
    dom.canvasWrap = document.getElementById('canvas-wrapper');
    dom.badgeLoader = document.getElementById('badge-loader');
    dom.badgeError = document.getElementById('badge-error');
    dom.badgeCanvas = document.getElementById('badge-canvas');
    dom.fileNameSpan = document.getElementById('file-name');
    dom.downloadBadgeBtn = document.getElementById('download-badge');

    dom.firebaseStatus = document.getElementById('firebase-status');
    dom.btnSaveProgress = document.getElementById('btn-save-progress');
    dom.btnLoadProgress = document.getElementById('btn-load-progress');
    dom.btnClearProgress = document.getElementById('btn-clear-progress');
}

// Utilities
function showToast(message, icon = '✅') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    
    const iconSpan = document.createElement('span');
    iconSpan.textContent = icon;
    
    const msgSpan = document.createElement('span');
    msgSpan.textContent = " " + message;
    
    toast.appendChild(iconSpan);
    toast.appendChild(msgSpan);
    
    dom.toastContainer.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.remove(); }, 3000);
}

function updateProgress(task) {
    if (!state.progress[task]) {
        state.progress[task] = true;
        const stepBadge = document.getElementById(`step-${task}`);
        if(stepBadge) stepBadge.classList.add('completed');
        
        const completedCount = Object.values(state.progress).filter(Boolean).length;
        const percentage = (completedCount / 6) * 100;
        
        dom.journeyProgress.style.width = `${percentage}%`;
        dom.progressText.textContent = `${Math.round(percentage)}% Completed`;
        
        const hint = document.getElementById('hint-pulse');
        if(hint) hint.remove();

        showToast(`Journey step completed!`, '🎉');
        updateReadiness();
    }
}

function updateReadiness() {
    let awareness = 0, preparation = 0, understanding = 0;
    
    if (state.progress.timeline) awareness += 50;
    if (state.progress.checklist) awareness += 50;
    
    if (state.progress.role) preparation += 33;
    if (state.progress.badge) preparation += 33;
    if (state.progress.reminder) preparation += 34;
    
    understanding = (state.quizScore / 5) * 80 + Math.min(state.interactions * 5, 20);
    
    dom.scoreAwareness.style.width = `${awareness}%`;
    dom.scorePreparation.style.width = `${preparation}%`;
    dom.scoreUnderstanding.style.width = `${understanding}%`;
    
    const overall = Math.round((awareness + preparation + understanding) / 3);
    dom.overallScore.textContent = `${overall}%`;
    state.overallReadiness = overall;
}

function getRandomFact() {
    return facts[Math.floor(Math.random() * facts.length)];
}

// ==========================================
// 3. Navigation
// ==========================================
function initNavigation() {
    dom.mobileBtn.addEventListener('click', () => {
        const isExpanded = dom.mobileBtn.getAttribute('aria-expanded') === 'true';
        dom.mobileBtn.setAttribute('aria-expanded', !isExpanded);
        dom.navLinksList.classList.toggle('show');
    });

    function switchSection(targetId) {
        dom.sections.forEach(sec => sec.classList.remove('active-section'));
        const targetSec = document.getElementById(targetId);
        
        if (targetSec) {
            targetSec.classList.add('active-section');
        } else {
            console.warn(`Navigation Error: Section with id '${targetId}' not found.`);
        }

        dom.navLinks.forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            if (link.getAttribute('data-section') === targetId) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('[data-section]').forEach(el => {
        el.addEventListener('click', (e) => {
            if (el.tagName === 'A' || el.closest('a')) e.preventDefault();
            const targetId = el.getAttribute('data-section');
            if (targetId) {
                switchSection(targetId);
                if (el.classList.contains('nav-link')) {
                    dom.navLinksList.classList.remove('show');
                    dom.mobileBtn.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    if (dom.navLogo) {
        dom.navLogo.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection('dashboard');
        });
    }

    switchSection('dashboard');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) dom.backToTop.classList.add('show');
        else dom.backToTop.classList.remove('show');
    });
    dom.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    
    // Set initial fact
    dom.factText.textContent = getRandomFact();
    dom.refreshFact.addEventListener('click', () => { dom.factText.textContent = getRandomFact(); });
}

// ==========================================
// 4. Role Learning
// ==========================================
function initRoleLearning() {
    dom.roleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const role = e.target.getAttribute('data-role');
            if (!role) {
                dom.roleError.textContent = "Please select a valid role.";
                dom.roleError.classList.remove('hidden');
                return;
            }
            dom.roleError.classList.add('hidden');
            state.currentRole = role;
            const data = rolesData[role];
            
            dom.roleTitle.textContent = data.title;
            dom.roleSteps.innerHTML = `<ul>${data.steps.map(s => `<li>${s}</li>`).join('')}</ul>`;
            dom.roleContent.classList.remove('hidden');
            
            dom.roleBtns.forEach(b => {
                b.classList.remove('primary-btn');
                b.classList.add('outline-btn');
            });
            e.target.classList.remove('outline-btn');
            e.target.classList.add('primary-btn');
            
            updateProgress('role');
            state.interactions++;
            updateReadiness();
        });
    });
}

// ==========================================
// 5. Election Timeline
// ==========================================
function initElectionTimeline() {
    let timelineInteractions = 0;
    timelineData.forEach((item) => {
        const div = document.createElement('div');
        div.className = 'timeline-step';
        div.setAttribute('tabindex', '0');
        div.setAttribute('role', 'button');
        div.innerHTML = `
            <div class="timeline-header">
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-meta">${item.meta}</div>
            </div>
            <div class="timeline-content">${item.desc}</div>
        `;
        
        const toggleTimeline = () => {
            const isActive = div.classList.contains('active-step');
            document.querySelectorAll('.timeline-step').forEach(step => step.classList.remove('active-step'));
            if(!isActive) {
                div.classList.add('active-step');
                timelineInteractions++;
                if(timelineInteractions >= 3) updateProgress('timeline');
            }
        };

        div.addEventListener('click', toggleTimeline);
        div.addEventListener('keypress', (e) => { if(e.key === 'Enter') toggleTimeline(); });
        dom.timelineContainer.appendChild(div);
    });
}

// ==========================================
// 6. Assistant
// ==========================================
function initAssistant() {
    function appendMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.textContent = text;
        dom.messages.appendChild(div);
        dom.messages.scrollTop = dom.messages.scrollHeight;
    }

    function processChat(input) {
        if (!input || input.trim() === '') {
            dom.chatError.textContent = "Please enter a valid question.";
            dom.chatError.classList.remove('hidden');
            return;
        }
        dom.chatError.classList.add('hidden');
        appendMessage(input, 'user');
        dom.chatInput.value = '';
        state.interactions++;
        updateReadiness();
        
        const lowerInput = input.toLowerCase();
        let response = "I am an educational assistant. I can help explain the voting process, eligibility, and polling day procedures.";
        
        if (lowerInput.includes('register') || lowerInput.includes('first time')) response = "To register, you need to be 18+ years old. Apply online via Form 6.";
        else if (lowerInput.includes('eligible') || lowerInput.includes('age')) response = "Any citizen who is 18 years of age or older is eligible to vote.";
        else if (lowerInput.includes('polling day') || lowerInput.includes('vote')) response = "On polling day, go to your designated booth with a valid ID. Use the EVM.";
        else if (lowerInput.includes('party') || lowerInput.includes('candidate')) response = "As a neutral educational assistant, I do not discuss specific political parties.";

        setTimeout(() => appendMessage(response, 'bot'), 600);
    }

    dom.chatSend.addEventListener('click', () => processChat(dom.chatInput.value));
    dom.chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processChat(dom.chatInput.value); });
    dom.quickBtns.forEach(btn => btn.addEventListener('click', (e) => processChat(e.target.textContent)));
    
    window.ElectionApp = window.ElectionApp || {};
    window.ElectionApp.processChat = processChat;
}

// ==========================================
// 7. Journey Simulator
// ==========================================
function initJourneySimulator() {
    let simCurrentIndex = 0, simMistakes = 0;

    function loadSimStep() {
        if (simCurrentIndex >= simJourneySteps.length) { showSimSummary(); return; }
        const stepData = simJourneySteps[simCurrentIndex];
        dom.simCurrentStep.textContent = simCurrentIndex + 1;
        dom.simProgressFill.style.width = `${((simCurrentIndex) / simJourneySteps.length) * 100}%`;
        
        dom.simQuestion.textContent = stepData.q;
        dom.simOptions.innerHTML = '';
        dom.simFeedbackBox.classList.add('hidden');
        dom.simNextBtn.classList.add('hidden');

        stepData.options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt-btn'; 
            btn.textContent = opt.text;
            btn.addEventListener('click', () => handleSimChoice(opt, btn));
            dom.simOptions.appendChild(btn);
        });
    }

    function handleSimChoice(opt, btn) {
        const allBtns = dom.simOptions.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach(b => b.disabled = true);
        dom.simFeedbackBox.className = 'alert mt-4';
        void dom.simFeedbackBox.offsetWidth;

        if (opt.isCorrect) {
            btn.classList.add('correct');
            dom.simFeedbackBox.classList.add('alert-success');
            dom.simFeedbackBox.innerHTML = `<strong>Correct!</strong> ${opt.feedback}`;
            dom.simNextBtn.textContent = (simCurrentIndex === simJourneySteps.length - 1) ? "Finish Journey" : "Continue Journey";
            dom.simNextBtn.classList.remove('hidden');
            dom.simProgressFill.style.width = `${((simCurrentIndex + 1) / simJourneySteps.length) * 100}%`;
        } else {
            btn.classList.add('wrong');
            dom.simFeedbackBox.classList.add('alert-warning');
            dom.simFeedbackBox.innerHTML = `<strong>Warning:</strong> ${opt.feedback} <br><br><em>Please try again to continue safely.</em>`;
            simMistakes++;
            setTimeout(() => {
                allBtns.forEach(b => { if (!b.classList.contains('wrong')) b.disabled = false; });
            }, 1500);
        }
        dom.simFeedbackBox.classList.remove('hidden');
        state.interactions++;
        updateReadiness();
    }

    if (dom.simNextBtn) dom.simNextBtn.addEventListener('click', () => { simCurrentIndex++; loadSimStep(); });

    function showSimSummary() {
        dom.simActiveArea.classList.add('hidden');
        dom.simSummaryArea.classList.remove('hidden');
        dom.simSummaryTitle.textContent = simMistakes === 0 ? "Flawless Election Journey!" : "Election Journey Completed!";
        dom.simSummaryStats.innerHTML = `You completed <strong>${simJourneySteps.length}</strong> critical steps.<br>You made <strong>${simMistakes}</strong> mistake${simMistakes !== 1 ? 's' : ''} along the way.`;
        dom.simLearningPoints.innerHTML = `<strong>Key Takeaways:</strong><ul>${simJourneySteps.map(step => `<li>${step.learning}</li>`).join('')}</ul>`;
    }

    dom.simRestart.addEventListener('click', () => {
        simCurrentIndex = 0; simMistakes = 0;
        dom.simSummaryArea.classList.add('hidden');
        dom.simActiveArea.classList.remove('hidden');
        loadSimStep();
    });

    if (dom.simActiveArea) loadSimStep();
}

// ==========================================
// 8. Quiz
// ==========================================
function initQuiz() {
    let currentQuiz = 0;

    function loadQuiz() {
        if (currentQuiz >= quizData.length) { showQuizResult(); return; }
        const qData = quizData[currentQuiz];
        dom.quizCurrentQNum.textContent = currentQuiz + 1;
        dom.quizProgressFill.style.width = `${((currentQuiz + 1) / quizData.length) * 100}%`;
        
        dom.quizQuestion.textContent = qData.q;
        dom.quizExpBox.classList.add('hidden');
        dom.quizNextBtn.classList.add('hidden');
        
        dom.quizOptions.innerHTML = '';
        
        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt-btn';
            btn.textContent = opt;
            btn.addEventListener('click', () => handleQuizAnswer(idx, qData.ans, qData.exp, btn));
            dom.quizOptions.appendChild(btn);
        });
    }

    function handleQuizAnswer(selected, correct, exp, btn) {
        const buttons = document.querySelectorAll('.quiz-opt-btn');
        buttons.forEach(b => b.disabled = true);
        dom.quizExpBox.className = 'alert mt-4';
        void dom.quizExpBox.offsetWidth;
        
        if (selected === correct) {
            btn.classList.add('correct');
            dom.quizExpBox.classList.add('alert-success');
            dom.quizExpBox.innerHTML = `<strong>Correct!</strong> ${exp}`;
            state.quizScore++;
            showToast('Correct answer!', '⭐');
        } else {
            btn.classList.add('wrong');
            buttons[correct].classList.add('correct');
            dom.quizExpBox.classList.add('alert-danger');
            dom.quizExpBox.innerHTML = `<strong>Incorrect.</strong> ${exp}`;
        }
        dom.quizExpBox.classList.remove('hidden');
        dom.quizNextBtn.classList.remove('hidden');
    }

    dom.quizNextBtn.addEventListener('click', () => { currentQuiz++; loadQuiz(); });

    function showQuizResult() {
        dom.quizArea.classList.add('hidden');
        dom.quizResultArea.classList.remove('hidden');
        dom.quizScoreTitle.textContent = `You scored ${state.quizScore} out of ${quizData.length}!`;
        dom.quizExplanation.textContent = state.quizScore >= 4 ? "Excellent understanding!" : "Good attempt! Review the guides to improve.";
        updateProgress('quiz');
        updateReadiness();
    }

    dom.quizRestart.addEventListener('click', () => {
        currentQuiz = 0; state.quizScore = 0;
        dom.quizArea.classList.remove('hidden');
        dom.quizResultArea.classList.add('hidden');
        loadQuiz();
        updateReadiness();
    });

    loadQuiz();
}

// ==========================================
// 9. Checklist
// ==========================================
function initChecklist() {
    dom.checkboxes.forEach(chk => {
        chk.addEventListener('change', () => {
            const checkedCount = Array.from(dom.checkboxes).filter(c => c.checked).length;
            if(chk.checked) showToast(`Checklist updated (${checkedCount}/${dom.checkboxes.length})`, '📝');
            if (checkedCount === dom.checkboxes.length) updateProgress('checklist');
        });
    });
}

// ==========================================
// 10. Civic Badge
// ==========================================
function initCivicBadge() {
    const ctx = dom.badgeCanvas.getContext('2d');
    let uploadedImg = new Image();

    dom.imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        dom.badgeError.classList.add('hidden');
        
        if (file) {
            if (!['image/jpeg', 'image/png'].includes(file.type)) {
                dom.badgeError.textContent = "Invalid file type. Please upload a PNG or JPEG.";
                dom.badgeError.classList.remove('hidden');
                dom.imageUpload.value = '';
                return;
            }
            
            if (file.size > 2 * 1024 * 1024) {
                dom.badgeError.textContent = "File is too large. Please upload an image under 2MB.";
                dom.badgeError.classList.remove('hidden');
                dom.imageUpload.value = '';
                return;
            }

            dom.fileNameSpan.textContent = file.name;
            dom.genBadgeBtn.disabled = false;
            
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedImg.src = event.target.result;
                dom.previewImg.src = event.target.result;
                dom.badgePreview.classList.remove('hidden');
                dom.canvasWrap.classList.add('hidden');
            };
            reader.readAsDataURL(file);
        }
    });

    dom.genBadgeBtn.addEventListener('click', () => {
        if (!uploadedImg.src) return;
        dom.genBadgeBtn.disabled = true;
        dom.badgeLoader.classList.remove('hidden');
        dom.canvasWrap.classList.add('hidden');
        
        setTimeout(() => {
            dom.badgeLoader.classList.add('hidden');
            dom.canvasWrap.classList.remove('hidden');
            dom.genBadgeBtn.disabled = false;
            
            const gradient = ctx.createLinearGradient(0, 0, dom.badgeCanvas.width, dom.badgeCanvas.height);
            gradient.addColorStop(0, '#1e3a8a');
            gradient.addColorStop(1, '#3b82f6');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, dom.badgeCanvas.width, dom.badgeCanvas.height);
            
            ctx.save();
            ctx.beginPath();
            ctx.arc(dom.badgeCanvas.width / 2, 170, 110, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            
            const scale = Math.max(220 / uploadedImg.width, 220 / uploadedImg.height);
            const x = (dom.badgeCanvas.width / 2) - (uploadedImg.width / 2) * scale;
            const y = 170 - (uploadedImg.height / 2) * scale;
            
            ctx.drawImage(uploadedImg, x, y, uploadedImg.width * scale, uploadedImg.height * scale);
            ctx.restore();
            
            ctx.beginPath();
            ctx.arc(dom.badgeCanvas.width / 2, 170, 110, 0, Math.PI * 2);
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
            
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 28px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('RESPONSIBLE VOTER', dom.badgeCanvas.width / 2, 330);
            
            ctx.font = '16px Inter, sans-serif';
            ctx.fillStyle = '#bae6fd'; 
            ctx.fillText('ElectionPath AI - Civic Education', dom.badgeCanvas.width / 2, 360);
            
            ctx.fillStyle = '#fde047';
            ctx.font = '24px Inter';
            ctx.fillText('★', 60, 60);
            ctx.fillText('★', dom.badgeCanvas.width - 60, 60);

            updateProgress('badge');
        }, 1500);
    });

    dom.downloadBadgeBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'Civic_Participation_Badge.png';
        link.href = dom.badgeCanvas.toDataURL('image/png');
        link.click();
        showToast('Badge downloaded!', '🏅');
    });
}

// ==========================================
// 11. Reminders
// ==========================================
function initReminders() {
    dom.exportIcsBtn.addEventListener('click', () => {
        const icsData = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//ElectionPath AI//EN\nBEGIN:VEVENT\nSUMMARY:Election Polling Day Reminder\nDESCRIPTION:Remember to cast your vote! Carry your Voter ID or valid photo ID. Note: Verify exact polling dates with official election authorities.\nDTSTART:${new Date().getFullYear()}0501T080000\nDTEND:${new Date().getFullYear()}0501T180000\nEND:VEVENT\nEND:VCALENDAR`;
        const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = 'polling_day_reminder.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        updateProgress('reminder');
    });
}

// ==========================================
// 12. Firebase / Google Services
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyCESrOtV3lsYi1rC-lbESTVpTFeoHhDoCY",
    authDomain: "election-path.firebaseapp.com",
    projectId: "election-path",
    storageBucket: "election-path.firebasestorage.app",
    messagingSenderId: "84749620177",
    appId: "1:84749620177:web:7eb2c31b13633b56e446f0"
};

let db = null;
const tempUserId = "user_" + Math.random().toString(36).substr(2, 9);

function initFirebase() {
    if (firebaseConfig.apiKey && typeof firebase !== 'undefined') {
        try {
            firebase.initializeApp(firebaseConfig);
            db = firebase.firestore();
            console.log("Firebase initialized successfully.");
        } catch (e) {
            console.warn("Firebase initialization failed:", e);
        }
    } else {
        console.warn("Firebase Config missing or Firebase script not loaded. Cloud Sync will run in offline simulation mode.");
    }

    if (dom.firebaseStatus) {
        if (db) {
            dom.firebaseStatus.className = 'alert alert-success mt-2';
            dom.firebaseStatus.innerHTML = '<strong>Firebase Status:</strong> Connected';
        } else if (firebaseConfig.apiKey) {
            dom.firebaseStatus.className = 'alert alert-danger mt-2';
            dom.firebaseStatus.innerHTML = '<strong>Firebase Status:</strong> Error initializing';
        } else {
            dom.firebaseStatus.className = 'alert alert-warning mt-2';
            dom.firebaseStatus.innerHTML = '<strong>Firebase Status:</strong> Not configured (Local mode)';
        }
    }

    if (dom.btnSaveProgress) dom.btnSaveProgress.addEventListener('click', saveProgressToFirebase);
    if (dom.btnLoadProgress) dom.btnLoadProgress.addEventListener('click', loadProgressFromFirebase);
    if (dom.btnClearProgress) dom.btnClearProgress.addEventListener('click', clearFirebaseProgress);
}

async function saveProgressToFirebase() {
    if (db) {
        try {
            await db.collection("learning_sessions").doc(tempUserId).set(state);
            showToast("Progress successfully saved to Firebase Cloud!", "☁️");
        } catch (error) {
            console.error("Firebase save error:", error);
            showToast("Failed to save progress to Firebase.", "❌");
        }
    } else {
        localStorage.setItem('electionPathState', JSON.stringify(state));
        showToast("Progress saved locally (Firebase Config missing).", "💾");
    }
}

async function loadProgressFromFirebase() {
    if (db) {
        try {
            const doc = await db.collection("learning_sessions").doc(tempUserId).get();
            if (doc.exists) {
                state = doc.data();
                showToast("Progress loaded from Firebase!", "☁️");
                applyLoadedState();
            } else {
                showToast("No saved progress found.", "⚠️");
            }
        } catch (error) {
            console.error("Firebase load error:", error);
            showToast("Failed to load progress from Firebase.", "❌");
        }
    } else {
        const localState = localStorage.getItem('electionPathState');
        if (localState) {
            state = JSON.parse(localState);
            showToast("Progress loaded locally.", "💾");
            applyLoadedState();
        } else {
            showToast("No saved progress found locally.", "⚠️");
        }
    }
}

function applyLoadedState() {
    Object.keys(state.progress).forEach(key => {
        if (state.progress[key]) {
            state.progress[key] = false; // Reset temporarily to trigger updateProgress
            updateProgress(key);
        }
    });
    updateReadiness();
}

function clearFirebaseProgress() {
    state = { progress: { role: false, timeline: false, quiz: false, checklist: false, badge: false, reminder: false }, quizScore: 0, interactions: 0, currentRole: null };
    localStorage.removeItem('electionPathState');
    if (db) db.collection("learning_sessions").doc(tempUserId).delete().catch(()=>console.log("No remote doc"));
    location.reload();
}

// ==========================================
// 13. Testing / App Checks
// ==========================================
function initTestingHooks() {
    window.ElectionApp = window.ElectionApp || {};
    window.ElectionApp.state = state;
    window.ElectionApp.updateProgress = updateProgress;
    window.ElectionApp.saveProgressToFirebase = saveProgressToFirebase;
    window.ElectionApp.loadProgressFromFirebase = loadProgressFromFirebase;
}

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
    initDomCache();
    initFirebase();
    initNavigation();
    initRoleLearning();
    initElectionTimeline();
    initAssistant();
    initJourneySimulator();
    initQuiz();
    initChecklist();
    initCivicBadge();
    initReminders();
    initTestingHooks();
});
