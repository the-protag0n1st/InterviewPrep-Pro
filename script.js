var currentRole = "", currentDifficulty = "", currentUser = null, isAdmin = false;
var testQuestions = [], currentQuestionIndex = 0, userAnswers = [], timerInterval, timeLeft = 600;
var testHistory = JSON.parse(localStorage.getItem("testHistory") || "[]");
var users = JSON.parse(localStorage.getItem("users") || "[]");
var progress = JSON.parse(localStorage.getItem("progress") || "{}");

const ADMIN_USER = "admin", ADMIN_PASS = "admin123";
const LEVELS = ["Fundamentals", "Intermediate", "Advanced", "Expert", "Master"];
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
// Auth
function switchUserType(type) {
    document.getElementById("user-login-form").style.display = type === "user" ? "block" : "none";
    document.getElementById("admin-login-form").style.display = type === "admin" ? "block" : "none";
    document.getElementById("admin-error").style.display = "none";
    document.querySelectorAll(".user-type-btn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
}

function handleUserLogin(e) {
    e.preventDefault();
    var name = document.getElementById("user-name").value;
    var email = document.getElementById("user-email").value;
    currentUser = {name: name, email: email, loginTime: new Date().toISOString()};
    users.push(currentUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    showPage("landing-page");
    return false;
}

function handleAdminLogin(e) {
    e.preventDefault();
    var user = document.getElementById("admin-username").value;
    var pass = document.getElementById("admin-password").value;
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
        isAdmin = true;
        currentUser = {name: "Admin", role: "admin"};
        loadAdminData();
        showPage("admin-dashboard-page");
    } else {
        document.getElementById("admin-error").style.display = "block";
    }
    return false;
}

function loadAdminData() {
    document.getElementById("total-users").textContent = users.length;
    document.getElementById("total-tests").textContent = testHistory.length;

    var userTable = users.length ? "<table><tr><th>Name</th><th>Email</th><th>Login Time</th></tr>" : "<p>No users yet.</p>";
    users.forEach(function(u) {
        userTable += "<tr><td>" + u.name + "</td><td>" + u.email + "</td><td>" + new Date(u.loginTime).toLocaleString() + "</td></tr>";
    });
    if (users.length) userTable += "</table>";
    document.getElementById("users-table").innerHTML = userTable;

    var testTable = testHistory.length ? "<table><tr><th>Domain</th><th>Level</th><th>Score</th><th>Date</th></tr>" : "<p>No tests yet.</p>";
    testHistory.slice(-10).reverse().forEach(function(t) {
        testTable += "<tr><td>" + t.role + "</td><td>" + t.difficulty + "</td><td>" + t.score + "%</td><td>" + t.date + "</td></tr>";
    });
    if (testHistory.length) testTable += "</table>";
    document.getElementById("results-table").innerHTML = testTable;
}

function logout() {
    localStorage.removeItem("currentUser");
    currentUser = null;
    isAdmin = false;
    currentRole = "";
    showPage("login-page");
}

// Navigation
function showPage(id) {
    document.querySelectorAll(".page").forEach(function(p) { p.classList.remove("active"); });
    document.getElementById(id).classList.add("active");
    window.scrollTo(0, 0);
}

function smoothScroll(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: "smooth"});
}

function toggleMenu() {
    var links = document.getElementById("nav-links");
    if (links) links.classList.toggle("open");
}

function goToLanding() {
    showPage("landing-page");
    setTimeout(function() { smoothScroll("role-selection"); }, 100);
}

function goToDashboard() {
    updateDashboard();
    showPage("dashboard-page");
}

// Role
function selectRole(role) {
    currentRole = role;
    localStorage.setItem("selectedRole", role);
    document.getElementById("selected-role-display").textContent = role;
    updateDashboard();
    showPage("dashboard-page");
}

// Dashboard
function updateDashboard() {
    var key = currentRole;
    if (!progress[key]) progress[key] = {Fundamentals: 0, Intermediate: 0, Advanced: 0, Expert: 0, Master: 0};

    document.querySelectorAll(".difficulty-btn").forEach(function(btn, idx) {
        var level = LEVELS[idx];
        btn.classList.remove("locked", "completed");
        if (idx === 0) {
            if (progress[key][level] >= 70) btn.classList.add("completed");
        } else {
            var prev = LEVELS[idx - 1];
            if (progress[key][prev] >= 70) {
                if (progress[key][level] >= 70) btn.classList.add("completed");
            } else {
                btn.classList.add("locked");
                btn.querySelector("i").className = "fas fa-lock";
            }
        }
    });

    var roleTests = testHistory.filter(function(t) { return t.role === currentRole; });
    document.getElementById("tests-taken").textContent = roleTests.length + " Tests Taken";
    if (roleTests.length > 0) {
        var scores = roleTests.map(function(t) { return t.score; });
        document.getElementById("best-score").textContent = Math.max.apply(null, scores) + "%";
        document.getElementById("avg-score").textContent = Math.round(scores.reduce(function(a,b){return a+b;}) / scores.length) + "%";
    } else {
        document.getElementById("best-score").textContent = "0%";
        document.getElementById("avg-score").textContent = "0%";
    }

    drawProgressChart();
}

function drawProgressChart() {
    var canvas = document.getElementById("progressChart");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, w, h);

    var data = progress[currentRole] || {};
    var scores = LEVELS.map(function(l) { return data[l] || 0; });

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;
    for (var i = 0; i <= 100; i += 20) {
        var y = h - 40 - (i / 100) * (h - 60);
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(w - 20, y); ctx.stroke();
        ctx.fillStyle = "#64748b";
        ctx.font = "12px sans-serif";
        ctx.fillText(i, 25, y + 4);
    }

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 20); ctx.lineTo(60, h - 40); ctx.lineTo(w - 20, h - 40);
    ctx.stroke();

    var stepX = (w - 80) / (LEVELS.length - 1);
    if (scores.some(function(s) { return s > 0; })) {
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 3;
        ctx.beginPath();
        scores.forEach(function(score, i) {
            var x = 60 + i * stepX;
            var y = h - 40 - (score / 100) * (h - 60);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        scores.forEach(function(score, i) {
            var x = 60 + i * stepX;
            var y = h - 40 - (score / 100) * (h - 60);
            ctx.fillStyle = score >= 70 ? "#10b981" : "#3b82f6";
            ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#f1f5f9";
            ctx.font = "11px sans-serif";
            ctx.fillText(score + "%", x - 12, y - 10);
        });
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px sans-serif";
    LEVELS.forEach(function(level, i) {
        var x = 60 + i * stepX;
        ctx.fillText(level.substring(0, 5), x - 14, h - 20);
    });
}

// Difficulty
function selectDifficulty(level) {
    var key = currentRole;
    var idx = LEVELS.indexOf(level);

    if (idx > 0) {
        var prev = LEVELS[idx - 1];
        if (progress[key] && progress[key][prev] >= 70) {
            currentDifficulty = level;
            startTest();
        } else {
            showModal("Complete " + prev + " with 70%+ to unlock " + level + "!");
        }
    } else {
        currentDifficulty = level;
        startTest();
    }
}

function showModal(msg) {
    document.getElementById("modal-message").textContent = msg;
    document.getElementById("unlock-modal").classList.add("active");
}

function closeModal() {
    document.getElementById("unlock-modal").classList.remove("active");
}

// Test
function startTest() {
    var questions = questionsDB[currentRole][currentDifficulty];
    testQuestions = questions.slice();
    currentQuestionIndex = 0;
    userAnswers = Array(10).fill(null);
    timeLeft = 600;

    document.getElementById("difficulty-label").textContent = currentDifficulty;
    showPage("test-page");
    startTimer();
    loadQuestion();
}

function startTimer() {
    updateTimer();
    timerInterval = setInterval(function() {
        timeLeft--;
        updateTimer();
        if (timeLeft <= 0) { clearInterval(timerInterval); submitTest(); }
    }, 1000);
}

function updateTimer() {
    var m = Math.floor(timeLeft / 60), s = timeLeft % 60;
    document.getElementById("timer").textContent = m + ":" + (s < 10 ? "0" : "") + s;
}

function loadQuestion() {
    var q = testQuestions[currentQuestionIndex];
    document.getElementById("current-q").textContent = currentQuestionIndex + 1;
    document.getElementById("progress-fill").style.width = ((currentQuestionIndex + 1) / 10 * 100) + "%";

    var html = '<div class="question-text">' + (currentQuestionIndex + 1) + ". " + escapeHTML(q.q) + '</div><div class="options-container">';
q.opts.forEach(function(opt, i) {
    var sel = userAnswers[currentQuestionIndex] === i ? "selected" : "";
    html += '<div class="option ' + sel + '" onclick="selectAns(' + i + ')">' + String.fromCharCode(65 + i) + ". " + escapeHTML(opt) + "</div>";
});
    html += "</div>";
    document.getElementById("question-container").innerHTML = html;

    document.getElementById("prev").disabled = currentQuestionIndex === 0;
    if (currentQuestionIndex === 9) {
        document.getElementById("next").style.display = "none";
        document.getElementById("submit").style.display = "inline-block";
    } else {
        document.getElementById("next").style.display = "inline-block";
        document.getElementById("submit").style.display = "none";
    }
}

function selectAns(i) {
    userAnswers[currentQuestionIndex] = i;
    loadQuestion();
}

function prevQ() {
    if (currentQuestionIndex > 0) { currentQuestionIndex--; loadQuestion(); }
}

function nextQ() {
    if (currentQuestionIndex < 9) { currentQuestionIndex++; loadQuestion(); }
}

function submitTest() {
    clearInterval(timerInterval);
    var correct = 0;
    testQuestions.forEach(function(q, i) { if (userAnswers[i] === q.ans) correct++; });
    var score = Math.round((correct / 10) * 100);

    if (!progress[currentRole]) progress[currentRole] = {};
    progress[currentRole][currentDifficulty] = Math.max(progress[currentRole][currentDifficulty] || 0, score);
    localStorage.setItem("progress", JSON.stringify(progress));

    testHistory.push({role: currentRole, difficulty: currentDifficulty, score: score, date: new Date().toLocaleString()});
    localStorage.setItem("testHistory", JSON.stringify(testHistory));

    showResults(correct, score);
}

function showResults(correct, score) {
    document.getElementById("score-value").textContent = score + "%";
    document.getElementById("correct-count").textContent = correct;
    document.getElementById("results-title").textContent = score >= 80 ? "Excellent Work!" : score >= 70 ? "Good Job!" : "Keep Going!";

    var html = "<h3>Answer Review</h3>";
    testQuestions.forEach(function(q, i) {
        var isCorrect = userAnswers[i] === q.ans;
        html += '<div class="answer-item"><b>Q' + (i+1) + ':</b> ' + q.q + '<br>';
        if (isCorrect) {
            html += '<span style="color:#10b981">✓ ' + q.opts[userAnswers[i]] + '</span>';
        } else {
            html += '<span style="color:#ef4444">✗ Your answer: ' + (userAnswers[i] !== null ? q.opts[userAnswers[i]] : "Not answered") + '</span><br>';
            html += '<span style="color:#10b981">✓ Correct: ' + q.opts[q.ans] + '</span>';
        }
        html += "</div>";
    });
    document.getElementById("answers-review").innerHTML = html;
    showPage("results-page");
}

function retakeTest() { startTest(); }

// Practice
function showPractice() {
    var html = "";
    Object.keys(questionsDB[currentRole]).forEach(function(level) {
        html += '<h3 style="margin:1.5rem 0 0.75rem; color:#60a5fa;">' + level + '</h3>';
        questionsDB[currentRole][level].forEach(function(q, i) {
            html += '<div class="practice-item"><b>Q' + (i+1) + ':</b> ' + escapeHTML(q.q) + '<br><span style="color:#10b981"><b>Answer:</b> ' + escapeHTML(q.opts[q.ans]) + '</span></div>';
        });
    });
    document.getElementById("practice-questions").innerHTML = html;
    showPage("practice-page");
}

// Contact / Feedback
function sendContactMsg() {
    var name = document.getElementById("contact-name").value;
    var email = document.getElementById("contact-email").value;
    var msg = document.getElementById("contact-msg").value;
    if (!name || !email || !msg) { alert("Please fill all fields."); return; }
    document.getElementById("contact-success").style.display = "block";
    document.getElementById("contact-name").value = "";
    document.getElementById("contact-email").value = "";
    document.getElementById("contact-msg").value = "";
}

function submitFeedback() {
    var val = document.getElementById("footer-feedback").value.trim();
    if (!val) { alert("Please enter your doubt or feedback."); return; }
    document.getElementById("feedback-success").style.display = "block";
    document.getElementById("footer-feedback").value = "";
}

// Init
window.onload = function() {
    var saved = localStorage.getItem("currentUser");
    if (saved) {
        currentUser = JSON.parse(saved);
        if (currentUser.role === "admin") {
            isAdmin = true;
            loadAdminData();
            showPage("admin-dashboard-page");
        } else {
            showPage("landing-page");
        }
    } else {
        showPage("login-page");
    }

    var savedRole = localStorage.getItem("selectedRole");
    if (savedRole) {
        currentRole = savedRole;
        var el = document.getElementById("selected-role-display");
        if (el) el.textContent = savedRole;
    }
};
