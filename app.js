// Calculadora de Orçamento Pessoal
// Dados são persistidos em localStorage (namespace: 'pbc:v1')
const storeKey = 'pbc:v1';

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function loadState() {
  try {
    const raw = localStorage.getItem(storeKey);
    if (!raw) return { incomes: [], expenses: [], goal: 0 };
    const obj = JSON.parse(raw);
    return { incomes: obj.incomes || [], expenses: obj.expenses || [], goal: obj.goal || 0 };
  } catch (e) {
    console.error('Erro ao carregar estado', e);
    return { incomes: [], expenses: [], goal: 0 };
  }
}

function saveState(state) {
  localStorage.setItem(storeKey, JSON.stringify(state));
}

let state = loadState();
let chart;

const incomeForm = document.getElementById('income-form');
const incomeName = document.getElementById('income-name');
const incomeAmount = document.getElementById('income-amount');
const incomeList = document.getElementById('income-list');
const incomeTotal = document.getElementById('income-total');

const expenseForm = document.getElementById('expense-form');
const expenseName = document.getElementById('expense-name');
const expenseCategory = document.getElementById('expense-category');
const expenseAmount = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const expenseTotal = document.getElementById('expense-total');

const goalForm = document.getElementById('goal-form');
const goalAmount = document.getElementById('goal-amount');

const netBalance = document.getElementById('net-balance');
const saveRate = document.getElementById('save-rate');
const goalLabel = document.getElementById('goal-label');

const exportBtn = document.getElementById('export-btn');
const importFile = document.getElementById('import-file');
const resetBtn = document.getElementById('reset-btn');
const catCanvas = document.getElementById('catChart');

function render() {
  // render income list
  incomeList.innerHTML = '';
  let sumIncome = 0;
  state.incomes.forEach((item, idx) => {
    sumIncome += item.amount;
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="name">${item.name}</span>
      <span class="muted">Renda</span>
      <span class="amount">${formatBRL(item.amount)}</span>
      <button data-type="income" data-idx="${idx}">Remover</button>
    `;
    incomeList.appendChild(li);
  });
  incomeTotal.textContent = formatBRL(sumIncome);

  // render expense list
  expenseList.innerHTML = '';
  let sumExpense = 0;
  const byCat = {};
  state.expenses.forEach((item, idx) => {
    sumExpense += item.amount;
    byCat[item.category] = (byCat[item.category] || 0) + item.amount;
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="name">${item.name}</span>
      <span class="muted">${item.category}</span>
      <span class="amount">-${formatBRL(item.amount)}</span>
      <button data-type="expense" data-idx="${idx}">Remover</button>
    `;
    expenseList.appendChild(li);
  });
  expenseTotal.textContent = formatBRL(sumExpense);

  // summary
  const net = sumIncome - sumExpense;
  netBalance.textContent = formatBRL(net);
  netBalance.classList.toggle('positive', net >= 0);
  netBalance.classList.toggle('negative', net < 0);

  const rate = sumIncome > 0 ? ((net > 0 ? net : 0) / sumIncome) * 100 : 0;
  saveRate.textContent = `${rate.toFixed(1)}%`;

  goalLabel.textContent = state.goal > 0 ? formatBRL(state.goal) : '—';

  // chart
  const labels = Object.keys(byCat);
  const data = Object.values(byCat);
  if (chart) chart.destroy();
  chart = new Chart(catCanvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data
      }]
    },
    options: {
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.label}: ${formatBRL(ctx.raw)}`
          }
        }
      }
    }
  });
}

incomeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = incomeName.value.trim();
  const amount = parseFloat(incomeAmount.value);
  if (!name || isNaN(amount) || amount < 0) return;
  state.incomes.push({ name, amount });
  saveState(state);
  incomeForm.reset();
  render();
});

expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = expenseName.value.trim();
  const category = expenseCategory.value;
  const amount = parseFloat(expenseAmount.value);
  if (!name || isNaN(amount) || amount < 0) return;
  state.expenses.push({ name, category, amount });
  saveState(state);
  expenseForm.reset();
  render();
});

goalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const goal = parseFloat(goalAmount.value);
  state.goal = isNaN(goal) || goal < 0 ? 0 : goal;
  saveState(state);
  goalForm.reset();
  render();
});

[incomeList, expenseList].forEach(list => {
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const type = btn.dataset.type;
    const idx = parseInt(btn.dataset.idx, 10);
    if (type === 'income') state.incomes.splice(idx, 1);
    if (type === 'expense') state.expenses.splice(idx, 1);
    saveState(state);
    render();
  });
});

exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const ts = new Date().toISOString().slice(0,10);
  a.download = `orcamento-pessoal-${ts}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

importFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const obj = JSON.parse(reader.result);
      if (!obj || typeof obj !== 'object') throw new Error('JSON inválido');
      state = { incomes: obj.incomes || [], expenses: obj.expenses || [], goal: obj.goal || 0 };
      saveState(state);
      render();
    } catch (err) {
      alert('Falha ao importar: ' + err.message);
    } finally {
      importFile.value = '';
    }
  };
  reader.readAsText(file);
});

resetBtn.addEventListener('click', () => {
  if (!confirm('Tem certeza que deseja apagar todos os dados?')) return;
  state = { incomes: [], expenses: [], goal: 0 };
  saveState(state);
  render();
});

// primeira renderização
render();
