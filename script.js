// Data and State
const state = {
    progress: {
        role: false,
        timeline: false,
        quiz: false,
        checklist: false,
        badge: false,
        reminder: false
    },
    quizScore: 0,
    interactions: 0
};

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
            "<strong>1. Register:</strong> Ensure you are 18+ and register online via the official portal (e.g., Form 6).",
            "<strong>2. Verification:</strong> Check your name in the Electoral Roll.",
            "<strong>3. ID Preparation:</strong> Get your Voter ID (EPIC) or keep an approved alternate photo ID ready.",
            "<strong>4. Voting Day:</strong> Find your polling booth, stand in line, and cast your vote using the EVM. Verify your choice on the VVPAT machine."
        ]
    },
    "student": {
        title: "Student Guide",
        steps: [
            "<strong>1. Awareness:</strong> Educate yourself about the democratic process and the importance of voting.",
            "<strong>2. Registration:</strong> If you are turning 18, apply for your Voter ID as early as possible.",
            "<strong>3. Address:</strong> Ensure you are registered in the constituency where you currently reside.",
            "<strong>4. Participation:</strong> Encourage peers and family to participate in the electoral process safely and legally."
        ]
    },
    "citizen": {
        title: "General Citizen Guide",
        steps: [
            "<strong>1. Verify Details:</strong> Regularly check your name on the electoral roll to avoid last-minute surprises.",
            "<strong>2. Update Info:</strong> If you shift residence, transfer your registration using the appropriate form.",
            "<strong>3. Know Polling Booth:</strong> Check the location of your designated polling station beforehand.",
            "<strong>4. Ethical Voting:</strong> Vote without any external influence, intimidation, or inducement."
        ]
    },
    "candidate": {
        title: "Candidate Guide (Educational)",
        steps: [
            "<strong>1. Eligibility:</strong> Must be an elector, typically 25+ years of age for Lok Sabha/Assembly, and free of disqualifications.",
            "<strong>2. Nomination:</strong> File nomination papers before the Returning Officer with required deposits and affidavits.",
            "<strong>3. Campaign Rules:</strong> Adhere strictly to the Model Code of Conduct (MCC). Maintain transparent expenditure records.",
            "<strong>4. Polling & Counting:</strong> Candidates may appoint polling and counting agents to observe the process neutrally.",
            "<strong>5. Result:</strong> Await the Returning Officer's official declaration of results after counting."
        ]
    }
};

const timelineData = [
    { title: "Voter Registration", desc: "Citizens enroll their names in the electoral roll. You must be 18+ to register.", meta: "Crucial Step" },
    { title: "Notification of Election", desc: "The Election Commission officially announces the election dates and schedule.", meta: "Official Start" },
    { title: "Candidate Nomination", desc: "Candidates file their nomination papers and affidavits disclosing criminal records and assets.", meta: "Candidate Phase" },
    { title: "Scrutiny & Withdrawal", desc: "Nominations are checked for validity, and candidates have a window to withdraw.", meta: "Finalizing Candidates" },
    { title: "Campaign Period", desc: "Candidates present their manifestos. Campaigning ends strictly 48 hours before polling begins.", meta: "Model Code Applies" },
    { title: "Polling Day", desc: "Voters cast their votes using EVMs and verify via VVPATs at designated booths.", meta: "Action Day" },
    { title: "Counting of Votes", desc: "Votes are counted under strict security and supervision of the Returning Officer.", meta: "Results" },
    { title: "Declaration of Result", desc: "The Returning Officer officially declares the winning candidate.", meta: "Conclusion" }
];

const simJourneySteps = [
    {
        q: "The Election Commission has announced the election dates. What is your very first step to ensure you can vote?",
        options: [
            { text: "Wait for the voting slip to arrive at my house.", isCorrect: false, feedback: "Voting slips are only delivered to registered voters. If you aren't registered or your name isn't on the roll, you won't get one." },
            { text: "Verify my name in the official Electoral Roll.", isCorrect: true, feedback: "Excellent! Checking the electoral roll online or via SMS ensures you are officially registered to vote in your constituency." },
            { text: "Go to the nearest polling booth immediately.", isCorrect: false, feedback: "Polling booths are only active on election day. You need to verify your registration first." }
        ],
        learning: "Always verify your name in the electoral roll well in advance of the election."
    },
    {
        q: "You verified your name in the roll. Tomorrow is polling day. What should you prepare tonight?",
        options: [
            { text: "Only memorize the name of the candidate I want to vote for.", isCorrect: false, feedback: "While knowing your choice is good, you must carry official identification to the booth." },
            { text: "Keep my Voter ID (EPIC) or an approved photo ID ready.", isCorrect: true, feedback: "Correct! You must present a valid, approved photo ID to the polling officials to cast your vote." },
            { text: "Print my own ballot paper at home.", isCorrect: false, feedback: "Ballots are strictly provided at the booth (via EVMs). Bringing outside voting material is illegal." }
        ],
        learning: "Keep your Voter ID or an approved alternate photo ID ready before polling day."
    },
    {
        q: "You arrive at the polling booth. What is the correct sequence of actions inside?",
        options: [
            { text: "Go straight to the EVM and press a button.", isCorrect: false, feedback: "You must first be verified by the polling officers and get your finger inked." },
            { text: "Show ID to Polling Officer 1, get finger inked by Officer 2, sign the register, then vote at the EVM.", isCorrect: true, feedback: "Perfect! This strict sequence ensures verifying your identity, preventing double voting (ink), and maintaining secret ballot." },
            { text: "Hand my ID to the security guard and cast my vote on my phone.", isCorrect: false, feedback: "Mobile phones are not allowed inside, and voting must happen on the official EVM." }
        ],
        learning: "Follow the strict verification sequence inside the booth: ID check, ink, signature, then EVM."
    },
    {
        q: "You press the blue button next to your chosen candidate on the EVM. What should you do next to confirm your vote?",
        options: [
            { text: "Look at the VVPAT machine window to see the printed slip for 7 seconds.", isCorrect: true, feedback: "Spot on! The VVPAT (Voter Verified Paper Audit Trail) prints a slip showing your choice, confirming the EVM recorded it correctly." },
            { text: "Take a selfie with the EVM to show my friends.", isCorrect: false, feedback: "Photography is strictly prohibited inside the voting compartment to maintain ballot secrecy." },
            { text: "Ask the polling officer if my vote went to the right person.", isCorrect: false, feedback: "Your vote is secret. The officer cannot and should not know who you voted for." }
        ],
        learning: "Always verify your vote by checking the VVPAT slip immediately after pressing the EVM button."
    }
];

const quizData = [
    {
        q: "What is the minimum age to be eligible to vote in general elections in India?",
        options: ["16", "18", "21", "25"],
        ans: 1,
        exp: "Every citizen who is 18 years old on the qualifying date is eligible to enroll as a voter."
    },
    {
        q: "What does VVPAT stand for?",
        options: ["Voter Verified Paper Audit Trail", "Voting Verification Process And Technique", "Visual Voter Print Audit Trail", "Verified Voting Paper Assessment Tool"],
        ans: 0,
        exp: "VVPAT allows voters to verify that their vote was cast correctly by viewing a printed slip."
    },
    {
        q: "Which document is essential to cast a vote on polling day?",
        options: ["Ration Card only", "Name in Electoral Roll + Valid ID", "Birth Certificate", "Electricity Bill"],
        ans: 1,
        exp: "Having your name in the electoral roll is mandatory. A valid ID is used to verify your identity at the booth."
    },
    {
        q: "Who conducts the national and state elections in India?",
        options: ["Supreme Court", "Parliament", "Election Commission of India", "President"],
        ans: 2,
        exp: "The Election Commission of India is an autonomous constitutional authority responsible for administering election processes neutrally."
    },
    {
        q: "What is the Model Code of Conduct?",
        options: ["A dress code for voters", "Rules for candidates and parties during elections", "Guidelines for media reporting", "Instructions for EVM manufacturing"],
        ans: 1,
        exp: "It is a set of guidelines issued for the conduct of political parties and candidates to ensure free and fair elections."
    }
];

let currentQuiz = 0;

// UI Utilities
function showToast(message, icon = '✅') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);
    
    // Remove after animation finishes
    setTimeout(() => {
        if(toast.parentElement) toast.remove();
    }, 3000);
}

function updateProgress(task) {
    if (!state.progress[task]) {
        state.progress[task] = true;
        document.getElementById(`step-${task}`).classList.add('completed');
        
        const completedCount = Object.values(state.progress).filter(Boolean).length;
        const percentage = (completedCount / 6) * 100;
        
        document.getElementById('journey-progress').style.width = `${percentage}%`;
        document.getElementById('progress-text').innerText = `${Math.round(percentage)}% Completed`;
        
        // Remove hint pulse when user starts interacting
        const hint = document.getElementById('hint-pulse');
        if(hint) hint.remove();

        showToast(`Journey step completed!`, '🎉');
        updateReadiness();
    }
}

function updateReadiness() {
    let awareness = 0;
    if (state.progress.timeline) awareness += 50;
    if (state.progress.checklist) awareness += 50;
    
    let preparation = 0;
    if (state.progress.role) preparation += 33;
    if (state.progress.badge) preparation += 33;
    if (state.progress.reminder) preparation += 34;
    
    let understanding = (state.quizScore / 5) * 80 + Math.min(state.interactions * 5, 20);
    
    document.getElementById('score-awareness').style.width = `${awareness}%`;
    document.getElementById('score-preparation').style.width = `${preparation}%`;
    document.getElementById('score-understanding').style.width = `${understanding}%`;
    
    const overall = Math.round((awareness + preparation + understanding) / 3);
    document.getElementById('overall-score').innerText = `${overall}%`;
}

function getRandomFact() {
    return facts[Math.floor(Math.random() * facts.length)];
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    
    // Fact Card
    document.getElementById('fact-text').innerText = getRandomFact();
    document.getElementById('refresh-fact').addEventListener('click', () => {
        document.getElementById('fact-text').innerText = getRandomFact();
    });

    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinksList = document.getElementById('nav-links');
    mobileBtn.addEventListener('click', () => {
        navLinksList.classList.toggle('show');
    });

    // Section Switching Logic
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    function switchSection(targetId) {
        // Hide all sections
        sections.forEach(sec => sec.classList.remove('active-section'));
        
        // Show target section
        const targetSec = document.getElementById(targetId);
        if (targetSec) {
            targetSec.classList.add('active-section');
        } else {
            console.warn(`Navigation Error: Section with id '${targetId}' not found.`);
        }

        // Update nav links active state
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === targetId) {
                link.classList.add('active');
            }
        });
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Handle all elements with data-section attribute
    document.querySelectorAll('[data-section]').forEach(el => {
        el.addEventListener('click', (e) => {
            // Prevent default if it's an anchor
            if (el.tagName === 'A' || el.closest('a')) {
                e.preventDefault();
            }
            
            const targetId = el.getAttribute('data-section');
            if (targetId) {
                switchSection(targetId);
                
                // Close mobile menu if a nav-link was clicked
                if (el.classList.contains('nav-link')) {
                    const navLinksList = document.getElementById('nav-links');
                    if (navLinksList) navLinksList.classList.remove('show');
                }
            }
        });
    });

    // Logo click to dashboard
    const navLogo = document.querySelector('.nav-logo');
    if (navLogo) {
        navLogo.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection('dashboard');
        });
    }

    // Default view
    switchSection('dashboard');

    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 1. Setup Roles
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const role = e.target.getAttribute('data-role');
            const data = rolesData[role];
            document.getElementById('role-title').innerText = data.title;
            document.getElementById('role-steps').innerHTML = `<ul>${data.steps.map(s => `<li>${s}</li>`).join('')}</ul>`;
            document.getElementById('role-content').classList.remove('hidden');
            
            document.querySelectorAll('.role-btn').forEach(b => {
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

    // 2. Setup Timeline (Accordion)
    const timelineContainer = document.getElementById('timeline-container');
    let timelineInteractions = 0;
    
    timelineData.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'timeline-step';
        div.innerHTML = `
            <div class="timeline-header">
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-meta">${item.meta}</div>
            </div>
            <div class="timeline-content">${item.desc}</div>
        `;
        
        div.addEventListener('click', () => {
            const isActive = div.classList.contains('active-step');
            // Close all
            document.querySelectorAll('.timeline-step').forEach(step => step.classList.remove('active-step'));
            
            // Toggle clicked
            if(!isActive) {
                div.classList.add('active-step');
                timelineInteractions++;
                if(timelineInteractions >= 3) {
                    updateProgress('timeline');
                }
            }
        });

        timelineContainer.appendChild(div);
    });

    // 3. Setup Interactive Simulator
    let simCurrentIndex = 0;
    let simMistakes = 0;

    const simActiveArea = document.getElementById('sim-active-area');
    const simSummaryArea = document.getElementById('sim-summary-area');
    const simQuestion = document.getElementById('sim-question');
    const simOptions = document.getElementById('sim-options');
    const simFeedbackBox = document.getElementById('sim-feedback-box');
    const simNextBtn = document.getElementById('sim-next-btn');
    const simProgressFill = document.getElementById('sim-progress-fill');
    const simCurrentStepSpan = document.getElementById('sim-current-step');
    const simTotalStepsSpan = document.getElementById('sim-total-steps');

    if (simTotalStepsSpan) {
        simTotalStepsSpan.innerText = simJourneySteps.length;
    }

    function loadSimStep() {
        if (simCurrentIndex >= simJourneySteps.length) {
            showSimSummary();
            return;
        }

        const stepData = simJourneySteps[simCurrentIndex];
        if (simCurrentStepSpan) simCurrentStepSpan.innerText = simCurrentIndex + 1;
        if (simProgressFill) simProgressFill.style.width = `${((simCurrentIndex) / simJourneySteps.length) * 100}%`;
        
        simQuestion.innerText = stepData.q;
        simOptions.innerHTML = '';
        simFeedbackBox.classList.add('hidden');
        simNextBtn.classList.add('hidden');

        stepData.options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt-btn'; // reuse quiz option style
            btn.innerText = opt.text;
            btn.addEventListener('click', () => handleSimChoice(opt, btn, stepData));
            simOptions.appendChild(btn);
        });
    }

    function handleSimChoice(opt, btn, stepData) {
        const allBtns = simOptions.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach(b => b.disabled = true);

        simFeedbackBox.className = 'alert mt-4';
        void simFeedbackBox.offsetWidth;

        if (opt.isCorrect) {
            btn.classList.add('correct');
            simFeedbackBox.classList.add('alert-success');
            simFeedbackBox.innerHTML = `<strong>Correct!</strong> ${opt.feedback}`;
            simNextBtn.innerText = (simCurrentIndex === simJourneySteps.length - 1) ? "Finish Journey" : "Continue Journey";
            simNextBtn.classList.remove('hidden');
            if (simProgressFill) simProgressFill.style.width = `${((simCurrentIndex + 1) / simJourneySteps.length) * 100}%`;
        } else {
            btn.classList.add('wrong');
            simFeedbackBox.classList.add('alert-warning');
            simFeedbackBox.innerHTML = `<strong>Warning:</strong> ${opt.feedback} <br><br><em>Please try again to continue safely.</em>`;
            simMistakes++;
            
            setTimeout(() => {
                allBtns.forEach(b => {
                    if (!b.classList.contains('wrong')) {
                        b.disabled = false;
                    }
                });
            }, 1500);
        }
        
        simFeedbackBox.classList.remove('hidden');
        state.interactions++;
        updateReadiness();
    }

    if (simNextBtn) {
        simNextBtn.addEventListener('click', () => {
            simCurrentIndex++;
            loadSimStep();
        });
    }

    function showSimSummary() {
        simActiveArea.classList.add('hidden');
        simSummaryArea.classList.remove('hidden');

        document.getElementById('sim-summary-title').innerText = simMistakes === 0 
            ? "Flawless Election Journey!" 
            : "Election Journey Completed!";

        document.getElementById('sim-summary-stats').innerHTML = `
            You completed <strong>${simJourneySteps.length}</strong> critical steps.<br>
            You made <strong>${simMistakes}</strong> mistake${simMistakes !== 1 ? 's' : ''} along the way.
        `;

        const learningList = simJourneySteps.map(step => `<li>${step.learning}</li>`).join('');
        document.getElementById('sim-learning-points').innerHTML = `
            <strong>Key Takeaways:</strong>
            <ul>${learningList}</ul>
        `;
    }

    const simRestartBtn = document.getElementById('sim-restart');
    if (simRestartBtn) {
        simRestartBtn.addEventListener('click', () => {
            simCurrentIndex = 0;
            simMistakes = 0;
            simSummaryArea.classList.add('hidden');
            simActiveArea.classList.remove('hidden');
            loadSimStep();
        });
    }

    if (simActiveArea) {
        loadSimStep();
    }

    // 4. Setup Chatbot
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const messages = document.getElementById('chat-messages');

    function appendMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.innerText = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function processChat(input) {
        appendMessage(input, 'user');
        chatInput.value = '';
        state.interactions++;
        updateReadiness();
        
        const lowerInput = input.toLowerCase();
        let response = "I am an educational assistant. I can help explain the voting process, eligibility, and polling day procedures.";
        
        if (lowerInput.includes('register') || lowerInput.includes('first time')) {
            response = "To register, you need to be 18+ years old. You can apply online via the official voter portal using Form 6.";
        } else if (lowerInput.includes('eligible') || lowerInput.includes('age')) {
            response = "Any citizen who is 18 years of age or older on the qualifying date, and not otherwise disqualified, is eligible to vote.";
        } else if (lowerInput.includes('polling day') || lowerInput.includes('vote') || lowerInput.includes('happen')) {
            response = "On polling day, go to your designated booth with a valid ID. You will use the Electronic Voting Machine (EVM) to cast your vote and verify it on the VVPAT.";
        } else if (lowerInput.includes('evm') || lowerInput.includes('vvpat')) {
            response = "An EVM (Electronic Voting Machine) is used to cast votes electronically. A VVPAT prints a paper slip to help you verify your vote was recorded correctly.";
        } else if (lowerInput.includes('party') || lowerInput.includes('candidate')) {
            response = "As a neutral educational assistant, I do not discuss specific political parties or candidates. I can only explain the general election process.";
        }

        setTimeout(() => appendMessage(response, 'bot'), 600);
    }

    chatSend.addEventListener('click', () => {
        if (chatInput.value.trim() !== '') processChat(chatInput.value);
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && chatInput.value.trim() !== '') processChat(chatInput.value);
    });

    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', (e) => processChat(e.target.innerText));
    });

    // 5. Setup Quiz
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const expBox = document.getElementById('quiz-explanation-box');

    function loadQuiz() {
        if (currentQuiz >= quizData.length) {
            showQuizResult();
            return;
        }
        
        const qData = quizData[currentQuiz];
        document.getElementById('current-q-num').innerText = currentQuiz + 1;
        document.getElementById('quiz-progress-fill').style.width = `${((currentQuiz + 1) / quizData.length) * 100}%`;
        
        document.getElementById('quiz-question').innerText = qData.q;
        expBox.classList.add('hidden');
        quizNextBtn.classList.add('hidden');
        
        const optsContainer = document.getElementById('quiz-options');
        optsContainer.innerHTML = '';
        
        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-opt-btn';
            btn.innerText = opt;
            btn.addEventListener('click', () => handleQuizAnswer(idx, qData.ans, qData.exp, btn));
            optsContainer.appendChild(btn);
        });
    }

    function handleQuizAnswer(selected, correct, exp, btn) {
        const buttons = document.querySelectorAll('.quiz-opt-btn');
        buttons.forEach(b => b.disabled = true);
        
        expBox.className = 'alert mt-4'; // Reset classes
        void expBox.offsetWidth; // Trigger reflow
        
        if (selected === correct) {
            btn.classList.add('correct');
            expBox.classList.add('alert-success');
            expBox.innerHTML = `<strong>Correct!</strong> ${exp}`;
            state.quizScore++;
            showToast('Correct answer!', '⭐');
        } else {
            btn.classList.add('wrong');
            buttons[correct].classList.add('correct');
            expBox.classList.add('alert-danger');
            expBox.innerHTML = `<strong>Incorrect.</strong> ${exp}`;
        }
        
        expBox.classList.remove('hidden');
        quizNextBtn.classList.remove('hidden');
    }

    quizNextBtn.addEventListener('click', () => {
        currentQuiz++;
        loadQuiz();
    });

    function showQuizResult() {
        document.getElementById('quiz-area').classList.add('hidden');
        const resArea = document.getElementById('quiz-result-area');
        resArea.classList.remove('hidden');
        
        document.getElementById('quiz-score-title').innerText = `You scored ${state.quizScore} out of ${quizData.length}!`;
        document.getElementById('quiz-explanation').innerText = state.quizScore >= 4 
            ? "Excellent! You have a strong understanding of the election process." 
            : "Good attempt! Review the Timeline and Role Guides to improve your knowledge.";
        
        updateProgress('quiz');
        updateReadiness();
    }

    document.getElementById('quiz-restart').addEventListener('click', () => {
        currentQuiz = 0;
        state.quizScore = 0;
        document.getElementById('quiz-area').classList.remove('hidden');
        document.getElementById('quiz-result-area').classList.add('hidden');
        loadQuiz();
        updateReadiness();
    });

    loadQuiz();

    // 6. Setup Checklist
    const checkboxes = document.querySelectorAll('.task-check');
    checkboxes.forEach(chk => {
        chk.addEventListener('change', () => {
            const checkedCount = Array.from(checkboxes).filter(c => c.checked).length;
            if(chk.checked) showToast(`Checklist updated (${checkedCount}/${checkboxes.length})`, '📝');
            
            const allChecked = checkedCount === checkboxes.length;
            if (allChecked) updateProgress('checklist');
        });
    });

    // 7. ICS Export
    document.getElementById('export-ics').addEventListener('click', () => {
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

    // 8. Badge Generation (Canvas)
    const fileInput = document.getElementById('image-upload');
    const genBtn = document.getElementById('generate-badge');
    const previewDiv = document.getElementById('badge-preview');
    const previewImg = document.getElementById('preview-img');
    const canvasWrap = document.getElementById('canvas-wrapper');
    const badgeLoader = document.getElementById('badge-loader');
    const canvas = document.getElementById('badge-canvas');
    const ctx = canvas.getContext('2d');
    let uploadedImg = new Image();

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            document.getElementById('file-name').innerText = file.name;
            genBtn.disabled = false;
            
            const reader = new FileReader();
            reader.onload = function(event) {
                uploadedImg.src = event.target.result;
                previewImg.src = event.target.result;
                previewDiv.classList.remove('hidden');
                canvasWrap.classList.add('hidden'); // hide previous badge if any
            };
            reader.readAsDataURL(file);
        }
    });

    genBtn.addEventListener('click', () => {
        if (!uploadedImg.src) return;
        
        genBtn.disabled = true;
        badgeLoader.classList.remove('hidden');
        canvasWrap.classList.add('hidden');
        
        // Simulate loading time for visual feedback
        setTimeout(() => {
            badgeLoader.classList.add('hidden');
            canvasWrap.classList.remove('hidden');
            genBtn.disabled = false;
            
            // Draw gradient background
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, '#1e3a8a'); // dark blue
            gradient.addColorStop(1, '#3b82f6'); // light blue
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw image container (rounded circle effect via clipping)
            ctx.save();
            ctx.beginPath();
            ctx.arc(canvas.width / 2, 170, 110, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            
            const scale = Math.max(220 / uploadedImg.width, 220 / uploadedImg.height);
            const x = (canvas.width / 2) - (uploadedImg.width / 2) * scale;
            const y = 170 - (uploadedImg.height / 2) * scale;
            
            ctx.drawImage(uploadedImg, x, y, uploadedImg.width * scale, uploadedImg.height * scale);
            ctx.restore();
            
            // Draw borders
            ctx.beginPath();
            ctx.arc(canvas.width / 2, 170, 110, 0, Math.PI * 2);
            ctx.lineWidth = 6;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
            
            // Draw text
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 28px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('RESPONSIBLE VOTER', canvas.width / 2, 330);
            
            ctx.font = '16px Inter, sans-serif';
            ctx.fillStyle = '#bae6fd'; 
            ctx.fillText('ElectionPath AI - Civic Education', canvas.width / 2, 360);
            
            // Decorative marks
            ctx.fillStyle = '#fde047'; // yellow star
            ctx.font = '24px Inter';
            ctx.fillText('★', 60, 60);
            ctx.fillText('★', canvas.width - 60, 60);

            updateProgress('badge');
        }, 1500); // 1.5s simulated loading
    });

    document.getElementById('download-badge').addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'Civic_Participation_Badge.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('Badge downloaded!', '🏅');
    });
});
