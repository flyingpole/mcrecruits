const ACCOUNT_KEY = "mcrecruits-accounts-v1";
const SESSION_KEY = "mcrecruits-session-v1";
const rolePages = {
  coach: "coach.html",
  player: "player.html",
  recruiter: "recruiter.html"
};

const params = new URLSearchParams(window.location.search);
let mode = "signup";

function loadAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

function setMode(nextMode) {
  mode = nextMode;
  const signupMode = mode === "signup";
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authMode === mode);
  });
  document.getElementById("nameField").style.display = signupMode ? "grid" : "none";
  document.getElementById("roleField").style.display = signupMode ? "grid" : "none";
  document.querySelector('[name="name"]').disabled = !signupMode;
  document.querySelector('[name="name"]').required = signupMode;
  document.getElementById("accountRole").disabled = !signupMode;
  document.getElementById("authSubmit").textContent = signupMode ? "Create Account" : "Log In";
  document.getElementById("authMessage").textContent = "";
}

function roleLabel(role) {
  return { coach: "College Coach", player: "Athlete", recruiter: "Recruiter" }[role] || "Athlete";
}

function redirectFor(account) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    email: account.email,
    name: account.name,
    role: account.role,
    evaluation: account.evaluation || false,
    signedInAt: new Date().toISOString()
  }));
  window.location.href = rolePages[account.role];
}

function enterEvaluation(role) {
  redirectFor({
    email: `evaluation-${role}@mcrecruits.local`,
    name: `${roleLabel(role)} Evaluator`,
    role,
    evaluation: true
  });
}

function submitAuth(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const email = formData.get("email").trim().toLowerCase();
  const password = formData.get("password");
  const accounts = loadAccounts();
  const existing = accounts.find((account) => account.email === email);
  const message = document.getElementById("authMessage");

  if (mode === "signup") {
    if (existing) {
      message.textContent = "An account already exists for that email. Log in instead.";
      return;
    }
    const role = formData.get("role");
    const account = {
      id: crypto.randomUUID(),
      name: formData.get("name").trim(),
      email,
      password,
      role,
      roleLabel: roleLabel(role),
      createdAt: new Date().toISOString()
    };
    accounts.push(account);
    saveAccounts(accounts);
    redirectFor(account);
    return;
  }

  if (!existing || existing.password !== password) {
    message.textContent = "Email or password did not match an account.";
    return;
  }
  redirectFor(existing);
}

document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => setMode(tab.dataset.authMode));
});

document.querySelectorAll("[data-eval-role]").forEach((button) => {
  button.addEventListener("click", () => enterEvaluation(button.dataset.evalRole));
});

document.getElementById("authForm").addEventListener("submit", submitAuth);

const requestedRole = params.get("role");
if (requestedRole && rolePages[requestedRole]) {
  document.getElementById("accountRole").value = requestedRole;
}
setMode(params.get("mode") === "login" ? "login" : "signup");
