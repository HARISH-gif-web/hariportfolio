/* =============================================
   ExpenseTracker — app.js
   Full CRUD, Charts, Budgets, localStorage
   ============================================= */
"use strict";

// ─── STATE ─────────────────────────────────────
let expenses = JSON.parse(localStorage.getItem("et_expenses") || "[]");
let budgets = JSON.parse(localStorage.getItem("et_budgets") || "{}");
let darkMode = localStorage.getItem("et_dark") === "true";
let fontSize = Number(localStorage.getItem("et_fontsize") || 16);
let viewMonth = new Date(); // currently viewed month (year+month)
let searchQuery = "";
let deleteTargetId = null;
let categoryDonutChart = null;
let dailyBarChart = null;
let heroDonutChart = null;

// Category colours
const CAT_COLORS = {
  Food: "#ef4444",
  Travel: "#3b82f6",
  Shopping: "#8b5cf6",
  Entertainment: "#ec4899",
  Health: "#22c55e",
  Education: "#f59e0b",
  Utilities: "#06b6d4",
  Others: "#94a3b8",
};

// ─── HELPERS ────────────────────────────────────
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function fmt(n) {
  return (
    "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}
function fmtShort(n) {
  return "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function saveExpenses() {
  localStorage.setItem("et_expenses", JSON.stringify(expenses));
}
function saveBudgets() {
  localStorage.setItem("et_budgets", JSON.stringify(budgets));
}

function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = `toast toast--${type}`;
  t.hidden = false;
  setTimeout(() => {
    t.hidden = true;
  }, 3200);
}

function monthKey(date) {
  // Parse date string as local date (avoid UTC timezone shift)
  const parts = String(date).split("-");
  if (parts.length === 3) {
    return `${parts[0]}-${parts[1]}`;
  }
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function viewMonthKey() {
  return `${viewMonth.getFullYear()}-${String(viewMonth.getMonth() + 1).padStart(2, "0")}`;
}
function viewMonthLabel() {
  return viewMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

// Format local date to YYYY-MM-DD without timezone shift
function localDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ─── DARK MODE ──────────────────────────────────
let appInitialized = false; // guard to prevent premature chart renders

function applyDark() {
  document.body.classList.toggle("dark", darkMode);
  localStorage.setItem("et_dark", darkMode);
  const btn = document.getElementById("darkModeToggle");
  if (btn)
    btn.innerHTML = darkMode
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> Light Mode`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> Dark Mode`;
  // Only re-render charts after app is fully initialized
  if (appInitialized) renderCharts();
}

// ─── FONT SIZE ──────────────────────────────────
function applyFontSize() {
  document.documentElement.style.setProperty("--fs", fontSize + "px");
  localStorage.setItem("et_fontsize", fontSize);
}

// ─── NAVBAR SCROLL ──────────────────────────────
function handleNavbarScroll() {
  const nb = document.getElementById("navbar");
  if (nb) nb.classList.toggle("scrolled", window.scrollY > 10);
}

// ─── MONTH SELECTOR ─────────────────────────────
function updateMonthLabel() {
  const el = document.getElementById("currentMonthLabel");
  if (el) el.textContent = viewMonthLabel();
}

// ─── EXPENSES FOR CURRENT VIEW MONTH ────────────
function expensesForMonth(mk) {
  return expenses.filter((e) => monthKey(e.date) === mk);
}

// ─── STATS ──────────────────────────────────────
function updateStats() {
  const mk = viewMonthKey();
  const monthExp = expensesForMonth(mk);
  const total = monthExp.reduce((s, e) => s + e.amount, 0);

  // Category totals
  const catTotals = {};
  monthExp.forEach((e) => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });

  // Top category
  let topCat = "—",
    topAmt = 0;
  Object.entries(catTotals).forEach(([c, a]) => {
    if (a > topAmt) {
      topCat = c;
      topAmt = a;
    }
  });

  // Budget totals
  const totalBudget = Object.values(budgets).reduce((s, v) => s + v, 0);
  const budgetCount = Object.keys(budgets).length;
  const remaining = totalBudget - total;
  const pct = totalBudget > 0 ? Math.min(100, Math.round((total / totalBudget) * 100)) : 0;

  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setEl("statTotalSpent", fmtShort(total));
  setEl("statExpenseCount", `${monthExp.length} expense${monthExp.length !== 1 ? "s" : ""}`);
  setEl("statTotalBudget", fmtShort(totalBudget));
  setEl("statBudgetCount", `${budgetCount} categor${budgetCount !== 1 ? "ies" : "y"}`);
  setEl("statRemaining", fmtShort(remaining));
  setEl("statRemainingPct", `${totalBudget > 0 ? Math.max(0, 100 - pct) : 0}% of budget left`);
  setEl("statTopCat", topCat);
  setEl("statTopCatAmt", `${fmtShort(topAmt)} spent`);
  setEl("donutPct", `${pct}%`);
}

// ─── CHARTS ─────────────────────────────────────
function getChartTheme() {
  const isDark = document.body.classList.contains("dark");
  return {
    gridColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
    textColor: isDark ? "#94a3b8" : "#64748b",
  };
}

function renderCharts() {
  const mk = viewMonthKey();
  const monthExp = expensesForMonth(mk);
  const { gridColor, textColor } = getChartTheme();

  // ── Donut chart
  const catTotals = {};
  monthExp.forEach((e) => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  const catLabels = Object.keys(catTotals);
  const catData = catLabels.map((c) => catTotals[c]);
  const catColors = catLabels.map((c) => CAT_COLORS[c] || "#94a3b8");

  const donutCtx = document.getElementById("categoryDonut");
  if (donutCtx) {
    if (categoryDonutChart) {
      categoryDonutChart.destroy();
    }
    if (catLabels.length === 0) {
      categoryDonutChart = null;
      document.getElementById("donutLegend").innerHTML =
        '<li style="color:var(--text-muted);font-size:13px">No data for this month</li>';
    } else {
      categoryDonutChart = new Chart(donutCtx, {
        type: "doughnut",
        data: {
          labels: catLabels,
          datasets: [
            {
              data: catData,
              backgroundColor: catColors,
              borderWidth: 3,
              borderColor: document.body.classList.contains("dark") ? "#111827" : "#ffffff",
              hoverOffset: 6,
            },
          ],
        },
        options: {
          cutout: "72%",
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${fmt(ctx.raw)}` } },
          },
          animation: { duration: 700, easing: "easeInOutQuart" },
        },
      });

      // Legend
      const legend = document.getElementById("donutLegend");
      legend.innerHTML = catLabels
        .map(
          (c, i) =>
            `<li class="donut-legend-item">
          <span class="dot" style="background:${catColors[i]}"></span>
          <span class="legend-label">${c}</span>
          <span class="legend-amount">${fmt(catData[i])}</span>
        </li>`,
        )
        .join("");
    }
  }

  // ── Daily Bar chart
  const barCtx = document.getElementById("dailyBar");
  if (barCtx) {
    const today = new Date();
    const yr = viewMonth.getFullYear(),
      mo = viewMonth.getMonth();
    const daysInMonth = new Date(yr, mo + 1, 0).getDate();
    const dailyTotals = new Array(daysInMonth).fill(0);
    monthExp.forEach((e) => {
      // Parse date parts directly to avoid timezone shift
      const parts = String(e.date).split("-");
      if (parts.length === 3) {
        const dy = parseInt(parts[0], 10);
        const dm = parseInt(parts[1], 10) - 1;
        const dd = parseInt(parts[2], 10);
        if (dm === mo && dy === yr) {
          dailyTotals[dd - 1] += e.amount;
        }
      }
    });
    const labels = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const barColors = dailyTotals.map((v, i) => {
      const d = new Date(yr, mo, i + 1);
      return d.toDateString() === today.toDateString() ? "#2563eb" : "#60a5fa";
    });

    if (dailyBarChart) {
      dailyBarChart.destroy();
    }
    dailyBarChart = new Chart(barCtx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Daily Spend",
            data: dailyTotals,
            backgroundColor: barColors,
            borderRadius: 5,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx) => ` ${fmt(ctx.raw)}` } },
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 }, maxRotation: 0 },
            title: { display: true, text: "Day of Month", color: textColor, font: { size: 11 } },
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: textColor,
              font: { size: 11 },
              callback: (v) => "₹" + (v >= 1000 ? (v / 1000).toFixed(1) + "k" : v),
            },
          },
        },
        animation: { duration: 700 },
      },
    });
  }
}

// ─── HERO DONUT ─────────────────────────────────
function renderHeroDonut() {
  const ctx = document.getElementById("heroDonut");
  if (!ctx) return;
  if (heroDonutChart) heroDonutChart.destroy();
  heroDonutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Food", "Travel", "Shopping", "Others"],
      datasets: [
        {
          data: [4200, 1500, 700, 600],
          backgroundColor: ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b"],
          borderWidth: 2,
          borderColor: "#0a1628",
          hoverOffset: 4,
        },
      ],
    },
    options: {
      cutout: "68%",
      responsive: true,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      animation: { duration: 1000, easing: "easeInOutBack" },
    },
  });
}

// ─── EXPENSE TABLE ──────────────────────────────
function getFilteredExpenses() {
  let list = [...expenses];
  const catFilter = document.getElementById("filterCategory")?.value || "";
  const sortFilter = document.getElementById("filterSort")?.value || "date-desc";

  if (catFilter) list = list.filter((e) => e.category === catFilter);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        (e.note || "").toLowerCase().includes(q),
    );
  }

  if (sortFilter === "date-desc") list.sort((a, b) => new Date(b.date) - new Date(a.date));
  else if (sortFilter === "date-asc") list.sort((a, b) => new Date(a.date) - new Date(b.date));
  else if (sortFilter === "amount-desc") list.sort((a, b) => b.amount - a.amount);
  else if (sortFilter === "amount-asc") list.sort((a, b) => a.amount - b.amount);

  return list;
}

function renderExpenseTable() {
  const tbody = document.getElementById("expenseTableBody");
  const empty = document.getElementById("emptyExpenses");
  const footer = document.getElementById("listFooter");
  const list = getFilteredExpenses();

  if (!tbody) return;
  tbody.innerHTML = "";

  if (list.length === 0) {
    if (empty) empty.hidden = false;
    if (footer) footer.style.display = "none";
    return;
  }
  if (empty) empty.hidden = true;
  if (footer) footer.style.display = "";

  const total = list.reduce((s, e) => s + e.amount, 0);
  document.getElementById("expenseCountDisplay").textContent = list.length;
  document.getElementById("expenseTotalDisplay").textContent = fmt(total);

  list.forEach((e) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div style="font-weight:600;color:var(--text)">${escHtml(e.title)}</div>
        ${e.note ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px">${escHtml(e.note)}</div>` : ""}
      </td>
      <td><span class="cat-badge cat-${e.category}">${e.category}</span></td>
      <td style="color:var(--text-muted);font-size:13px">${formatDate(e.date)}</td>
      <td class="amount-cell">${fmt(e.amount)}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn action-btn--edit" aria-label="Edit expense" data-id="${e.id}" title="Edit">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-btn action-btn--delete" aria-label="Delete expense" data-id="${e.id}" title="Delete">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });

  // Bind action buttons
  tbody.querySelectorAll(".action-btn--edit").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(btn.dataset.id));
  });
  tbody.querySelectorAll(".action-btn--delete").forEach((btn) => {
    btn.addEventListener("click", () => openDeleteModal(btn.dataset.id));
  });
}

function formatDate(dateStr) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ─── BUDGET CARDS ───────────────────────────────
function renderBudgetCards() {
  const container = document.getElementById("budgetCards");
  const empty = document.getElementById("emptyBudgets");
  if (!container) return;

  const mk = viewMonthKey();
  const monthExp = expensesForMonth(mk);
  const catTotals = {};
  monthExp.forEach((e) => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });

  const cats = Object.keys(budgets);
  container.innerHTML = "";

  if (cats.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  cats.forEach((cat) => {
    const limit = budgets[cat];
    const spent = catTotals[cat] || 0;
    const pct = Math.min(100, Math.round((spent / limit) * 100));
    const cls = pct >= 100 ? "danger" : pct >= 75 ? "warn" : "safe";
    const cardClass = pct >= 100 ? "over-budget" : pct >= 75 ? "near-budget" : "";
    const alertBadge =
      pct >= 100
        ? `<span class="budget-alert-badge danger">⚠ Over Budget</span>`
        : pct >= 75
          ? `<span class="budget-alert-badge warn">⚡ Near Limit</span>`
          : "";

    const card = document.createElement("div");
    card.className = `budget-card ${cardClass}`;
    card.setAttribute("role", "listitem");
    card.innerHTML = `
      <div class="budget-card-header">
        <div class="budget-cat-name">
          <span class="dot" style="background:${CAT_COLORS[cat] || "#94a3b8"}"></span>
          ${cat}
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          ${alertBadge}
          <button class="budget-delete-btn" data-cat="${cat}" aria-label="Remove budget for ${cat}" title="Remove budget">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-muted);margin-bottom:4px">
        <span>Spent</span><span>Limit</span>
      </div>
      <div class="budget-progress-bar">
        <div class="budget-progress-fill ${cls}" style="width:${pct}%"></div>
      </div>
      <div class="budget-footer">
        <div>
          <div class="budget-spent-label">Spent</div>
          <div class="budget-spent-val ${cls}">${fmt(spent)}</div>
        </div>
        <div style="text-align:center">
          <div class="budget-pct ${cls === "safe" ? "" : cls}" style="font-size:18px;font-weight:800;color:${cls === "danger" ? "var(--red-500)" : cls === "warn" ? "var(--amber-500)" : "var(--green-600)"}">${pct}%</div>
          <div class="budget-spent-label">used</div>
        </div>
        <div style="text-align:right">
          <div class="budget-spent-label">Limit</div>
          <div style="font-size:13.5px;font-weight:700;color:var(--text)">${fmt(limit)}</div>
        </div>
      </div>`;
    container.appendChild(card);
  });

  // Delete budget buttons
  container.querySelectorAll(".budget-delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      delete budgets[cat];
      saveBudgets();
      renderBudgetCards();
      updateStats();
      showToast(`Budget for "${cat}" removed.`, "success");
    });
  });
}

// ─── FULL RE-RENDER ──────────────────────────────
function renderAll() {
  updateMonthLabel();
  updateStats();
  renderCharts();
  renderExpenseTable();
  renderBudgetCards();
}

// ─── ADD EXPENSE FORM ────────────────────────────
function setupAddExpenseForm() {
  // Set today's date as default
  const dateInput = document.getElementById("expDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  const form = document.getElementById("expenseForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("expTitle").value.trim();
    const amount = parseFloat(document.getElementById("expAmount").value);
    const category = document.getElementById("expCategory").value;
    const date = document.getElementById("expDate").value;
    const note = document.getElementById("expNote").value.trim();

    // Validate
    let valid = true;
    const clearErr = (id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    };
    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
      valid = false;
    };
    clearErr("expTitleError");
    clearErr("expAmountError");
    clearErr("expCategoryError");
    clearErr("expDateError");

    if (!title) setErr("expTitleError", "Description is required.");
    if (!amount || amount <= 0) setErr("expAmountError", "Enter a valid amount.");
    if (!category) setErr("expCategoryError", "Please select a category.");
    if (!date) setErr("expDateError", "Please select a date.");
    if (!valid) return;

    const exp = { id: genId(), title, amount, category, date, note };
    expenses.unshift(exp);
    saveExpenses();

    // Budget check
    const mk = monthKey(date);
    if (budgets[category]) {
      const monthSpent = expenses
        .filter((ex) => ex.category === category && monthKey(ex.date) === mk)
        .reduce((s, ex) => s + ex.amount, 0);
      const pct = (monthSpent / budgets[category]) * 100;
      if (pct >= 100)
        showToast(
          `⚠️ Over budget for ${category}! Spent ${fmt(monthSpent)} of ${fmt(budgets[category])}`,
          "warn",
        );
      else if (pct >= 75)
        showToast(`⚡ ${category} budget at ${Math.round(pct)}% — stay careful!`, "warn");
      else showToast(`Expense added! ${category}: ${fmt(amount)}`, "success");
    } else {
      showToast(`Expense added! ${category}: ${fmt(amount)}`, "success");
    }

    form.reset();
    document.getElementById("expDate").value = new Date().toISOString().split("T")[0];

    // Switch view to added expense's month
    viewMonth = new Date(date + "T12:00:00");
    renderAll();
    document.getElementById("view-expenses").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("clearFormBtn")?.addEventListener("click", () => {
    document.getElementById("expenseForm").reset();
    document.getElementById("expDate").value = new Date().toISOString().split("T")[0];
    ["expTitleError", "expAmountError", "expCategoryError", "expDateError"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
  });
}

// ─── EDIT MODAL ──────────────────────────────────
function openEditModal(id) {
  const exp = expenses.find((e) => e.id === id);
  if (!exp) return;
  document.getElementById("editExpId").value = id;
  document.getElementById("editTitle").value = exp.title;
  document.getElementById("editAmount").value = exp.amount;
  document.getElementById("editCategory").value = exp.category;
  document.getElementById("editDate").value = exp.date;
  document.getElementById("editNote").value = exp.note || "";
  const modal = document.getElementById("editModal");
  modal.hidden = false;
  document.getElementById("editTitle").focus();
}
function closeEditModal() {
  document.getElementById("editModal").hidden = true;
}

function setupEditModal() {
  document.getElementById("editModalClose")?.addEventListener("click", closeEditModal);
  document.getElementById("cancelEditBtn")?.addEventListener("click", closeEditModal);
  document.getElementById("editModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeEditModal();
  });

  document.getElementById("editExpenseForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("editExpId").value;
    const idx = expenses.findIndex((ex) => ex.id === id);
    if (idx === -1) return;
    expenses[idx] = {
      ...expenses[idx],
      title: document.getElementById("editTitle").value.trim(),
      amount: parseFloat(document.getElementById("editAmount").value),
      category: document.getElementById("editCategory").value,
      date: document.getElementById("editDate").value,
      note: document.getElementById("editNote").value.trim(),
    };
    saveExpenses();
    closeEditModal();
    renderAll();
    showToast("Expense updated successfully!", "success");
  });
}

// ─── DELETE MODAL ────────────────────────────────
function openDeleteModal(id) {
  deleteTargetId = id;
  document.getElementById("deleteModal").hidden = false;
}
function closeDeleteModal() {
  document.getElementById("deleteModal").hidden = true;
  deleteTargetId = null;
}

function setupDeleteModal() {
  document.getElementById("deleteModalClose")?.addEventListener("click", closeDeleteModal);
  document.getElementById("cancelDeleteBtn")?.addEventListener("click", closeDeleteModal);
  document.getElementById("deleteModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeDeleteModal();
  });

  document.getElementById("confirmDeleteBtn")?.addEventListener("click", () => {
    if (!deleteTargetId) return;
    expenses = expenses.filter((e) => e.id !== deleteTargetId);
    saveExpenses();
    closeDeleteModal();
    renderAll();
    showToast("Expense deleted.", "success");
  });
}

// ─── BUDGET FORM ─────────────────────────────────
function setupBudgetForm() {
  document.getElementById("budgetForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cat = document.getElementById("budgetCategory").value;
    const limit = parseFloat(document.getElementById("budgetLimit").value);
    if (!cat || !limit || limit <= 0) {
      showToast("Please enter a valid category and limit.", "error");
      return;
    }
    const existed = !!budgets[cat];
    budgets[cat] = limit;
    saveBudgets();
    document.getElementById("budgetForm").reset();
    renderBudgetCards();
    updateStats();
    showToast(
      existed
        ? `Budget for "${cat}" updated to ${fmt(limit)}.`
        : `Budget set: ${cat} — ${fmt(limit)}/month.`,
      "success",
    );
  });
}

// ─── SEARCH ──────────────────────────────────────
function setupSearch() {
  const input = document.getElementById("globalSearch");
  const btn = document.getElementById("searchBtn");
  const banner = document.getElementById("searchResultsBanner");
  const text = document.getElementById("searchResultsText");

  function doSearch() {
    searchQuery = input?.value.trim() || "";
    if (searchQuery) {
      const filtered = getFilteredExpenses();
      banner.hidden = false;
      text.textContent = `Showing ${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${searchQuery}"`;
      document
        .getElementById("view-expenses")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      banner.hidden = true;
    }
    renderExpenseTable();
  }

  btn?.addEventListener("click", doSearch);
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") doSearch();
  });

  document.getElementById("clearSearchBtn")?.addEventListener("click", () => {
    searchQuery = "";
    if (input) input.value = "";
    banner.hidden = true;
    renderExpenseTable();
  });
}

// ─── FILTERS ─────────────────────────────────────
function setupFilters() {
  document.getElementById("filterCategory")?.addEventListener("change", renderExpenseTable);
  document.getElementById("filterSort")?.addEventListener("change", renderExpenseTable);
}

// ─── EXPORT CSV ──────────────────────────────────
function setupExportCSV() {
  document.getElementById("exportCSVBtn")?.addEventListener("click", () => {
    const list = getFilteredExpenses();
    if (list.length === 0) {
      showToast("No expenses to export.", "warn");
      return;
    }
    const header = "ID,Title,Category,Date,Amount,Note";
    const rows = list.map(
      (e) =>
        `"${e.id}","${e.title.replace(/"/g, '""')}","${e.category}","${e.date}","${e.amount}","${(e.note || "").replace(/"/g, '""')}"`,
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${viewMonthKey()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${list.length} expense${list.length !== 1 ? "s" : ""} to CSV!`, "success");
  });
}

// ─── MONTH NAV ───────────────────────────────────
function setupMonthNav() {
  document.getElementById("prevMonth")?.addEventListener("click", () => {
    viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1);
    renderAll();
  });
  document.getElementById("nextMonth")?.addEventListener("click", () => {
    viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
    renderAll();
  });
}

// ─── DARK MODE & FONT SIZE BUTTONS ───────────────
function setupControls() {
  document.getElementById("darkModeToggle")?.addEventListener("click", () => {
    darkMode = !darkMode;
    applyDark();
  });
  document.getElementById("fontDecBtn")?.addEventListener("click", () => {
    if (fontSize > 12) {
      fontSize -= 1;
      applyFontSize();
    }
  });
  document.getElementById("fontNormBtn")?.addEventListener("click", () => {
    fontSize = 16;
    applyFontSize();
  });
  document.getElementById("fontIncBtn")?.addEventListener("click", () => {
    if (fontSize < 22) {
      fontSize += 1;
      applyFontSize();
    }
  });
  document.getElementById("analyticsBtn")?.addEventListener("click", () => {
    document.getElementById("analytics").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("helpBtn")?.addEventListener("click", () => {
    document.getElementById("about-section").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// ─── MOBILE MENU ─────────────────────────────────
function setupMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  btn?.addEventListener("click", () => {
    const open = !menu.hidden;
    menu.hidden = open;
    btn.setAttribute("aria-expanded", String(!open));
  });
  menu?.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.hidden = true;
      btn?.setAttribute("aria-expanded", "false");
    });
  });
}

// ─── FOOTER YEAR ─────────────────────────────────
function setupFooter() {
  const el = document.getElementById("footerYear");
  if (el) el.textContent = new Date().getFullYear();
}

// ─── KEYBOARD SHORTCUTS ──────────────────────────
function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    // Escape closes modals
    if (e.key === "Escape") {
      if (!document.getElementById("editModal").hidden) closeEditModal();
      if (!document.getElementById("deleteModal").hidden) closeDeleteModal();
    }
  });
}

// ─── SAMPLE DATA ─────────────────────────────────
function loadSampleData() {
  if (expenses.length > 0) return; // don't overwrite existing data
  const today = new Date();
  const y = today.getFullYear(),
    m = today.getMonth();
  // Use localDateStr to avoid UTC timezone shift
  const d = (day) => localDateStr(new Date(y, m, day));
  expenses = [
    {
      id: genId(),
      title: "Grocery Shopping",
      category: "Food",
      amount: 850,
      date: d(2),
      note: "Weekly groceries",
    },
    {
      id: genId(),
      title: "Uber to Airport",
      category: "Travel",
      amount: 420,
      date: d(4),
      note: "",
    },
    {
      id: genId(),
      title: "Netflix",
      category: "Entertainment",
      amount: 499,
      date: d(5),
      note: "Monthly plan",
    },
    {
      id: genId(),
      title: "Dinner at Zomato",
      category: "Food",
      amount: 620,
      date: d(7),
      note: "With friends",
    },
    {
      id: genId(),
      title: "Electricity Bill",
      category: "Utilities",
      amount: 1200,
      date: d(8),
      note: "June bill",
    },
    { id: genId(), title: "Pharmacy", category: "Health", amount: 340, date: d(10), note: "" },
    {
      id: genId(),
      title: "Online Course",
      category: "Education",
      amount: 999,
      date: d(12),
      note: "Udemy",
    },
    {
      id: genId(),
      title: "Shirts & Jeans",
      category: "Shopping",
      amount: 1800,
      date: d(14),
      note: "Myntra sale",
    },
    { id: genId(), title: "Lunch - Swiggy", category: "Food", amount: 280, date: d(16), note: "" },
    {
      id: genId(),
      title: "Train Tickets",
      category: "Travel",
      amount: 550,
      date: d(18),
      note: "Chennai trip",
    },
    { id: genId(), title: "Petrol", category: "Travel", amount: 380, date: d(20), note: "" },
    {
      id: genId(),
      title: "Coffee & Snacks",
      category: "Food",
      amount: 190,
      date: d(22),
      note: "Cafe Coffee Day",
    },
  ];
  budgets = {
    Food: 5000,
    Travel: 3000,
    Shopping: 3000,
    Entertainment: 1500,
    Health: 2000,
    Utilities: 2000,
    Education: 2000,
  };
  saveExpenses();
  saveBudgets();
}

// ─── INIT ────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Apply persisted preferences (before charts so renderCharts guard is not triggered)
  applyDark();
  applyFontSize();

  // Load sample data on first visit
  loadSampleData();

  // Setup all interactions
  setupControls();
  setupMobileMenu();
  setupAddExpenseForm();
  setupEditModal();
  setupDeleteModal();
  setupBudgetForm();
  setupSearch();
  setupFilters();
  setupExportCSV();
  setupMonthNav();
  setupFooter();
  setupKeyboard();

  // Mark app as initialized — now dark mode toggle can safely re-render charts
  appInitialized = true;

  // Initial render
  renderAll();
  renderHeroDonut();

  // Navbar scroll effect
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"], .utility-link, .mobile-link').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
});
