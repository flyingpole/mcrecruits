const STORAGE_KEY = "mcrecruits-state-v1";
const ACCOUNT_KEY = "mcrecruits-accounts-v1";
const SESSION_KEY = "mcrecruits-session-v1";

const sports = ["Volleyball", "Football", "Soccer", "Baseball", "Softball"];
const positions = [
  "Outside Hitter", "Setter", "Middle Blocker", "Libero", "Opposite",
  "Quarterback", "Wide Receiver", "Linebacker",
  "Forward", "Midfielder", "Goalkeeper",
  "Pitcher", "Catcher", "Shortstop"
];
const classes = ["2026", "2027", "2028"];
const rolePages = { coach: "coach.html", player: "player.html", recruiter: "recruiter.html" };

const seedState = {
  selectedPlayerId: "p1",
  plans: [
    { id: "starter", name: "Starter", price: 450, detail: "Profile setup, 8 coach introductions, monthly update" },
    { id: "featured", name: "Featured", price: 900, detail: "Priority outreach, video review, weekly recruiting calls" },
    { id: "elite", name: "Elite", price: 1500, detail: "Full campaign, tournament follow-up, coach call prep" }
  ],
  coaches: [
    { id: "c1", sport: "Volleyball", name: "Maya Ellis", school: "Lakeview College", division: "NCAA DII", email: "mellis@lakeview.edu", needs: "2027 OH with strong serve receive" },
    { id: "c2", sport: "Football", name: "Ben Ortiz", school: "Piedmont State", division: "NAIA", email: "bortiz@piedmont.edu", needs: "Fast slot receiver or defensive back" },
    { id: "c3", sport: "Soccer", name: "Kara Shin", school: "North Ridge University", division: "NCAA DIII", email: "kshin@northridge.edu", needs: "High-academic midfielder with club experience" },
    { id: "c4", sport: "Baseball", name: "Derek Walsh", school: "Summit Tech", division: "NJCAA", email: "dwalsh@summittech.edu", needs: "Pitcher with command and projectable frame" },
    { id: "c5", sport: "Softball", name: "Renee Carter", school: "Blue Valley College", division: "NCAA DII", email: "rcarter@bluevalley.edu", needs: "Catcher or shortstop with power bat" }
  ],
  players: [
    { id: "p1", sport: "Volleyball", name: "Avery Thompson", primaryPosition: "Outside Hitter", positions: "Outside Hitter, Defensive Specialist", classYear: "2027", gpa: "3.84", highSchool: "Westview High School", club: "Metro Elite 17 Black", vertical: "28 in", approachTouch: "9'11\"", stats: "312 kills, .284 hitting, 278 digs, 42 aces", accomplishments: "All-Conference First Team, team captain, AVCA Phenom Watchlist", video: "https://example.com/avery-highlights", status: "Active outreach", planId: "featured", paymentStatus: "Paid", nextStep: "Follow up with Lakeview after film review" },
    { id: "p2", sport: "Football", name: "Marcus Johnson", primaryPosition: "Wide Receiver", positions: "Wide Receiver, Defensive Back, Returner", classYear: "2026", gpa: "3.48", highSchool: "Riverbend Prep", club: "Riverbend Varsity", vertical: "4.52 40 yd", approachTouch: "35 in vertical", stats: "68 receptions, 1,024 yards, 13 TDs, 2 return TDs", accomplishments: "All-District First Team, team offensive MVP, regional finalist", video: "https://example.com/marcus-highlights", status: "Coach calls", planId: "elite", paymentStatus: "Paid", nextStep: "Schedule second call with Piedmont State" },
    { id: "p3", sport: "Soccer", name: "Nia Brooks", primaryPosition: "Midfielder", positions: "Central Midfielder, Defensive Midfielder", classYear: "2028", gpa: "3.62", highSchool: "Eastlake Academy", club: "Skyline FC 16 Blue", vertical: "5.7 sec 40 yd", approachTouch: "11.8 beep test", stats: "9 goals, 14 assists, 82 percent pass completion", accomplishments: "Regional champion, invite-only prospect camp selection", video: "https://example.com/nia-highlights", status: "Profile building", planId: "starter", paymentStatus: "Invoice sent", nextStep: "Collect updated transcript and tournament schedule" },
    { id: "p4", sport: "Baseball", name: "Ethan Park", primaryPosition: "Pitcher", positions: "Pitcher, First Base", classYear: "2027", gpa: "3.71", highSchool: "Cedar Grove High School", club: "Midwest Prospects 17U", vertical: "86 mph fastball", approachTouch: "2,350 rpm spin", stats: "2.14 ERA, 74 strikeouts, 1.08 WHIP", accomplishments: "Perfect Game all-tournament team, district champion", video: "https://example.com/ethan-highlights", status: "Active outreach", planId: "featured", paymentStatus: "Paid", nextStep: "Send bullpen video to Summit Tech" },
    { id: "p5", sport: "Softball", name: "Lena Carter", primaryPosition: "Catcher", positions: "Catcher, Third Base", classYear: "2026", gpa: "3.93", highSchool: "Oak Ridge High School", club: "Fusion Premier 18U", vertical: "1.83 pop time", approachTouch: "68 mph exit velo", stats: ".412 AVG, 9 HR, 38 RBI, 11 caught stealing", accomplishments: "All-State honorable mention, national qualifier captain", video: "https://example.com/lena-highlights", status: "Coach review", planId: "elite", paymentStatus: "Invoice sent", nextStep: "Confirm Blue Valley visit window" }
  ],
  events: [
    { id: "e1", day: "Mon", time: "10:00 AM", type: "Available", title: "Recruiter office hours", playerId: null, coachId: null },
    { id: "e2", day: "Tue", time: "4:30 PM", type: "Call", title: "Avery + Lakeview film review", playerId: "p1", coachId: "c1" },
    { id: "e3", day: "Wed", time: "6:00 PM", type: "Available", title: "Player call window", playerId: null, coachId: null },
    { id: "e4", day: "Thu", time: "3:15 PM", type: "Call", title: "Marcus + Piedmont intro", playerId: "p2", coachId: "c2" },
    { id: "e5", day: "Fri", time: "12:00 PM", type: "Available", title: "Coach discovery block", playerId: null, coachId: null }
  ],
  interactions: [
    { id: "i1", playerId: "p1", coachId: "c1", recruiter: "Michael Curtis", type: "Email", dateTime: "2026-04-21T09:15", summary: "Sent Avery profile, academic sheet, and highlight reel. Coach requested serve receive clips." },
    { id: "i2", playerId: "p1", coachId: "c1", recruiter: "Michael Curtis", type: "Call", dateTime: "2026-04-22T16:30", summary: "Discussed roster needs and Avery's timeline. Next step is a technical film review after weekend tournament." },
    { id: "i3", playerId: "p2", coachId: "c2", recruiter: "Michael Curtis", type: "Email", dateTime: "2026-04-23T11:00", summary: "Introduced Marcus as a speed receiver with return value. Coach replied with admissions profile and asked for availability." },
    { id: "i4", playerId: "p3", coachId: "c3", recruiter: "Michael Curtis", type: "Text", dateTime: "2026-04-24T15:45", summary: "Confirmed Nia's club footage is coming this week before opening a coach introduction." },
    { id: "i5", playerId: "p4", coachId: "c4", recruiter: "Michael Curtis", type: "Email", dateTime: "2026-04-24T12:20", summary: "Sent Ethan's pitching metrics, academic sheet, and bullpen clip. Coach asked for summer schedule." },
    { id: "i6", playerId: "p5", coachId: "c5", recruiter: "Michael Curtis", type: "Call", dateTime: "2026-04-25T10:30", summary: "Reviewed Lena's catching metrics, power numbers, and preferred campus visit timing." }
  ]
};

let state = loadState();
let session = requireSession();
const portal = document.body.dataset.portal;
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function loadState() {
  try {
    return { ...structuredClone(seedState), ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return structuredClone(seedState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function requireSession() {
  let nextSession = null;
  try {
    nextSession = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    nextSession = null;
  }
  const requestedPortal = document.body.dataset.portal;
  if (!nextSession || nextSession.role !== requestedPortal) {
    nextSession = {
      email: `evaluation-${requestedPortal}@mcrecruits.local`,
      name: `${{ coach: "College Coach", player: "Athlete", recruiter: "Recruiter" }[requestedPortal]} Evaluator`,
      role: requestedPortal,
      evaluation: true,
      signedInAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
  }
  return nextSession;
}

function byId(collection, id) {
  return collection.find((item) => item.id === id);
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

function setOptions(selectId, values, includeAll = false) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.innerHTML = `${includeAll ? '<option value="all">All</option>' : ""}${values.map((value) => `<option>${value}</option>`).join("")}`;
}

function init() {
  if (!session) return;
  document.getElementById("accountName").textContent = session.name;
  document.getElementById("accountRoleLabel").textContent = session.evaluation
    ? `${{ coach: "College Coach", player: "Athlete", recruiter: "Recruiter" }[session.role]} Evaluation`
    : { coach: "College Coach", player: "Athlete", recruiter: "Recruiter" }[session.role];
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "auth.html?mode=login";
  });

  buildDialog();
  wireSharedActions();
  renderCalendar();

  if (portal === "coach") initCoach();
  if (portal === "player") initPlayer();
  if (portal === "recruiter") initRecruiter();
}

function wireSharedActions() {
  document.getElementById("scheduleCallBtn")?.addEventListener("click", () => openInteractionDialog("Call"));
  document.getElementById("logEmailBtn")?.addEventListener("click", () => openInteractionDialog("Email"));
}

function initCoach() {
  setOptions("sportFilter", sports, true);
  setOptions("positionFilter", positions, true);
  setOptions("classFilter", classes, true);
  document.getElementById("sportFilter").addEventListener("change", renderPlayers);
  document.getElementById("positionFilter").addEventListener("change", renderPlayers);
  document.getElementById("classFilter").addEventListener("change", renderPlayers);
  renderPlayers();
}

function initPlayer() {
  setOptions("profileSport", sports);
  setOptions("profilePosition", positions);
  renderPlayerForm();
  renderPlans();
  renderPlayerTimeline();
  document.getElementById("playerForm").addEventListener("submit", savePlayerProfile);
}

function initRecruiter() {
  document.getElementById("addInteractionBtn").addEventListener("click", () => openInteractionDialog("Call"));
  renderRecruiter();
  renderRecruiterTimeline();
}

function renderPlayers() {
  const sport = document.getElementById("sportFilter").value;
  const position = document.getElementById("positionFilter").value;
  const classYear = document.getElementById("classFilter").value;
  const players = state.players.filter((player) => {
    const sportMatch = sport === "all" || player.sport === sport;
    const positionMatch = position === "all" || player.positions.includes(position) || player.primaryPosition === position;
    const classMatch = classYear === "all" || player.classYear === classYear;
    return sportMatch && positionMatch && classMatch;
  });

  document.getElementById("playerGrid").innerHTML = players.length ? players.map((player) => {
    const initials = player.name.split(" ").map((part) => part[0]).join("");
    return `
      <article class="player-card">
        <header>
          <div><div class="avatar">${initials}</div><h3>${player.name}</h3><span class="muted">${player.highSchool}</span></div>
          <span class="tag">${player.classYear}</span>
        </header>
        <div class="tag-row">
          <span class="tag">${player.sport}</span>
          <span class="tag coral">${player.primaryPosition}</span>
          <span class="tag gold">GPA ${player.gpa}</span>
          <span class="tag">${player.status}</span>
        </div>
        <div class="stat-grid">
          <div class="stat"><span>Metric 1</span><strong>${player.vertical}</strong></div>
          <div class="stat"><span>Metric 2</span><strong>${player.approachTouch}</strong></div>
          <div class="stat"><span>Team</span><strong>${player.club}</strong></div>
        </div>
        <p>${player.stats}</p>
        <div class="card-actions">
          <button class="primary" type="button" data-contact="${player.id}">Contact Player</button>
        </div>
      </article>
    `;
  }).join("") : `<article class="panel"><h3>No athletes match those filters.</h3><p class="muted">Try another sport, position, or graduation class.</p></article>`;

  document.querySelectorAll("[data-contact]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPlayerId = button.dataset.contact;
      openInteractionDialog("Email");
    });
  });
}

function renderPlayerForm() {
  const player = byId(state.players, state.selectedPlayerId) || state.players[0];
  state.selectedPlayerId = player.id;
  const form = document.getElementById("playerForm");
  Object.entries(player).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
  const plan = byId(state.plans, player.planId);
  document.getElementById("playerStatusStrip").innerHTML = `
    <span class="metric">${player.status}</span>
    <span class="metric">${player.paymentStatus}</span>
    <span class="metric">${plan.name} ${money(plan.price)}</span>
  `;
  document.getElementById("playerPlanBadge").textContent = player.paymentStatus;
}

function savePlayerProfile(event) {
  event.preventDefault();
  const player = byId(state.players, state.selectedPlayerId);
  for (const [key, value] of new FormData(event.currentTarget).entries()) {
    player[key] = value.trim();
  }
  saveState();
  renderPlayerForm();
}

function renderPlans() {
  const player = byId(state.players, state.selectedPlayerId);
  document.getElementById("planOptions").innerHTML = state.plans.map((plan) => `
    <div class="plan-card ${plan.id === player.planId ? "active" : ""}">
      <div class="panel-header"><h3>${plan.name}</h3><strong>${money(plan.price)}</strong></div>
      <span class="muted">${plan.detail}</span>
      <button class="${plan.id === player.planId ? "primary" : "secondary"}" data-plan="${plan.id}" type="button">${plan.id === player.planId ? "Selected" : "Choose Plan"}</button>
    </div>
  `).join("");
  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      player.planId = button.dataset.plan;
      player.paymentStatus = "Invoice sent";
      saveState();
      renderPlayerForm();
      renderPlans();
    });
  });
}

function renderRecruiter() {
  document.getElementById("pipelineRows").innerHTML = state.players.map((player) => `
    <tr>
      <td><strong>${player.name}</strong><span class="muted">${player.highSchool}</span></td>
      <td>${player.sport}</td>
      <td>${player.primaryPosition}</td>
      <td>${player.classYear}</td>
      <td>${player.gpa}</td>
      <td><span class="badge">${player.status}</span></td>
      <td>${player.paymentStatus}</td>
      <td>${player.nextStep}</td>
    </tr>
  `).join("");
  document.getElementById("coachList").innerHTML = state.coaches.map((coach) => `
    <div class="contact-item">
      <strong>${coach.name}</strong>
      <span class="muted">${coach.sport} / ${coach.school} / ${coach.division}</span>
      <p>${coach.needs}</p>
      <a href="mailto:${coach.email}">${coach.email}</a>
    </div>
  `).join("");
  document.getElementById("coachCount").textContent = `${state.coaches.length} coaches`;
  const paymentTotal = state.players.reduce((total, player) => total + byId(state.plans, player.planId).price, 0);
  const paidTotal = state.players.filter((player) => player.paymentStatus === "Paid").reduce((total, player) => total + byId(state.plans, player.planId).price, 0);
  document.getElementById("paymentTotal").textContent = `${money(paidTotal)} collected`;
  document.getElementById("paymentList").innerHTML = state.players.map((player) => {
    const plan = byId(state.plans, player.planId);
    return `<div class="payment-item"><div class="panel-header"><strong>${player.name}</strong><span class="badge">${player.paymentStatus}</span></div><span class="muted">${player.sport} / ${plan.name} / ${money(plan.price)}</span></div>`;
  }).join("");
  const sportCount = new Set(state.players.map((player) => player.sport)).size;
  const scheduledCalls = state.events.filter((event) => event.type === "Call").length;
  document.getElementById("recruiterMetrics").innerHTML = `
    <span class="metric">${state.players.length} players</span>
    <span class="metric">${sportCount} sports</span>
    <span class="metric">${state.coaches.length} coaches</span>
    <span class="metric">${scheduledCalls} calls</span>
    <span class="metric">${money(paymentTotal)} booked</span>
  `;
}

function renderCalendar() {
  document.getElementById("calendar").innerHTML = days.map((day) => {
    const events = state.events.filter((event) => event.day === day);
    return `<div class="day"><strong>${day}</strong>${events.map((event) => {
      const player = event.playerId ? byId(state.players, event.playerId) : null;
      const coach = event.coachId ? byId(state.coaches, event.coachId) : null;
      return `<div class="event ${event.type === "Available" ? "available" : ""}"><strong>${event.time}</strong><span>${event.title}</span><span class="muted">${[player?.sport, player?.name, coach?.school].filter(Boolean).join(" / ") || event.type}</span></div>`;
    }).join("")}</div>`;
  }).join("");
}

function sortedInteractions() {
  return [...state.interactions].sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
}

function interactionItem(interaction, compact = false) {
  const player = byId(state.players, interaction.playerId);
  const coach = byId(state.coaches, interaction.coachId);
  const title = compact ? `${interaction.type} with ${coach.sport} / ${coach.school}` : `${interaction.type}: ${player.sport} / ${player.name} / ${coach.school}`;
  return `<div class="timeline-item"><div class="panel-header"><strong>${title}</strong><span class="badge">${formatDateTime(interaction.dateTime)}</span></div><p>${interaction.summary}</p><span class="muted">Recruiter: ${interaction.recruiter} / Coach: ${coach.name}</span></div>`;
}

function renderPlayerTimeline() {
  const items = sortedInteractions().filter((interaction) => interaction.playerId === state.selectedPlayerId);
  document.getElementById("playerTimeline").innerHTML = items.map((item) => interactionItem(item, true)).join("");
  document.getElementById("playerInteractionCount").textContent = `${items.length} logged`;
}

function renderRecruiterTimeline() {
  document.getElementById("recruiterTimeline").innerHTML = sortedInteractions().map((item) => interactionItem(item)).join("");
  document.getElementById("interactionCount").textContent = `${state.interactions.length} logged`;
}

function buildDialog() {
  document.getElementById("interactionDialog").innerHTML = `
    <form method="dialog" id="interactionForm">
      <div class="dialog-header"><h2 id="dialogTitle">Log Interaction</h2><button class="icon-button" value="cancel" type="submit" aria-label="Close">x</button></div>
      <label><span>Player</span><select name="playerId" id="dialogPlayer">${state.players.map((player) => `<option value="${player.id}">${player.name}</option>`).join("")}</select></label>
      <label><span>Coach</span><select name="coachId" id="dialogCoach">${state.coaches.map((coach) => `<option value="${coach.id}">${coach.sport} / ${coach.name} / ${coach.school}</option>`).join("")}</select></label>
      <label><span>Type</span><select name="type" id="dialogType"><option>Email</option><option>Call</option><option>Text</option><option>Visit</option></select></label>
      <label><span>Date and time</span><input name="dateTime" type="datetime-local" id="dialogDateTime"></label>
      <label><span>Summary</span><textarea name="summary" rows="4" id="dialogSummary"></textarea></label>
      <button class="primary" type="submit">Save Interaction</button>
    </form>
  `;
  document.getElementById("interactionForm").addEventListener("submit", saveInteraction);
}

function openInteractionDialog(type) {
  const player = byId(state.players, state.selectedPlayerId) || state.players[0];
  const matchingCoach = state.coaches.find((coach) => coach.sport === player.sport) || state.coaches[0];
  document.getElementById("dialogTitle").textContent = type === "Call" ? "Schedule Call" : "Log Interaction";
  document.getElementById("dialogType").value = type;
  document.getElementById("dialogPlayer").value = player.id;
  document.getElementById("dialogCoach").value = matchingCoach.id;
  document.getElementById("dialogDateTime").value = new Date(Date.now() + 86400000).toISOString().slice(0, 16);
  document.getElementById("dialogSummary").value = type === "Call" ? "Scheduled recruiting call to discuss fit, academic profile, and next steps." : "Shared player profile, sport-specific metrics, academic details, and highlight link.";
  document.getElementById("interactionDialog").showModal();
}

function saveInteraction(event) {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const interaction = {
    id: crypto.randomUUID(),
    playerId: formData.get("playerId"),
    coachId: formData.get("coachId"),
    recruiter: "Michael Curtis",
    type: formData.get("type"),
    dateTime: formData.get("dateTime"),
    summary: formData.get("summary").trim()
  };
  state.interactions.push(interaction);
  if (interaction.type === "Call") {
    const callDate = new Date(interaction.dateTime);
    const player = byId(state.players, interaction.playerId);
    const coach = byId(state.coaches, interaction.coachId);
    state.events.push({
      id: crypto.randomUUID(),
      day: days[(callDate.getDay() + 6) % 7],
      time: callDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      type: "Call",
      title: `${player.name} + ${coach.school}`,
      playerId: interaction.playerId,
      coachId: interaction.coachId
    });
  }
  saveState();
  document.getElementById("interactionDialog").close();
  window.location.reload();
}

init();
