// ==========================================
// ICONS (icons.js)
// ==========================================
const icons = {
    wallet: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
    bank: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="7" rx="2"/><path d="M12 11v4"/><path d="M8 11v4"/><path d="M16 11v4"/><path d="M2 21h20"/><path d="M12 3 2 7h20z"/></svg>`,
    creditCard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
    coin: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>`,
    pieChart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`,
    transaction: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>`,
    calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`
};

// ==========================================
// STORE (store.js)
// ==========================================
const expenseCategories = [
    { id: 'comida', name: 'Comida', color: '#E76F51' },
    { id: 'transporte', name: 'Transporte', color: '#457B9D' },
    { id: 'hogar', name: 'Hogar', color: '#2A9D8F' },
    { id: 'salud', name: 'Salud', color: '#9D4EDD' },
    { id: 'entretenimiento', name: 'Entretenimiento', color: '#F4A261' },
    { id: 'compras', name: 'Compras', color: '#D4A373' },
    { id: 'servicios', name: 'Servicios', color: '#264653' },
    { id: 'repuestos', name: 'Repuestos', color: '#B5838D' },
    { id: 'otros', name: 'Otros', color: '#8D99AE' },
];

const incomeCategories = [
    { id: 'sueldo', name: 'Sueldo', color: '#3B82F6' },
    { id: 'venta', name: 'Ventas', color: '#06D6A0' },
    { id: 'repuesto_ingreso', name: 'Repuesto', color: '#B5838D' },
    { id: 'regalo', name: 'Regalo', color: '#FFD166' },
    { id: 'otros_ingreso', name: 'Otros', color: '#8D99AE' },
];

function formatDate(dateInput) {
    const d = new Date(dateInput);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
}

function getCategoryInfo(categoryId, type) {
    const list = type === 'income' ? incomeCategories : expenseCategories;
    return list.find(c => c.id === categoryId) || { id: 'otros', name: 'Otros', color: '#8D99AE' };
}

function populateCategorySelect(select, type, selectedId) {
    if (!select) return;
    const list = type === 'income' ? incomeCategories : expenseCategories;
    select.innerHTML = list.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    select.value = selectedId || list[0].id;
}

const defaultWallets = [
    { id: '1', name: 'Efectivo', balance: 0.00, currency: 'USD', color: 'var(--wallet-blue)', icon: 'wallet' },
];

// ==========================================
// MULTI-CURRENCY CONVERSION (por ahora, tasas fijas)
// ==========================================
const conversionRates = {
    'EUR->USD': 1.15,   // +15% a favor
    'USD->EUR': 0.85,   // -15% de recargo
    'EUR->USDT': 1.14,  // +14% a favor
    'USDT->EUR': 0.84,  // -16% de pérdida
};

function getConversionRate(fromCurrency, toCurrency) {
    if (fromCurrency === toCurrency) return 1;
    const key = `${fromCurrency}->${toCurrency}`;
    return conversionRates[key] !== undefined ? conversionRates[key] : 1;
}

function getEquivalentText(amount, fromCurrency) {
    if (fromCurrency === 'EUR') {
        return `≈ $ ${(amount * getConversionRate('EUR', 'USD')).toFixed(2)} USD`;
    } else if (fromCurrency === 'USD') {
        return `≈ € ${(amount * getConversionRate('USD', 'EUR')).toFixed(2)} EUR`;
    } else if (fromCurrency === 'USDT') {
        return `≈ € ${(amount * getConversionRate('USDT', 'EUR')).toFixed(2)} EUR`;
    }
    return '';
}

// Cuánto hay que descontar/depositar en la moneda de la billetera para que
// equivalga a "itemAmount" en la moneda del ítem (presupuesto/deuda/etc).
function getWalletAmountForItem(itemAmount, itemCurrency, walletCurrency) {
    if (!itemCurrency || itemCurrency === walletCurrency) return itemAmount;
    const rate = getConversionRate(walletCurrency, itemCurrency);
    return itemAmount / rate;
}


const state = {
    appName: "GREGORI GESTIÓN Ñ",
    wallets: JSON.parse(JSON.stringify(defaultWallets)),
    transactions: [],
    
    budgets: [], 
    goals: [],   
    debts: [],   
    recurrents: [], 
    receivables: [],
    
    get totalBalance() {
        return this.wallets.reduce((acc, wallet) => acc + wallet.balance, 0);
    },
    
    get currentMonthStats() {
        // Use calendar state for stats if we are viewing the calendar, otherwise current date
        const now = currentCalendarDate || new Date();
        const month = now.getMonth();
        const year = now.getFullYear();
        
        let income = 0;
        let expense = 0;
        
        this.transactions.forEach(tx => {
            const txDate = new Date(tx.date);
            if (txDate.getMonth() === month && txDate.getFullYear() === year) {
                if (tx.type === 'income') income += tx.amount;
                if (tx.type === 'expense') expense += tx.amount;
            }
        });
        
        return { income, expense, total: income - expense };
    },

    get expensesByCategory() {
        // Only expenses within the currently viewed month
        const now = currentCalendarDate || new Date();
        const month = now.getMonth();
        const year = now.getFullYear();

        const expenses = this.transactions.filter(tx => {
            if (tx.type !== 'expense') return false;
            const d = new Date(tx.date);
            return d.getMonth() === month && d.getFullYear() === year;
        });
        const grouped = {};
        let totalExpenses = 0;

        expenses.forEach(tx => {
            const info = getCategoryInfo(tx.category, 'expense');
            const cat = info.name;
            if (!grouped[cat]) grouped[cat] = { amount: 0, color: info.color };
            grouped[cat].amount += tx.amount;
            totalExpenses += tx.amount;
        });

        const result = [];
        for (const cat in grouped) {
            const percent = totalExpenses > 0 ? ((grouped[cat].amount / totalExpenses) * 100).toFixed(1) : 0;
            result.push({
                category: cat,
                amount: grouped[cat].amount,
                color: grouped[cat].color,
                percent: percent
            });
        }
        
        result.sort((a, b) => b.amount - a.amount);
        return { items: result, total: totalExpenses };
    },

    applyTransactionEffect(tx, reverse = false) {
        const multiplier = reverse ? -1 : 1;
        const fromWallet = this.wallets.find(w => w.id === tx.walletId);
        
        if (!fromWallet) return;

        if (tx.type === 'expense') {
            fromWallet.balance -= (tx.amount * multiplier);
        } else if (tx.type === 'income') {
            fromWallet.balance += (tx.amount * multiplier);
        } else if (tx.type === 'transfer') {
            const toWallet = this.wallets.find(w => w.id === tx.toWalletId);
            if (toWallet) {
                fromWallet.balance -= (tx.amount * multiplier);
                const rate = getConversionRate(fromWallet.currency, toWallet.currency);
                const convertedAmount = tx.amount * rate;
                toWallet.balance += (convertedAmount * multiplier);
            }
        }
    },

    attachConversionInfo(tx) {
        if (tx.type !== 'transfer') return;
        const fromWallet = this.wallets.find(w => w.id === tx.walletId);
        const toWallet = this.wallets.find(w => w.id === tx.toWalletId);
        if (fromWallet && toWallet && fromWallet.currency !== toWallet.currency) {
            const rate = getConversionRate(fromWallet.currency, toWallet.currency);
            tx.convertedAmount = tx.amount * rate;
            tx.toCurrency = toWallet.currency;
        } else {
            delete tx.convertedAmount;
            delete tx.toCurrency;
        }
    },

    addTransaction(tx) {
        // If no date provided, use now
        const txDate = tx.date ? new Date(tx.date).toISOString() : new Date().toISOString();
        const newTx = { ...tx, id: Date.now().toString(), date: txDate };
        this.attachConversionInfo(newTx);
        this.transactions.push(newTx);
        this.applyTransactionEffect(newTx);
    },

    updateTransaction(updatedTx) {
        const index = this.transactions.findIndex(t => t.id === updatedTx.id);
        if (index !== -1) {
            this.applyTransactionEffect(this.transactions[index], true);
            this.attachConversionInfo(updatedTx);
            this.transactions[index] = updatedTx;
            this.applyTransactionEffect(updatedTx);
        }
    },

    deleteTransaction(id) {
        const index = this.transactions.findIndex(t => t.id === id);
        if (index !== -1) {
            this.applyTransactionEffect(this.transactions[index], true);
            this.transactions.splice(index, 1);
        }
    },

    addWallet(walletData) {
        const newWallet = {
            id: Date.now().toString(),
            name: walletData.name,
            balance: 0, // Starts at 0, we'll add a transaction for initial balance
            currency: walletData.currency,
            color: walletData.color,
            icon: 'wallet'
        };
        this.wallets.push(newWallet);
        
        if (walletData.initialBalance > 0) {
            this.addTransaction({
                type: 'income',
                amount: walletData.initialBalance,
                note: 'Saldo inicial',
                walletId: newWallet.id,
                date: new Date().toISOString()
            });
        }
    },

    deleteWallet(id) {
        const walletIndex = this.wallets.findIndex(w => w.id === id);
        if (walletIndex === -1) return;
        
        // Remove wallet
        this.wallets.splice(walletIndex, 1);
        
        // Remove associated transactions
        this.transactions = this.transactions.filter(tx => {
            return tx.walletId !== id && tx.toWalletId !== id;
        });

        // Advanced items linked to this wallet don't strictly break, but recurrents might need update
        this.recurrents.forEach(r => {
            if (r.walletId === id) r.walletId = null; // Mark as needs update or handle gracefully
        });
    },

    resetData() {
        this.wallets = JSON.parse(JSON.stringify(defaultWallets));
        this.transactions = [];
        this.budgets = [];
        this.goals = [];
        this.debts = [];
        this.recurrents = [];
        this.receivables = [];
        currentCalendarDate = new Date();
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    }
};

// ==========================================
// PERSISTENCE (localStorage)
// ==========================================
const STORAGE_KEY = 'gregoriGestionN_data_v6';

function persistState() {
    try {
        const data = {
            appName: state.appName,
            wallets: state.wallets,
            transactions: state.transactions,
            budgets: state.budgets,
            goals: state.goals,
            debts: state.debts,
            recurrents: state.recurrents,
            receivables: state.receivables,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('No se pudo guardar en localStorage:', e);
    }
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (!data) return false;
        state.appName = data.appName || state.appName;
        state.wallets = Array.isArray(data.wallets) ? data.wallets : state.wallets;
        state.transactions = Array.isArray(data.transactions) ? data.transactions : [];
        state.budgets = Array.isArray(data.budgets) ? data.budgets : [];
        state.goals = Array.isArray(data.goals) ? data.goals : [];
        state.debts = Array.isArray(data.debts) ? data.debts : [];
        state.recurrents = Array.isArray(data.recurrents) ? data.recurrents : [];
        state.receivables = Array.isArray(data.receivables) ? data.receivables : [];
        return true;
    } catch (e) {
        console.error('No se pudo cargar desde localStorage:', e);
        return false;
    }
}

// ==========================================
// APP LOGIC (app.js)
// ==========================================
const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');
const headerTitle = document.getElementById('header-title');
const headerTitleContainer = document.querySelector('.top-bar-left');
const headerBalance = document.getElementById('header-balance');
const fabAdd = document.getElementById('fab-add');
const addModal = document.getElementById('add-modal');
const closeModalBtn = document.getElementById('close-modal');

// Wallet detail modal
const walletDetailModal = document.getElementById('wallet-detail-modal');
const closeDetailModalBtn = document.querySelector('.close-detail-modal');
const btnAdjustBalance = document.getElementById('btn-adjust-balance');
const btnWalletTransfer = document.getElementById('btn-wallet-transfer');
const btnDeleteWallet = document.getElementById('btn-delete-wallet');
let currentDetailWalletId = null;

// Edit modal
const editModal = document.getElementById('edit-modal');
const closeEditModalBtn = document.getElementById('close-edit-modal');
let currentEditTxId = null;

// Advanced Features Modals
const createItemModal = document.getElementById('create-item-modal');
const closeCreateModalBtn = document.querySelector('.close-create-modal');
const saveItemBtn = document.getElementById('save-item-btn');
let currentCreateType = null; 

const addFundsModal = document.getElementById('add-funds-modal');
const closeAddFundsModalBtn = document.querySelector('.close-add-funds-modal');
const saveFundsBtn = document.getElementById('save-funds-btn');
let currentFundItemId = null;
let currentFundItemType = null;

// Create Wallet Modal
const createWalletModal = document.getElementById('create-wallet-modal');
const closeCreateWalletModalBtn = document.querySelector('.close-create-wallet-modal');
const saveWalletBtn = document.getElementById('save-wallet-btn');

// Calendar State
let currentCalendarDate = new Date();

function init() {
    const hadData = loadState();
    setupNavigation();
    setupAddModal();
    setupEditModal();
    setupWalletDetailModal();
    setupCreateWalletModal();
    setupAdvancedSections();
    setupHeaderEvents();
    setupCalendarNav();
    setupTxMonthNav();
    setupStatsMonthNav();
    setupSearch();
    setupSettings();
    setupBalanceToggle();
    setupDayDetailModal();
    setupPayRecurrentModal();
    setupConfirmModal();
    setupRenameAppModal();
    setupAdjustBalanceModal();
    setupManageWalletsModal();
    startHeaderClock();

    if (!hadData) {
        state.wallets = [];
    }

    renderAll();

    if (!hadData) {
        showOnboarding();
    } else {
        checkFixedExpenseNotifications();
    }
}

function showOnboarding() {
    const modal = document.getElementById('onboarding-modal');
    const saveBtn = document.getElementById('onboarding-save-btn');
    const appNameInput = document.getElementById('onboarding-app-name');
    const nameInput = document.getElementById('onboarding-wallet-name');
    const balanceInput = document.getElementById('onboarding-wallet-balance');
    const currencySelect = document.getElementById('onboarding-wallet-currency');

    modal.classList.remove('hidden');

    saveBtn.addEventListener('click', function handler() {
        const appName = appNameInput.value.trim();
        const name = nameInput.value.trim() || 'Efectivo';
        const balance = parseFloat(balanceInput.value) || 0;
        const currency = currencySelect.value;

        if (appName) {
            state.appName = appName;
            headerTitle.textContent = appName;
        }

        state.addWallet({
            name: name,
            initialBalance: balance,
            currency: currency,
        });

        modal.classList.add('hidden');
        saveBtn.removeEventListener('click', handler);
        renderAll();
    });
}

function renderAll() {
    headerTitle.textContent = state.appName;
    updateHeaderBalance();
    renderWallets();
    renderTransactions();
    renderCalendar();
    renderStats();
}

function updateHeaderBalance() {
    if(headerBalance) headerBalance.textContent = `$ ${state.totalBalance.toFixed(2)}`;
}

// ---------------- HEADER DATE/TIME (Madrid) ----------------
function updateHeaderDateTime() {
    const el = document.getElementById('header-datetime');
    if (!el) return;
    const now = new Date();
    const parts = new Intl.DateTimeFormat('es-ES', {
        timeZone: 'Europe/Madrid',
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(now);
    const get = (type) => parts.find(p => p.type === type)?.value || '';
    el.textContent = `${get('day')}/${get('month')}/${get('year')} · ${get('hour')}:${get('minute')} (Madrid)`;
}

function startHeaderClock() {
    updateHeaderDateTime();
    setInterval(updateHeaderDateTime, 30000);
}
function setupHeaderEvents() {
    headerTitleContainer.addEventListener('click', () => {
        const modal = document.getElementById('rename-app-modal');
        const input = document.getElementById('rename-app-input');
        input.value = state.appName;
        modal.classList.remove('hidden');
    });
}

function setupRenameAppModal() {
    const modal = document.getElementById('rename-app-modal');
    const input = document.getElementById('rename-app-input');
    document.getElementById('close-rename-app-modal').addEventListener('click', () => modal.classList.add('hidden'));
    document.getElementById('rename-app-save-btn').addEventListener('click', () => {
        const newName = input.value.trim();
        if (newName !== '') {
            state.appName = newName;
            headerTitle.textContent = state.appName;
            renderWallets(); // persiste el cambio
        }
        modal.classList.add('hidden');
    });
}

// ---------------- GENERIC CONFIRM MODAL ----------------
let pendingConfirmCallback = null;

function showConfirm(message, onConfirm, title) {
    pendingConfirmCallback = onConfirm;
    document.getElementById('confirm-modal-title').textContent = title || 'Confirmar';
    document.getElementById('confirm-modal-message').textContent = message;
    document.getElementById('confirm-modal').classList.remove('hidden');
}

function setupConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('close-confirm-modal').addEventListener('click', () => {
        modal.classList.add('hidden');
        pendingConfirmCallback = null;
    });
    document.getElementById('confirm-modal-cancel-btn').addEventListener('click', () => {
        modal.classList.add('hidden');
        pendingConfirmCallback = null;
    });
    document.getElementById('confirm-modal-accept-btn').addEventListener('click', () => {
        modal.classList.add('hidden');
        if (pendingConfirmCallback) pendingConfirmCallback();
        pendingConfirmCallback = null;
    });
}

// ---------------- BALANCE VALIDATION HELPERS ----------------
function shakeInput(el) {
    if (!el) return;
    el.classList.remove('shake-error');
    void el.offsetWidth; // reflow para reiniciar la animación
    el.classList.add('shake-error');
    setTimeout(() => el.classList.remove('shake-error'), 550);
}

// Saldo disponible en la billetera, opcionalmente "devolviendo" el efecto
// de una transacción existente que se está editando.
function getAvailableBalance(walletId, excludingTx) {
    const wallet = state.wallets.find(w => w.id === walletId);
    if (!wallet) return 0;
    let available = wallet.balance;
    if (excludingTx && excludingTx.walletId === walletId) {
        if (excludingTx.type === 'expense' || excludingTx.type === 'transfer') {
            available += excludingTx.amount;
        }
    }
    return available;
}

// ---------------- NAVIGATION ----------------
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.dataset.target;
            if(!targetId) return; 
            
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            views.forEach(view => {
                if (view.id === targetId) {
                    view.classList.remove('hidden');
                } else {
                    view.classList.add('hidden');
                }
            });
            
            renderAll();
        });
    });
}

// ---------------- CREATE WALLET MODAL ----------------
// ---------------- MANAGE WALLETS (borrar billeteras) ----------------
function setupManageWalletsModal() {
    const modal = document.getElementById('manage-wallets-modal');
    const manageBtn = document.getElementById('wallet-manage-count');

    manageBtn.addEventListener('click', () => {
        renderManageWalletsList();
        modal.classList.remove('hidden');
    });

    document.getElementById('close-manage-wallets-modal').addEventListener('click', () => {
        modal.classList.add('hidden');
    });
}

function renderManageWalletsList() {
    const list = document.getElementById('manage-wallets-list');
    list.innerHTML = '';

    if (state.wallets.length === 0) {
        list.innerHTML = '<div class="text-muted text-sm">No tienes billeteras.</div>';
        return;
    }

    state.wallets.forEach(wallet => {
        const row = document.createElement('div');
        row.className = 'manage-wallet-row';
        row.innerHTML = `
            <div>
                <div class="font-bold">${wallet.name}</div>
                <div class="text-sm text-muted">$ ${wallet.balance.toFixed(2)} ${wallet.currency}</div>
            </div>
            <button class="icon-btn" style="color: var(--expense);" title="Eliminar billetera">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
        `;
        row.querySelector('button').addEventListener('click', () => {
            showConfirm(
                `¿Eliminar permanentemente la billetera "${wallet.name}"? También se borrarán TODAS las transacciones asociadas a ella.`,
                () => {
                    state.deleteWallet(wallet.id);
                    renderAll();
                    renderManageWalletsList();
                },
                'Eliminar billetera'
            );
        });
        list.appendChild(row);
    });
}

function setupCreateWalletModal() {
    closeCreateWalletModalBtn.addEventListener('click', () => {
        createWalletModal.classList.add('hidden');
    });

    // Color picker logic
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            colorOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });

    saveWalletBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('create-wallet-name').value;
        const balanceInput = parseFloat(document.getElementById('create-wallet-balance').value) || 0;
        const currencySelect = document.getElementById('create-wallet-currency').value;
        const selectedColorOpt = document.querySelector('.color-option.selected');
        const color = selectedColorOpt ? selectedColorOpt.dataset.color : 'var(--wallet-blue)';

        if (!nameInput.trim()) {
            alert('Por favor, ingresa un nombre para la billetera.');
            return;
        }

        state.addWallet({
            name: nameInput.trim(),
            initialBalance: balanceInput,
            currency: currencySelect,
            color: color
        });

        createWalletModal.classList.add('hidden');
        renderAll();
    });
}


// ---------------- ADVANCED SECTIONS (CREATE & FUND) ----------------
function setupAdvancedSections() {
    document.getElementById('btn-add-budget').addEventListener('click', () => openCreateModal('budget'));
    document.getElementById('btn-add-goal').addEventListener('click', () => openCreateModal('goal'));
    document.getElementById('btn-add-debt').addEventListener('click', () => openCreateModal('debt'));
    document.getElementById('btn-add-recurrent').addEventListener('click', () => openCreateModal('recurrent'));
    document.getElementById('btn-add-receivable').addEventListener('click', () => openCreateModal('receivable'));

    closeCreateModalBtn.addEventListener('click', () => createItemModal.classList.add('hidden'));
    closeAddFundsModalBtn.addEventListener('click', () => addFundsModal.classList.add('hidden'));

    saveItemBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('create-item-name').value;
        const amountInput = parseFloat(document.getElementById('create-item-amount').value);
        const currency = document.getElementById('create-item-currency').value;
        
        if (!nameInput || isNaN(amountInput) || amountInput <= 0) {
            alert('Por favor, ingresa un nombre y un monto válido.');
            return;
        }

        const newItem = {
            id: Date.now().toString(),
            name: nameInput,
            currency: currency
        };

        if (currentCreateType === 'recurrent') {
            newItem.amount = amountInput;
            const dayVal = parseInt(document.getElementById('create-item-day').value);
            newItem.day = (!isNaN(dayVal) && dayVal >= 1 && dayVal <= 31) ? dayVal : null;
            newItem.lastPaidMonth = '';
            state.recurrents.push(newItem);
        } else if (currentCreateType === 'receivable') {
            newItem.target = amountInput;
            newItem.current = 0;
            newItem.dueDate = document.getElementById('create-item-date').value || '';
            state.receivables.push(newItem);
        } else {
            newItem.target = amountInput;
            newItem.current = 0;
            if (currentCreateType === 'budget') state.budgets.push(newItem);
            if (currentCreateType === 'goal') state.goals.push(newItem);
            if (currentCreateType === 'debt') state.debts.push(newItem);
        }

        createItemModal.classList.add('hidden');
        renderWallets();
        renderCalendar();
    });

    document.getElementById('add-funds-amount').addEventListener('input', updateAddFundsConversionPreview);
    document.getElementById('add-funds-wallet-select').addEventListener('change', updateAddFundsConversionPreview);

    saveFundsBtn.addEventListener('click', () => {
        const amountInputEl = document.getElementById('add-funds-amount');
        const amount = parseFloat(amountInputEl.value);
        const walletId = document.getElementById('add-funds-wallet-select').value;

        if (isNaN(amount) || amount <= 0) {
            shakeInput(amountInputEl);
            return;
        }

        const wallet = state.wallets.find(w => w.id === walletId);
        if (!wallet) return;

        let itemArr, label, txType;
        if (currentFundItemType === 'budget') { itemArr = state.budgets; label = 'Aporte a presupuesto'; txType = 'expense'; }
        if (currentFundItemType === 'goal') { itemArr = state.goals; label = 'Aporte a objetivo'; txType = 'expense'; }
        if (currentFundItemType === 'debt') { itemArr = state.debts; label = 'Abono a deuda'; txType = 'expense'; }
        if (currentFundItemType === 'receivable') { itemArr = state.receivables; label = 'Cobro'; txType = 'income'; }

        const item = itemArr.find(i => i.id === currentFundItemId);
        if (!item) return;

        // "amount" está en la moneda del ítem; lo convertimos a la moneda de la billetera
        const itemCurrency = item.currency || 'USD';
        const walletAmount = getWalletAmountForItem(amount, itemCurrency, wallet.currency);

        if (txType === 'expense' && walletAmount > getAvailableBalance(walletId)) {
            shakeInput(amountInputEl);
            return;
        }

        let noteText = `${label}: ${item.name}`;
        if (wallet.currency !== itemCurrency) {
            noteText += ` (${amount.toFixed(2)} ${itemCurrency})`;
        }

        state.addTransaction({
            type: txType,
            amount: walletAmount,
            note: noteText,
            walletId: walletId,
            category: txType === 'income' ? 'venta' : 'otros'
        });

        item.current += amount;

        addFundsModal.classList.add('hidden');
        renderAll();
    });
}

let presetRecurrentDay = null;

function openCreateModal(type, presetDay) {
    currentCreateType = type;
    presetRecurrentDay = presetDay || null;
    const titleEl = document.getElementById('create-item-title');
    const nameLabel = document.getElementById('create-item-name-label');
    const nameInput = document.getElementById('create-item-name');
    const amountLabel = document.getElementById('create-item-amount-label');
    const amountInput = document.getElementById('create-item-amount');
    const walletGroup = document.getElementById('create-item-wallet-group');
    const dayGroup = document.getElementById('create-item-day-group');
    const dayInput = document.getElementById('create-item-day');
    const dateGroup = document.getElementById('create-item-date-group');
    const dateInput = document.getElementById('create-item-date');

    nameInput.value = '';
    amountInput.value = '';
    dayInput.value = '';
    dateInput.value = '';
    document.getElementById('create-item-currency').value = 'USD';
    walletGroup.classList.add('hidden');
    dayGroup.classList.add('hidden');
    dateGroup.classList.add('hidden');

    if (type === 'budget') {
        titleEl.textContent = 'Nuevo Presupuesto';
        nameLabel.textContent = 'Nombre (Ej. Viaje, Fiesta)';
        amountLabel.textContent = 'Monto Objetivo';
    } else if (type === 'goal') {
        titleEl.textContent = 'Nuevo Objetivo';
        nameLabel.textContent = 'Nombre (Ej. Carro, Teléfono)';
        amountLabel.textContent = 'Costo Total';
    } else if (type === 'debt') {
        titleEl.textContent = 'Nueva Deuda';
        nameLabel.textContent = 'Descripción (Ej. Tarjeta de crédito)';
        amountLabel.textContent = 'Deuda Total';
    } else if (type === 'receivable') {
        titleEl.textContent = 'Nueva Cuenta por Cobrar';
        nameLabel.textContent = 'Descripción (Ej. Préstamo a Juan)';
        amountLabel.textContent = 'Monto a cobrar';
        dateGroup.classList.remove('hidden');
    } else if (type === 'recurrent') {
        titleEl.textContent = 'Nuevo Gasto Fijo';
        nameLabel.textContent = 'Descripción (Ej. Alquiler, Luz, Netflix)';
        amountLabel.textContent = 'Costo Mensual';
        dayGroup.classList.remove('hidden');
        if (presetRecurrentDay) dayInput.value = presetRecurrentDay;
    }

    createItemModal.classList.remove('hidden');
}

function openAddFundsModal(id, type) {
    currentFundItemId = id;
    currentFundItemType = type;
    
    let itemArr;
    if (type === 'budget') itemArr = state.budgets;
    if (type === 'goal') itemArr = state.goals;
    if (type === 'debt') itemArr = state.debts;
    if (type === 'receivable') itemArr = state.receivables;
    
    const item = itemArr.find(i => i.id === id);
    if (!item) return;

    const curr = item.currency || 'USD';
    const remaining = Math.max(0, item.target - item.current);
    const walletLabel = document.querySelector('#add-funds-modal label');
    
    if (type === 'receivable') {
        document.getElementById('add-funds-title').textContent = `Cobrar: ${item.name}`;
        if (walletLabel) walletLabel.textContent = 'Depositar en billetera';
    } else {
        document.getElementById('add-funds-title').textContent = `Aportar a ${item.name}`;
        if (walletLabel) walletLabel.textContent = 'Aportar desde Billetera';
    }
    document.getElementById('add-funds-remaining').textContent = `${remaining.toFixed(2)} ${curr}`;
    document.getElementById('add-funds-amount').value = '';
    document.getElementById('add-funds-conversion-info').textContent = '';
    
    populateWalletSelects(document.getElementById('add-funds-wallet-select'));
    addFundsModal.classList.remove('hidden');
    updateAddFundsConversionPreview();
}

function updateAddFundsConversionPreview() {
    const infoEl = document.getElementById('add-funds-conversion-info');
    if (!infoEl) return;

    let itemArr;
    if (currentFundItemType === 'budget') itemArr = state.budgets;
    if (currentFundItemType === 'goal') itemArr = state.goals;
    if (currentFundItemType === 'debt') itemArr = state.debts;
    if (currentFundItemType === 'receivable') itemArr = state.receivables;
    const item = itemArr ? itemArr.find(i => i.id === currentFundItemId) : null;
    if (!item) { infoEl.textContent = ''; return; }

    const amount = parseFloat(document.getElementById('add-funds-amount').value);
    const walletId = document.getElementById('add-funds-wallet-select').value;
    const wallet = state.wallets.find(w => w.id === walletId);
    const itemCurrency = item.currency || 'USD';

    if (!wallet || isNaN(amount) || amount <= 0) { infoEl.textContent = ''; return; }

    if (wallet.currency === itemCurrency) {
        infoEl.textContent = '';
        return;
    }

    const walletAmount = getWalletAmountForItem(amount, itemCurrency, wallet.currency);
    const verb = currentFundItemType === 'receivable' ? 'Se depositará' : 'Se descontará';
    infoEl.textContent = `${amount.toFixed(2)} ${itemCurrency} = ${walletAmount.toFixed(2)} ${wallet.currency}. ${verb} de tu billetera.`;
}

let currentPayRecurrentId = null;

function openPayRecurrentModal(id) {
    const item = state.recurrents.find(i => i.id === id);
    if (!item) return;
    currentPayRecurrentId = id;

    const curr = item.currency || 'USD';
    document.getElementById('pay-recurrent-title').textContent = `Pagar ${item.name} (${item.amount.toFixed(2)} ${curr})`;
    populateWalletSelects(document.getElementById('pay-recurrent-wallet-select'));
    document.getElementById('pay-recurrent-conversion-info').textContent = '';
    document.getElementById('pay-recurrent-modal').classList.remove('hidden');
    updatePayRecurrentConversionPreview();
}

function updatePayRecurrentConversionPreview() {
    const infoEl = document.getElementById('pay-recurrent-conversion-info');
    if (!infoEl) return;
    const item = state.recurrents.find(i => i.id === currentPayRecurrentId);
    if (!item) { infoEl.textContent = ''; return; }

    const walletId = document.getElementById('pay-recurrent-wallet-select').value;
    const wallet = state.wallets.find(w => w.id === walletId);
    const itemCurrency = item.currency || 'USD';

    if (!wallet || wallet.currency === itemCurrency) {
        infoEl.textContent = '';
        return;
    }

    const walletAmount = getWalletAmountForItem(item.amount, itemCurrency, wallet.currency);
    infoEl.textContent = `${item.amount.toFixed(2)} ${itemCurrency} = ${walletAmount.toFixed(2)} ${wallet.currency}. Se descontará de tu billetera.`;
}

function setupPayRecurrentModal() {
    document.getElementById('close-pay-recurrent-modal').addEventListener('click', () => {
        document.getElementById('pay-recurrent-modal').classList.add('hidden');
    });

    document.getElementById('pay-recurrent-wallet-select').addEventListener('change', updatePayRecurrentConversionPreview);

    document.getElementById('pay-recurrent-confirm-btn').addEventListener('click', () => {
        const item = state.recurrents.find(i => i.id === currentPayRecurrentId);
        if (!item) return;
        const walletSelectEl = document.getElementById('pay-recurrent-wallet-select');
        const walletId = walletSelectEl.value;
        if (!walletId) return;

        const wallet = state.wallets.find(w => w.id === walletId);
        if (!wallet) return;
        const itemCurrency = item.currency || 'USD';
        const walletAmount = getWalletAmountForItem(item.amount, itemCurrency, wallet.currency);

        if (walletAmount > getAvailableBalance(walletId)) {
            shakeInput(walletSelectEl);
            return;
        }

        let noteText = `Pago Gasto Fijo: ${item.name}`;
        if (wallet.currency !== itemCurrency) {
            noteText += ` (${item.amount.toFixed(2)} ${itemCurrency})`;
        }

        state.addTransaction({
            type: 'expense',
            amount: walletAmount,
            note: noteText,
            walletId: walletId,
            category: 'servicios'
        });

        const currentMonthString = new Date().getFullYear() + '-' + new Date().getMonth();
        item.lastPaidMonth = currentMonthString;

        document.getElementById('pay-recurrent-modal').classList.add('hidden');
        document.getElementById('day-detail-modal').classList.add('hidden');
        renderAll();
    });
}

// ---------------- ADD/EDIT TX MODALS ----------------
function setupAddModal() {
    const typeBtns = document.querySelectorAll('#add-modal .type-btn');
    const walletSelect = document.getElementById('wallet-select');
    const walletToSelect = document.getElementById('wallet-to-select');
    const transferGroup = document.getElementById('transfer-to-group');
    const categoryGroup = document.getElementById('tx-category-group');
    const categorySelect = document.getElementById('tx-category');
    const saveBtn = document.getElementById('save-tx-btn');
    const amountInput = document.getElementById('tx-amount');
    const dateInput = document.getElementById('tx-date');
    const noteInput = document.getElementById('tx-note');
    
    let currentType = 'expense';
    
    fabAdd.addEventListener('click', () => {
        addModal.classList.remove('hidden');
        populateWalletSelects(walletSelect, walletToSelect);
        populateCategorySelect(categorySelect, currentType);
        dateInput.value = new Date().toISOString().split('T')[0]; // Default to today
    });
    
    closeModalBtn.addEventListener('click', () => {
        addModal.classList.add('hidden');
        resetModal();
    });
    
    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            
            if (currentType === 'transfer') {
                transferGroup.classList.remove('hidden');
                categoryGroup.classList.add('hidden');
            } else {
                transferGroup.classList.add('hidden');
                categoryGroup.classList.remove('hidden');
                populateCategorySelect(categorySelect, currentType);
            }
        });
    });
    
    saveBtn.addEventListener('click', () => {
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            shakeInput(amountInput);
            return;
        }
        
        const txDate = dateInput.value;
        if (!txDate) {
            alert('Por favor, selecciona una fecha.');
            return;
        }

        if ((currentType === 'expense' || currentType === 'transfer')) {
            const available = getAvailableBalance(walletSelect.value);
            if (amount > available) {
                shakeInput(amountInput);
                return;
            }
        }

        const tx = {
            type: currentType,
            amount: amount,
            note: noteInput.value,
            date: txDate,
            walletId: walletSelect.value
        };
        
        if (currentType === 'transfer') {
            tx.toWalletId = walletToSelect.value;
            if (tx.walletId === tx.toWalletId) {
                alert('No puedes transferir a la misma billetera.');
                return;
            }
        } else {
            tx.category = categorySelect.value;
        }
        
        state.addTransaction(tx);
        
        addModal.classList.add('hidden');
        resetModal();
        renderAll();
    });

    function resetModal() {
        amountInput.value = '';
        noteInput.value = '';
        currentType = 'expense';
        typeBtns.forEach(b => b.classList.remove('active'));
        typeBtns[0].classList.add('active');
        transferGroup.classList.add('hidden');
        categoryGroup.classList.remove('hidden');
        populateCategorySelect(categorySelect, 'expense');
    }
}

function setupEditModal() {
    const typeBtns = document.querySelectorAll('#edit-modal .edit-type-btn');
    const walletSelect = document.getElementById('edit-wallet-select');
    const walletToSelect = document.getElementById('edit-wallet-to-select');
    const transferGroup = document.getElementById('edit-transfer-to-group');
    const categoryGroup = document.getElementById('edit-tx-category-group');
    const categorySelect = document.getElementById('edit-tx-category');
    const updateBtn = document.getElementById('update-tx-btn');
    const deleteBtn = document.getElementById('delete-tx-btn');
    const amountInput = document.getElementById('edit-tx-amount');
    const dateInput = document.getElementById('edit-tx-date');
    const noteInput = document.getElementById('edit-tx-note');
    
    let currentType = 'expense';
    
    closeEditModalBtn.addEventListener('click', () => {
        editModal.classList.add('hidden');
    });

    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            
            if (currentType === 'transfer') {
                transferGroup.classList.remove('hidden');
                categoryGroup.classList.add('hidden');
            } else {
                transferGroup.classList.add('hidden');
                categoryGroup.classList.remove('hidden');
                populateCategorySelect(categorySelect, currentType);
            }
        });
    });
    
    updateBtn.addEventListener('click', () => {
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            shakeInput(amountInput);
            return;
        }

        const txDate = dateInput.value;
        if (!txDate) {
            alert('Por favor, selecciona una fecha.');
            return;
        }
        
        const existingTx = state.transactions.find(t => t.id === currentEditTxId);
        if (!existingTx) return;

        if (currentType === 'expense' || currentType === 'transfer') {
            const available = getAvailableBalance(walletSelect.value, existingTx);
            if (amount > available) {
                shakeInput(amountInput);
                return;
            }
        }

        const updatedTx = {
            ...existingTx,
            type: currentType,
            amount: amount,
            note: noteInput.value,
            date: txDate,
            walletId: walletSelect.value
        };
        
        if (currentType === 'transfer') {
            updatedTx.toWalletId = walletToSelect.value;
            if (updatedTx.walletId === updatedTx.toWalletId) {
                alert('No puedes transferir a la misma billetera.');
                return;
            }
            delete updatedTx.category;
        } else {
            updatedTx.category = categorySelect.value;
            delete updatedTx.toWalletId;
        }
        
        state.updateTransaction(updatedTx);
        
        editModal.classList.add('hidden');
        renderAll();
        
        if (!walletDetailModal.classList.contains('hidden')) {
            openWalletDetail(currentDetailWalletId);
        }
    });

    deleteBtn.addEventListener('click', () => {
        showConfirm('¿Eliminar esta transacción?', () => {
            state.deleteTransaction(currentEditTxId);
            editModal.classList.add('hidden');
            renderAll();
            
            if (!walletDetailModal.classList.contains('hidden')) {
                openWalletDetail(currentDetailWalletId);
            }
        }, 'Eliminar transacción');
    });
}

function openEditModal(txId) {
    currentEditTxId = txId;
    const tx = state.transactions.find(t => t.id === txId);
    if (!tx) return;

    const walletSelect = document.getElementById('edit-wallet-select');
    const walletToSelect = document.getElementById('edit-wallet-to-select');
    populateWalletSelects(walletSelect, walletToSelect);

    const amountInput = document.getElementById('edit-tx-amount');
    const dateInput = document.getElementById('edit-tx-date');
    const noteInput = document.getElementById('edit-tx-note');
    const transferGroup = document.getElementById('edit-transfer-to-group');
    const categoryGroup = document.getElementById('edit-tx-category-group');
    const categorySelect = document.getElementById('edit-tx-category');
    const typeBtns = document.querySelectorAll('#edit-modal .edit-type-btn');

    amountInput.value = tx.amount;
    noteInput.value = tx.note || '';
    
    // Parse date for input
    const d = new Date(tx.date);
    dateInput.value = d.toISOString().split('T')[0];

    walletSelect.value = tx.walletId;
    
    typeBtns.forEach(b => b.classList.remove('active'));
    const activeBtn = Array.from(typeBtns).find(b => b.dataset.type === tx.type);
    if (activeBtn) activeBtn.classList.add('active');

    if (tx.type === 'transfer') {
        transferGroup.classList.remove('hidden');
        categoryGroup.classList.add('hidden');
        walletToSelect.value = tx.toWalletId;
    } else {
        transferGroup.classList.add('hidden');
        categoryGroup.classList.remove('hidden');
        populateCategorySelect(categorySelect, tx.type, tx.category);
    }

    editModal.classList.remove('hidden');
}

// ---------------- WALLET DETAIL MODAL ----------------
function setupWalletDetailModal() {
    closeDetailModalBtn.addEventListener('click', () => {
        walletDetailModal.classList.add('hidden');
        currentDetailWalletId = null;
    });

    btnAdjustBalance.addEventListener('click', () => {
        const wallet = state.wallets.find(w => w.id === currentDetailWalletId);
        if (!wallet) return;

        document.getElementById('adjust-balance-current').textContent = `$ ${wallet.balance.toFixed(2)} ${wallet.currency}`;
        document.getElementById('adjust-balance-input').value = wallet.balance.toFixed(2);
        document.getElementById('adjust-balance-modal').classList.remove('hidden');
    });

    btnWalletTransfer.addEventListener('click', () => {
        walletDetailModal.classList.add('hidden');
        
        const walletSelect = document.getElementById('wallet-select');
        const walletToSelect = document.getElementById('wallet-to-select');
        populateWalletSelects(walletSelect, walletToSelect);
        
        walletSelect.value = currentDetailWalletId;
        
        const typeBtns = document.querySelectorAll('#add-modal .type-btn');
        typeBtns.forEach(b => b.classList.remove('active'));
        const transferBtn = Array.from(typeBtns).find(b => b.dataset.type === 'transfer');
        if(transferBtn) transferBtn.click(); 
        
        document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
        addModal.classList.remove('hidden');
    });

    btnDeleteWallet.addEventListener('click', () => {
        const wallet = state.wallets.find(w => w.id === currentDetailWalletId);
        if (!wallet) return;

        showConfirm(
            `¿Eliminar permanentemente la billetera "${wallet.name}"? También se borrarán TODAS las transacciones asociadas a ella.`,
            () => {
                state.deleteWallet(wallet.id);
                walletDetailModal.classList.add('hidden');
                renderAll();
            },
            'Eliminar billetera'
        );
    });
}

function setupAdjustBalanceModal() {
    const modal = document.getElementById('adjust-balance-modal');
    const input = document.getElementById('adjust-balance-input');
    document.getElementById('close-adjust-balance-modal').addEventListener('click', () => modal.classList.add('hidden'));

    document.getElementById('adjust-balance-save-btn').addEventListener('click', () => {
        const wallet = state.wallets.find(w => w.id === currentDetailWalletId);
        if (!wallet) return;

        const parsed = parseFloat(input.value);
        if (isNaN(parsed)) {
            shakeInput(input);
            return;
        }

        const target = Math.max(0, parsed); // el saldo nunca puede ser negativo
        if (target !== wallet.balance) {
            const diff = target - wallet.balance;
            const type = diff > 0 ? 'income' : 'expense';

            state.addTransaction({
                type: type,
                amount: Math.abs(diff),
                note: 'Ajuste',
                date: new Date().toISOString(),
                walletId: wallet.id
            });
        }

        modal.classList.add('hidden');
        renderAll();
        openWalletDetail(wallet.id); // Refresh
    });
}

function openWalletDetail(walletId) {
    currentDetailWalletId = walletId;
    const wallet = state.wallets.find(w => w.id === walletId);
    if (!wallet) return;

    document.getElementById('detail-wallet-name').textContent = wallet.name;
    document.getElementById('detail-wallet-balance').textContent = `$ ${wallet.balance.toFixed(2)} ${wallet.currency}`;
    
    const list = document.getElementById('detail-transaction-list');
    list.innerHTML = '';

    const walletTxs = state.transactions.filter(tx => tx.walletId === walletId || tx.toWalletId === walletId).reverse();
    
    if (walletTxs.length === 0) {
        list.innerHTML = '<div class="text-muted text-center mt-4">No hay movimientos en esta billetera.</div>';
    } else {
        walletTxs.forEach(tx => {
            list.appendChild(createTransactionElement(tx, walletId));
        });
    }

    walletDetailModal.classList.remove('hidden');
}


function populateWalletSelects(select1, select2) {
    const options = state.wallets.map(w => `<option value="${w.id}">${w.name} ($ ${w.balance.toFixed(2)} ${w.currency})</option>`).join('');
    select1.innerHTML = options;
    if(select2) select2.innerHTML = options;
}

// ---------------- RENDERING ----------------

function renderWallets() {
    persistState();

    const grid = document.getElementById('wallet-grid');
    if(!grid) return;
    
    grid.innerHTML = '';
    
    state.wallets.forEach(wallet => {
        const card = document.createElement('div');
        card.className = 'wallet-card';
        card.style.backgroundColor = wallet.color;

        let conversionHtml = '';
        if (wallet.currency === 'EUR') {
            const usdEquivalent = wallet.balance * getConversionRate('EUR', 'USD');
            conversionHtml = `<div style="font-size:0.65rem; opacity:0.85;">≈ $ ${usdEquivalent.toFixed(2)} USD</div>`;
        }
        
        card.innerHTML = `
            ${icons[wallet.icon] || icons.wallet}
            <div class="name">${wallet.name}</div>
            <div class="balance">$ ${wallet.balance.toFixed(2)} <span style="font-size:0.6rem;">${wallet.currency}</span></div>
            ${conversionHtml}
            <div class="action-icon">...</div>
        `;
        
        card.addEventListener('click', () => openWalletDetail(wallet.id));
        grid.appendChild(card);
    });
    
    const addCard = document.createElement('div');
    addCard.className = 'wallet-card';
    addCard.style.border = '1px dashed var(--border-color)';
    addCard.style.backgroundColor = 'transparent';
    addCard.innerHTML = `
        <div style="font-size: 2rem; color: var(--text-muted);">+</div>
    `;
    addCard.addEventListener('click', () => {
        // Reset form
        document.getElementById('create-wallet-name').value = '';
        document.getElementById('create-wallet-balance').value = '';
        document.getElementById('create-wallet-currency').value = 'USD';
        
        const colorOptions = document.querySelectorAll('.color-option');
        colorOptions.forEach(o => o.classList.remove('selected'));
        colorOptions[0].classList.add('selected');

        createWalletModal.classList.remove('hidden');
    });

    grid.appendChild(addCard);

    const viewWallet = document.getElementById('view-wallet');
    if(viewWallet) {
        const balanceSpan = document.getElementById('wallet-total-balance');
        if(balanceSpan) balanceSpan.textContent = balanceHidden ? '••••••' : `$ ${state.totalBalance.toFixed(2)}`;

        const totalUSD = state.wallets.reduce((sum, w) => sum + (w.balance * getConversionRate(w.currency, 'USD')), 0);
        const totalEUR = totalUSD * getConversionRate('USD', 'EUR');

        const eurEl = document.getElementById('wallet-total-eur');
        const usdEl = document.getElementById('wallet-total-usd');
        if (eurEl) eurEl.textContent = balanceHidden ? '' : `≈ € ${totalEUR.toFixed(2)} EUR`;
        if (usdEl) usdEl.textContent = balanceHidden ? '' : `≈ $ ${totalUSD.toFixed(2)} USD (total convertido)`;
    }

    const manageCountBtn = document.getElementById('wallet-manage-count');
    if (manageCountBtn) manageCountBtn.textContent = `Administrar(${state.wallets.length})`;

    renderAdvancedLists();
}

function renderAdvancedLists() {
    const renderProgressItems = (arr, listId, type) => {
        const list = document.getElementById(listId);
        if(!list) return;
        list.innerHTML = '';
        arr.forEach(item => {
            const percent = item.target > 0 ? Math.min(100, (item.current / item.target) * 100) : 0;
            const curr = item.currency || 'USD';
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-header">
                    <span class="item-name">${item.name}</span>
                    <span class="item-amounts">${item.current.toFixed(2)} / ${item.target.toFixed(2)} ${curr}</span>
                </div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${percent}%;"></div>
                </div>
            `;
            card.addEventListener('click', () => openAddFundsModal(item.id, type));
            list.appendChild(card);
        });
    };

    renderProgressItems(state.budgets, 'budget-list', 'budget');
    renderProgressItems(state.goals, 'goal-list', 'goal');
    renderProgressItems(state.debts, 'debt-list', 'debt');
    renderProgressItems(state.receivables, 'receivable-list', 'receivable');

    const recList = document.getElementById('recurrent-list');
    if(recList) {
        recList.innerHTML = '';
        const currentMonthString = new Date().getFullYear() + '-' + new Date().getMonth();
        
        state.recurrents.forEach(item => {
            const isPaid = item.lastPaidMonth === currentMonthString;
            const dayLabel = item.day ? `Día ${item.day} de cada mes` : 'Sin día fijo';
            const curr = item.currency || 'USD';
            
            const card = document.createElement('div');
            card.className = 'recurrent-card';
            
            let btnHtml = isPaid ? `<span class="recurrent-paid">Pagado</span>` : `<button class="recurrent-pay-btn">Pagar</button>`;
            
            card.innerHTML = `
                <div class="recurrent-info">
                    <div class="name">${item.name} - ${item.amount.toFixed(2)} ${curr}</div>
                    <div class="details">${dayLabel}</div>
                </div>
                ${btnHtml}
            `;
            
            if (!isPaid) {
                card.querySelector('.recurrent-pay-btn').addEventListener('click', () => openPayRecurrentModal(item.id));
            }
            recList.appendChild(card);
        });
    }
}


function createTransactionElement(tx, contextWalletId = null) {
    const item = document.createElement('div');
    item.className = 'tx-item';
    item.style.padding = '16px';
    item.style.borderBottom = '1px solid var(--border-color)';
    item.style.display = 'flex';
    item.style.justifyContent = 'space-between';
    
    let iconHtml = icons.transaction;
    let colorClass = '';
    let amountPrefix = '';
    
    let effectiveType = tx.type;
    
    if (contextWalletId && tx.type === 'transfer') {
        if (tx.walletId === contextWalletId) {
            effectiveType = 'expense';
        } else if (tx.toWalletId === contextWalletId) {
            effectiveType = 'income'; 
        }
    }

    if (effectiveType === 'income') {
        colorClass = 'income';
        amountPrefix = '+';
    } else if (effectiveType === 'expense') {
        colorClass = 'expense';
        amountPrefix = '-';
    } else if (effectiveType === 'transfer') {
        colorClass = 'text-muted';
        amountPrefix = '';
    }

    let currStr = '';
    const w = state.wallets.find(w => w.id === tx.walletId);
    if(w) currStr = ` ${w.currency}`;

    const dateStr = formatDate(tx.date);
    
    let noteDesc = tx.note;
    if (!noteDesc && tx.type !== 'transfer') {
        noteDesc = getCategoryInfo(tx.category, tx.type).name;
    } else if (!noteDesc) {
        noteDesc = 'Transacción';
    }
    if (tx.type === 'transfer' && !contextWalletId) {
        const toW = state.wallets.find(w => w.id === tx.toWalletId);
        noteDesc = `Transferencia a ${toW ? toW.name : '?'}`;
    } else if (tx.type === 'transfer' && contextWalletId) {
        if (tx.walletId === contextWalletId) {
             const toW = state.wallets.find(w => w.id === tx.toWalletId);
             noteDesc = `Enviado a ${toW ? toW.name : '?'}`;
        } else {
             const fromW = state.wallets.find(w => w.id === tx.walletId);
             noteDesc = `Recibido de ${fromW ? fromW.name : '?'}`;
        }
    }

    let conversionHtml = '';
    if (tx.type === 'transfer' && tx.convertedAmount != null) {
        const fromCurr = w ? w.currency : '';
        conversionHtml = `<div class="text-sm text-muted mt-1">$ ${tx.amount.toFixed(2)} ${fromCurr} → $ ${tx.convertedAmount.toFixed(2)} ${tx.toCurrency}</div>`;
    } else if ((tx.type === 'income' || tx.type === 'expense') && w) {
        const eq = getEquivalentText(tx.amount, w.currency);
        if (eq) conversionHtml = `<div class="text-sm text-muted mt-1">${eq}</div>`;
    }

    item.innerHTML = `
        <div class="flex-center gap-2">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--bg-card); display:flex; align-items:center; justify-content:center;">
                ${iconHtml}
            </div>
            <div>
                <div class="font-bold">${noteDesc}</div>
                <div class="text-sm text-muted">${dateStr}</div>
                ${conversionHtml}
            </div>
        </div>
        <div class="font-bold ${colorClass}">
            ${amountPrefix}$ ${tx.amount.toFixed(2)}<span style="font-size:0.6rem; margin-left:2px">${currStr}</span>
        </div>
    `;

    item.addEventListener('click', () => openEditModal(tx.id));

    return item;
}

const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const monthNamesShort = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function renderTransactions() {
    const list = document.getElementById('transaction-list');
    if(!list) return;

    const titleEl = document.getElementById('tx-month-year-title');
    if (titleEl) titleEl.textContent = `${monthNamesShort[currentCalendarDate.getMonth()]} ${currentCalendarDate.getFullYear()}`;

    const month = currentCalendarDate.getMonth();
    const year = currentCalendarDate.getFullYear();
    const monthTransactions = state.transactions.filter(tx => {
        const d = new Date(tx.date);
        return d.getMonth() === month && d.getFullYear() === year;
    });

    if (monthTransactions.length === 0) {
        const emptyState = list.querySelector('.empty-state');
        if(!emptyState) {
            list.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon-wrapper">
                        <svg width="80" height="100" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="5" y="5" width="70" height="90" rx="4" fill="white" stroke="#222" stroke-width="3"/>
                            <path d="M75 25L55 5V25H75Z" fill="white" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
                            <rect x="15" y="30" width="12" height="12" fill="#FFD166" stroke="#222" stroke-width="2"/>
                            <rect x="15" y="48" width="12" height="12" fill="#EF476F" stroke="#222" stroke-width="2"/>
                            <rect x="15" y="66" width="12" height="12" fill="#06D6A0" stroke="#222" stroke-width="2"/>
                            <rect x="15" y="84" width="12" height="12" fill="#118AB2" stroke="#222" stroke-width="2"/>
                            <line x1="35" y1="36" x2="60" y2="36" stroke="#222" stroke-width="2" stroke-linecap="round"/>
                            <line x1="35" y1="54" x2="60" y2="54" stroke="#222" stroke-width="2" stroke-linecap="round"/>
                            <line x1="35" y1="72" x2="60" y2="72" stroke="#222" stroke-width="2" stroke-linecap="round"/>
                            <line x1="35" y1="90" x2="60" y2="90" stroke="#222" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <h2>Sin transacción</h2>
                    <p>Toca el botón + para agregar su primer transacción.</p>
                </div>
            `;
        }
        return;
    }

    list.innerHTML = ''; 
    
    // Sort transactions by date descending
    const sorted = [...monthTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sorted.forEach(tx => {
        list.appendChild(createTransactionElement(tx));
    });
}

function renderStats() {
    const statsView = document.getElementById('view-stats');
    if (!statsView) return;

    const statsTitleEl = document.getElementById('stats-month-year-title');
    if (statsTitleEl) statsTitleEl.textContent = `${monthNamesShort[currentCalendarDate.getMonth()]} ${currentCalendarDate.getFullYear()}`;

    const stats = state.currentMonthStats;
    
    const incomeEl = statsView.querySelector('.income');
    const expEl = statsView.querySelector('.expense');
    const totEl = statsView.querySelector('.total');
    
    if(incomeEl) incomeEl.textContent = `$ ${stats.income.toFixed(2)}`;
    if(expEl) expEl.textContent = `$ ${stats.expense.toFixed(2)}`;
    if(totEl) totEl.textContent = `$ ${stats.total.toFixed(2)}`;

    const balanceVals = statsView.querySelectorAll('.text-lg.mt-1');
    if(balanceVals.length >= 2) {
        balanceVals[1].textContent = `$ ${state.totalBalance.toFixed(2)}`; 
    }

    const expensesData = state.expensesByCategory;
    const legendContainer = statsView.querySelector('.chart-legend');
    const donutCenterAmt = statsView.querySelector('.donut-center .text-lg');
    const donutChart = statsView.querySelector('.donut-chart');
    
    if (donutCenterAmt) donutCenterAmt.textContent = `$ ${expensesData.total.toFixed(2)}`;
    
    if (legendContainer) {
        legendContainer.innerHTML = '';
        if (expensesData.items.length === 0) {
            legendContainer.innerHTML = '<div class="text-muted text-sm">Sin gastos aún</div>';
            if(donutChart) donutChart.style.background = 'conic-gradient(var(--bg-card) 0% 100%)';
        } else {
            let conicStops = [];
            let currentPercent = 0;
            
            expensesData.items.forEach(item => {
                legendContainer.innerHTML += `
                    <div class="legend-item">
                        <span class="dot" style="background: ${item.color}"></span>
                        <span style="flex:1;">${item.category}</span>
                        <span>(${item.percent}%)</span>
                    </div>
                `;
                
                const p = parseFloat(item.percent);
                conicStops.push(`${item.color} ${currentPercent}% ${currentPercent + p}%`);
                currentPercent += p;
            });
            
            if(donutChart) {
                donutChart.style.background = `conic-gradient(${conicStops.join(', ')})`;
            }
        }
    }
}

// ---------------- SEARCH ----------------
function setupSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchModal = document.getElementById('search-modal');
    const closeBtn = document.getElementById('close-search-modal');
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');

    searchBtn.addEventListener('click', () => {
        input.value = '';
        results.innerHTML = '<div class="text-muted text-sm mt-2">Escribe para buscar...</div>';
        searchModal.classList.remove('hidden');
        setTimeout(() => input.focus(), 100);
    });

    closeBtn.addEventListener('click', () => searchModal.classList.add('hidden'));

    input.addEventListener('input', () => {
        const query = input.value.trim().toLowerCase();
        if (!query) {
            results.innerHTML = '<div class="text-muted text-sm mt-2">Escribe para buscar...</div>';
            return;
        }

        const matches = state.transactions.filter(tx => {
            const wallet = state.wallets.find(w => w.id === tx.walletId);
            const catInfo = tx.type !== 'transfer' ? getCategoryInfo(tx.category, tx.type) : null;
            const haystack = [
                tx.note || '',
                catInfo ? catInfo.name : '',
                wallet ? wallet.name : '',
                String(tx.amount)
            ].join(' ').toLowerCase();
            return haystack.includes(query);
        }).sort((a, b) => new Date(b.date) - new Date(a.date));

        results.innerHTML = '';
        if (matches.length === 0) {
            results.innerHTML = '<div class="text-muted text-sm mt-2">Sin resultados.</div>';
            return;
        }

        matches.forEach(tx => {
            const el = document.createElement('div');
            el.className = 'search-result-item flex-between';
            const wallet = state.wallets.find(w => w.id === tx.walletId);
            const label = tx.note || (tx.type !== 'transfer' ? getCategoryInfo(tx.category, tx.type).name : 'Transferencia');
            const sign = tx.type === 'income' ? '+' : (tx.type === 'expense' ? '-' : '');
            const colorClass = tx.type === 'income' ? 'income' : (tx.type === 'expense' ? 'expense' : 'text-muted');
            el.innerHTML = `
                <div>
                    <div class="font-bold">${label}</div>
                    <div class="text-sm text-muted">${wallet ? wallet.name : ''} · ${formatDate(tx.date)}</div>
                </div>
                <div class="font-bold ${colorClass}">${sign}$ ${tx.amount.toFixed(2)}</div>
            `;
            el.addEventListener('click', () => {
                searchModal.classList.add('hidden');
                openEditModal(tx.id);
            });
            results.appendChild(el);
        });
    });
}

// ---------------- SETTINGS (dark/light mode) ----------------
const THEME_KEY = 'gregoriGestionN_theme';

function applyTheme(theme) {
    document.body.classList.toggle('light-mode', theme === 'light');
    const toggle = document.getElementById('dark-mode-toggle');
    if (toggle) toggle.checked = (theme !== 'light');
}

function setupSettings() {
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeBtn = document.getElementById('close-settings-modal');
    const darkToggle = document.getElementById('dark-mode-toggle');

    const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(savedTheme);

    settingsBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
    closeBtn.addEventListener('click', () => settingsModal.classList.add('hidden'));

    darkToggle.addEventListener('change', () => {
        const theme = darkToggle.checked ? 'dark' : 'light';
        applyTheme(theme);
        localStorage.setItem(THEME_KEY, theme);
    });

    setupBackup();
}

// ---------------- BACKUP (exportar / importar) ----------------
function getBackupData() {
    return {
        appName: state.appName,
        wallets: state.wallets,
        transactions: state.transactions,
        budgets: state.budgets,
        goals: state.goals,
        debts: state.debts,
        recurrents: state.recurrents,
        receivables: state.receivables,
        exportedAt: new Date().toISOString()
    };
}

function exportBackup() {
    const data = getBackupData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const dateStr = formatDate(new Date()).replace(/\//g, '-');
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-${(state.appName || 'finanzas').replace(/\s+/g, '_')}-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function applyBackupData(data) {
    state.appName = data.appName || state.appName;
    state.wallets = Array.isArray(data.wallets) ? data.wallets : [];
    state.transactions = Array.isArray(data.transactions) ? data.transactions : [];
    state.budgets = Array.isArray(data.budgets) ? data.budgets : [];
    state.goals = Array.isArray(data.goals) ? data.goals : [];
    state.debts = Array.isArray(data.debts) ? data.debts : [];
    state.recurrents = Array.isArray(data.recurrents) ? data.recurrents : [];
    state.receivables = Array.isArray(data.receivables) ? data.receivables : [];
    headerTitle.textContent = state.appName;
    renderAll();
}

function setupBackup() {
    const exportBtn = document.getElementById('export-backup-btn');
    const importBtn = document.getElementById('import-backup-btn');
    const importInput = document.getElementById('import-backup-input');

    exportBtn.addEventListener('click', exportBackup);

    importBtn.addEventListener('click', () => importInput.click());

    importInput.addEventListener('change', () => {
        const file = importInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            let data;
            try {
                data = JSON.parse(e.target.result);
            } catch (err) {
                alert('El archivo no es un respaldo válido.');
                importInput.value = '';
                return;
            }

            if (!data || typeof data !== 'object' || !Array.isArray(data.wallets)) {
                alert('El archivo no es un respaldo válido.');
                importInput.value = '';
                return;
            }

            importInput.value = '';

            showConfirm(
                'Importar este respaldo reemplazará TODOS los datos actuales de la app. ¿Continuar?',
                () => {
                    applyBackupData(data);
                    document.getElementById('settings-modal').classList.add('hidden');
                },
                'Importar respaldo'
            );
        };
        reader.readAsText(file);
    });
}

// ---------------- BALANCE VISIBILITY ----------------
let balanceHidden = false;

function setupBalanceToggle() {
    const btn = document.getElementById('toggle-balance-visibility');
    if (!btn) return;
    btn.addEventListener('click', () => {
        balanceHidden = !balanceHidden;
        btn.textContent = balanceHidden ? '🙈' : '👁️';
        renderWallets();
    });
}

// ---------------- CALENDAR NAV ----------------
function setupCalendarNav() {
    const prevBtn = document.getElementById('cal-prev-month');
    const nextBtn = document.getElementById('cal-next-month');

    if(prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
            renderCalendar();
        });
    }

    if(nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
            renderCalendar();
        });
    }
}

function setupTxMonthNav() {
    const prevBtn = document.getElementById('tx-prev-month');
    const nextBtn = document.getElementById('tx-next-month');
    if (prevBtn) prevBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderAll();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderAll();
    });
}

function setupStatsMonthNav() {
    const prevBtn = document.getElementById('stats-prev-month');
    const nextBtn = document.getElementById('stats-next-month');
    if (prevBtn) prevBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderAll();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderAll();
    });
}

function renderCalendar() {
    const calendarDays = document.getElementById('calendar-days');
    const viewCalendar = document.getElementById('view-calendar');
    const titleEl = document.getElementById('calendar-month-year-title');
    if (!calendarDays || !viewCalendar) return;

    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    if(titleEl) {
        titleEl.textContent = `${monthNames[month]} ${year}`;
    }

    const stats = state.currentMonthStats;
    const incomeEl = viewCalendar.querySelector('.income');
    const expEl = viewCalendar.querySelector('.expense');
    const totEl = viewCalendar.querySelector('.total');
    
    if(incomeEl) incomeEl.textContent = `$ ${stats.income.toFixed(2)}`;
    if(expEl) expEl.textContent = `$ ${stats.expense.toFixed(2)}`;
    if(totEl) totEl.textContent = `$ ${stats.total.toFixed(2)}`;

    calendarDays.innerHTML = '';
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const txByDay = {};
    state.transactions.forEach(tx => {
        const d = new Date(tx.date);
        if (d.getMonth() === month && d.getFullYear() === year) {
            const dateStr = d.getDate();
            if (!txByDay[dateStr]) txByDay[dateStr] = 0;

            const fromWallet = state.wallets.find(w => w.id === tx.walletId);
            const fromCurrency = fromWallet ? fromWallet.currency : 'USD';

            if (tx.type === 'income') {
                txByDay[dateStr] += tx.amount * getConversionRate(fromCurrency, 'USD');
            } else if (tx.type === 'expense') {
                txByDay[dateStr] -= tx.amount * getConversionRate(fromCurrency, 'USD');
            } else if (tx.type === 'transfer') {
                const toWallet = state.wallets.find(w => w.id === tx.toWalletId);
                const toCurrency = toWallet ? toWallet.currency : fromCurrency;
                const convertedAmount = tx.convertedAmount != null ? tx.convertedAmount : tx.amount;
                txByDay[dateStr] -= tx.amount * getConversionRate(fromCurrency, 'USD');
                txByDay[dateStr] += convertedAmount * getConversionRate(toCurrency, 'USD');
            }
        }
    });

    const recurrentDays = new Set(state.recurrents.filter(r => r.day).map(r => r.day));

    for (let i = 0; i < firstDay; i++) {
        const num = daysInPrevMonth - firstDay + i + 1;
        const cell = document.createElement('div');
        cell.className = 'day-cell other-month';
        cell.textContent = num;
        calendarDays.appendChild(cell);
    }

    const today = new Date();

    for (let i = 1; i <= daysInMonth; i++) {
        const net = txByDay[i] || 0;

        const cell = document.createElement('div');
        cell.className = 'day-cell';
        cell.style.cursor = 'pointer';

        const numSpan = document.createElement('div');
        numSpan.textContent = i;
        cell.appendChild(numSpan);

        if (Math.abs(net) > 0.004) {
            const netEl = document.createElement('div');
            netEl.style.fontSize = '0.65rem';
            netEl.style.fontWeight = '600';
            netEl.style.color = net > 0 ? 'var(--income)' : 'var(--expense)';
            netEl.textContent = `$${Math.abs(net).toFixed(0)}`;
            cell.appendChild(netEl);
        }

        if (recurrentDays.has(i)) {
            const marker = document.createElement('div');
            marker.textContent = '🔔';
            marker.style.fontSize = '0.6rem';
            marker.style.position = 'absolute';
            marker.style.top = '4px';
            marker.style.right = '4px';
            cell.style.position = 'relative';
            cell.appendChild(marker);
        }

        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            cell.style.background = 'rgba(59, 130, 246, 0.2)';
            cell.style.border = '1px solid var(--primary)';
        }

        cell.addEventListener('click', () => openDayDetail(i));
        calendarDays.appendChild(cell);
    }
}

// ---------------- DAY DETAIL / FIXED EXPENSES ----------------
function openDayDetail(day) {
    const modal = document.getElementById('day-detail-modal');
    const titleEl = document.getElementById('day-detail-title');
    const body = document.getElementById('day-detail-body');
    const addBtn = document.getElementById('day-detail-add-recurrent-btn');

    titleEl.textContent = `Día ${day} de ${monthNames[currentCalendarDate.getMonth()]}`;

    const itemsForDay = state.recurrents.filter(r => r.day === day);
    body.innerHTML = '';

    if (itemsForDay.length === 0) {
        body.innerHTML = '<div class="text-muted text-sm">No hay gastos fijos marcados este día.</div>';
    } else {
        const currentMonthString = new Date().getFullYear() + '-' + new Date().getMonth();
        itemsForDay.forEach(item => {
            const isPaid = item.lastPaidMonth === currentMonthString;
            const card = document.createElement('div');
            card.className = 'recurrent-card';
            card.innerHTML = `
                <div class="recurrent-info">
                    <div class="name">${item.name} - ${item.amount.toFixed(2)} ${item.currency || 'USD'}</div>
                    <div class="details">Recordatorio mensual</div>
                </div>
                ${isPaid ? '<span class="recurrent-paid">Pagado</span>' : '<button class="recurrent-pay-btn">Pagar</button>'}
            `;
            if (!isPaid) {
                card.querySelector('.recurrent-pay-btn').addEventListener('click', () => openPayRecurrentModal(item.id));
            }
            body.appendChild(card);
        });
    }

    addBtn.onclick = () => {
        modal.classList.add('hidden');
        openCreateModal('recurrent', day);
    };

    modal.classList.remove('hidden');
}

function setupDayDetailModal() {
    document.getElementById('close-day-detail-modal').addEventListener('click', () => {
        document.getElementById('day-detail-modal').classList.add('hidden');
    });
}

// ---------------- NOTIFICATIONS (gastos fijos) ----------------
function checkFixedExpenseNotifications() {
    if (!('Notification' in window)) return;

    const today = new Date();
    const todayDay = today.getDate();
    const currentMonthString = today.getFullYear() + '-' + today.getMonth();

    const dueToday = state.recurrents.filter(r => r.day === todayDay && r.lastPaidMonth !== currentMonthString);
    if (dueToday.length === 0) return;

    const notifiedKey = `gregoriGestionN_notified_${currentMonthString}`;
    let notifiedIds = [];
    try { notifiedIds = JSON.parse(localStorage.getItem(notifiedKey) || '[]'); } catch(e) {}

    const pending = dueToday.filter(r => !notifiedIds.includes(r.id));
    if (pending.length === 0) return;

    const notify = () => {
        pending.forEach(item => {
            try {
                new Notification('Recordatorio de gasto fijo', {
                    body: `Hoy toca pagar: ${item.name} (${item.amount.toFixed(2)} ${item.currency || 'USD'})`
                });
            } catch (e) {}
        });
        try {
            localStorage.setItem(notifiedKey, JSON.stringify([...notifiedIds, ...pending.map(p => p.id)]));
        } catch (e) {}
    };

    if (Notification.permission === 'granted') {
        notify();
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(perm => {
            if (perm === 'granted') notify();
        });
    }
}

document.addEventListener('DOMContentLoaded', init);
