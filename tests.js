// ==========================================
// ELECTIONPATH AI - LIGHTWEIGHT TEST RUNNER
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const btnRunTests = document.getElementById('btn-run-tests');
    const testResultsBox = document.getElementById('test-results');

    if (!btnRunTests || !testResultsBox) return;

    btnRunTests.addEventListener('click', () => {
        btnRunTests.disabled = true;
        btnRunTests.innerText = "Running Checks...";
        testResultsBox.classList.remove('hidden');
        testResultsBox.classList.remove('alert-info', 'alert-danger', 'alert-success');
        testResultsBox.classList.add('alert-info');
        testResultsBox.innerHTML = `<em>Initializing diagnostics...</em>`;

        let passed = 0;
        let total = 9;
        let log = [];

        // Simple delay to simulate async test runner
        setTimeout(() => {
            // Test 1: Navigation switching
            if (document.querySelectorAll('.nav-link').length > 0 && document.querySelectorAll('.section').length > 0) {
                passed++;
                log.push("✅ Navigation switching elements found.");
            } else {
                log.push("❌ Navigation switching elements missing.");
            }

            // Test 2: Quiz loading
            if (typeof quizData !== 'undefined' && quizData.length > 0 && document.getElementById('quiz-options')) {
                passed++;
                log.push("✅ Quiz loading data and elements present.");
            } else {
                log.push("❌ Quiz loading data or elements missing.");
            }

            // Test 3: Readiness score calculation
            if (typeof updateReadiness === 'function' && document.getElementById('overall-score')) {
                passed++;
                log.push("✅ Readiness score calculation logic exists.");
            } else {
                log.push("❌ Readiness score calculation missing.");
            }

            // Test 4: Simulator flow
            if (typeof simJourneySteps !== 'undefined' && simJourneySteps.length > 0 && document.getElementById('sim-active-area')) {
                passed++;
                log.push("✅ Simulator flow components loaded.");
            } else {
                log.push("❌ Simulator flow components missing.");
            }

            // Test 5: Checklist generation
            if (document.querySelectorAll('.task-check').length > 0) {
                passed++;
                log.push("✅ Checklist generation elements loaded.");
            } else {
                log.push("❌ Checklist elements missing.");
            }

            // Test 6: Badge upload container exists
            const canvas = document.getElementById('badge-canvas');
            const fileInput = document.getElementById('image-upload');
            if (canvas && fileInput) {
                passed++;
                log.push("✅ Badge upload container and canvas exist.");
            } else {
                log.push("❌ Badge upload container missing.");
            }

            // Test 7: Reminder export function exists
            const exportBtn = document.getElementById('export-ics');
            if (exportBtn) {
                passed++;
                log.push("✅ Reminder export button exists.");
            } else {
                log.push("❌ Reminder export button missing.");
            }

            // Test 8: Firebase save/load functions exist
            if (typeof saveProgressToFirebase === 'function' && typeof loadProgressFromFirebase === 'function') {
                passed++;
                log.push("✅ Firebase save/load functions exist.");
            } else {
                log.push("❌ Firebase save/load functions missing.");
            }

            // Test 9: Accessibility essentials exist (aria-labels, main tags)
            const hasMain = document.querySelector('main') !== null;
            const hasAria = document.querySelectorAll('[aria-label]').length > 0;
            if (hasMain && hasAria) {
                passed++;
                log.push("✅ Accessibility essentials (aria-labels, main tags) exist.");
            } else {
                log.push("❌ Accessibility essentials missing.");
            }

            // Output Results
            const successRate = passed === total;
            testResultsBox.className = `alert mt-2 text-left ${successRate ? 'alert-success' : 'alert-danger'}`;
            
            let outputHTML = `<strong>Test Results: ${passed}/${total} app checks passed</strong><br><br>`;
            outputHTML += `<ul style="margin: 0; padding-left: 20px; font-size: 0.9rem;">`;
            log.forEach(msg => {
                outputHTML += `<li>${msg}</li>`;
            });
            outputHTML += `</ul>`;

            testResultsBox.innerHTML = outputHTML;
            btnRunTests.innerText = "Run App Checks";
            btnRunTests.disabled = false;

        }, 1200); // 1.2s simulated delay
    });
});
