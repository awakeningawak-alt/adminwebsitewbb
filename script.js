// Password Owner (ganti sesuai keinginan lo)
const OWNER_PASSWORD = "BlastOwner2026";

// Storage keys
const STORAGE_KEYS = {
    VERIFIED_NUMBERS: 'wa_blast_verified',
    VERIFIED_GROUPS: 'wa_blast_verified_groups',
    VERIFIED_CHANNELS: 'wa_blast_verified_channels',
    UPDATE_HISTORY: 'wa_blast_updates',
    LATEST_VERSION: 'wa_blast_version',
    USERS: 'wa_blast_users',
    TOKENS: 'wa_blast_tokens',
    PREMIUM: 'wa_blast_premium'
};

// Data initialization
let verifiedNumbers = JSON.parse(localStorage.getItem(STORAGE_KEYS.VERIFIED_NUMBERS) || '["6283121811008"]');
let verifiedGroups = JSON.parse(localStorage.getItem(STORAGE_KEYS.VERIFIED_GROUPS) || '[]');
let verifiedChannels = JSON.parse(localStorage.getItem(STORAGE_KEYS.VERIFIED_CHANNELS) || '[]');
let updateHistory = JSON.parse(localStorage.getItem(STORAGE_KEYS.UPDATE_HISTORY) || '[]');
let currentVersion = localStorage.getItem(STORAGE_KEYS.LATEST_VERSION) || "V1.0.0";

// Mock user data (nanti sync dari website referral)
let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
let tokens = JSON.parse(localStorage.getItem(STORAGE_KEYS.TOKENS) || '{}');
let premiumUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.PREMIUM) || '{}');

// Current tab type for verification
let currentVerifyType = "number";

// Helper functions
function saveData() {
    localStorage.setItem(STORAGE_KEYS.VERIFIED_NUMBERS, JSON.stringify(verifiedNumbers));
    localStorage.setItem(STORAGE_KEYS.VERIFIED_GROUPS, JSON.stringify(verifiedGroups));
    localStorage.setItem(STORAGE_KEYS.VERIFIED_CHANNELS, JSON.stringify(verifiedChannels));
    localStorage.setItem(STORAGE_KEYS.UPDATE_HISTORY, JSON.stringify(updateHistory));
    localStorage.setItem(STORAGE_KEYS.LATEST_VERSION, currentVersion);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.TOKENS, JSON.stringify(tokens));
    localStorage.setItem(STORAGE_KEYS.PREMIUM, JSON.stringify(premiumUsers));
}

function updateStats() {
    document.getElementById('totalUsers').innerText = users.length;
    document.getElementById('onlineUsers').innerText = Math.floor(Math.random() * users.length) || 0;
    document.getElementById('offlineUsers').innerText = users.length - (document.getElementById('onlineUsers').innerText);
    
    let totalTokenCount = 0;
    for (let key in tokens) {
        totalTokenCount += tokens[key];
    }
    document.getElementById('totalTokens').innerText = totalTokenCount;
    
    let premiumCount = 0;
    for (let key in premiumUsers) {
        if (premiumUsers[key].active && new Date(premiumUsers[key].expires) > new Date()) {
            premiumCount++;
        }
    }
    document.getElementById('premiumUsers').innerText = premiumCount;
    document.getElementById('latestVersion').innerText = currentVersion;
}

function updateVerifiedList() {
    const list = document.getElementById('verifiedList');
    let allVerified = [];
    
    if (currentVerifyType === "number") {
        allVerified = verifiedNumbers.map(n => ({ value: n, type: "📱" }));
    } else if (currentVerifyType === "group") {
        allVerified = verifiedGroups.map(g => ({ value: g, type: "👥" }));
    } else {
        allVerified = verifiedChannels.map(c => ({ value: c, type: "📢" }));
    }
    
    list.innerHTML = allVerified.map(item => 
        `<li>${item.type} ${item.value} <span style="color:#E53935;">🔴 CENTANG MERAH</span></li>`
    ).join('');
}

function addVerified() {
    const input = document.getElementById('verifyInput');
    const value = input.value.trim();
    if (!value) return;
    
    if (currentVerifyType === "number") {
        if (!verifiedNumbers.includes(value)) {
            verifiedNumbers.push(value);
        }
    } else if (currentVerifyType === "group") {
        if (!verifiedGroups.includes(value)) {
            verifiedGroups.push(value);
        }
    } else {
        if (!verifiedChannels.includes(value)) {
            verifiedChannels.push(value);
        }
    }
    saveData();
    updateVerifiedList();
    input.value = '';
}

function removeVerified() {
    const input = document.getElementById('verifyInput');
    const value = input.value.trim();
    if (!value) return;
    
    if (currentVerifyType === "number") {
        verifiedNumbers = verifiedNumbers.filter(v => v !== value);
    } else if (currentVerifyType === "group") {
        verifiedGroups = verifiedGroups.filter(v => v !== value);
    } else {
        verifiedChannels = verifiedChannels.filter(v => v !== value);
    }
    saveData();
    updateVerifiedList();
    input.value = '';
}

function sendAnnouncement() {
    const title = document.getElementById('announceTitle').value;
    const body = document.getElementById('announceBody').value;
    
    if (!title || !body) {
        document.getElementById('announceResult').innerHTML = '<span style="color:#E53935;">❌ Judul dan isi harus diisi!</span>';
        return;
    }
    
    // Simulate sending push notification
    document.getElementById('announceResult').innerHTML = `
        <span style="color:#4CAF50;">✅ Pengumuman terkirim ke ${users.length} user + Owner!</span><br>
        <small>📢 ${title}: ${body.substring(0, 100)}</small>
    `;
    
    // Clear inputs
    document.getElementById('announceTitle').value = '';
    document.getElementById('announceBody').value = '';
}

function testAnnouncement() {
    const title = document.getElementById('announceTitle').value;
    const body = document.getElementById('announceBody').value;
    
    if (!title || !body) {
        document.getElementById('announceResult').innerHTML = '<span style="color:#E53935;">❌ Judul dan isi harus diisi!</span>';
        return;
    }
    
    document.getElementById('announceResult').innerHTML = `
        <span style="color:#4CAF50;">✅ Test pengumuman terkirim ke Owner (6283121811008)</span><br>
        <small>📢 ${title}: ${body.substring(0, 100)}</small>
    `;
}

// Simulate file upload (real implementation would need backend)
let uploadedApkUrl = null;
let uploadedVersion = null;

function uploadApk() {
    const fileInput = document.getElementById('apkFile');
    const file = fileInput.files[0];
    
    if (!file) {
        document.getElementById('updateStatus').innerHTML = '<span style="color:#E53935;">❌ Pilih file APK dulu!</span>';
        return;
    }
    
    if (!file.name.endsWith('.apk')) {
        document.getElementById('updateStatus').innerHTML = '<span style="color:#E53935;">❌ File harus .apk!</span>';
        return;
    }
    
    // Simulate upload
    const version = prompt("Masukkan versi baru (contoh: V1.0.1):", "V1.0.1");
    if (!version) return;
    
    uploadedVersion = version;
    uploadedApkUrl = URL.createObjectURL(file);
    
    document.getElementById('updateStatus').innerHTML = `
        <span style="color:#4CAF50;">✅ APK ${version} berhasil diupload!</span><br>
        <small>📦 ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)</small>
    `;
    document.getElementById('testBtn').disabled = false;
    document.getElementById('shareBtn').disabled = false;
}

function testApk() {
    if (uploadedApkUrl) {
        window.open(uploadedApkUrl, '_blank');
        document.getElementById('updateStatus').innerHTML += '<br><span style="color:#FF9800;">🔍 Uji coba APK sedang berjalan... Cek di HP owner.</span>';
    }
}

function shareUpdate() {
    if (!uploadedVersion || !uploadedApkUrl) {
        document.getElementById('updateStatus').innerHTML = '<span style="color:#E53935;">❌ Upload APK dulu sebelum share!</span>';
        return;
    }
    
    currentVersion = uploadedVersion;
    updateHistory.unshift({
        version: uploadedVersion,
        date: new Date().toISOString(),
        filename: document.getElementById('apkFile').files[0]?.name || 'unknown.apk'
    });
    saveData();
    updateStats();
    
    document.getElementById('updateStatus').innerHTML = `
        <span style="color:#4CAF50;">✅ UPDATE ${uploadedVersion} TELAH DI-SHARE KE ${users.length} USER!</span><br>
        <small>📢 Notifikasi update dikirim ke semua pengguna WhatsApp Blast.</small>
    `;
    
    updateHistoryList();
}

function updateHistoryList() {
    const list = document.getElementById('updateHistory');
    list.innerHTML = updateHistory.map(u => 
        `<li><strong>${u.version}</strong> - ${new Date(u.date).toLocaleString()} <span style="color:#4CAF50;">✓ SHARED</span></li>`
    ).join('');
}

function updateUsersTable() {
    const searchTerm = document.getElementById('searchUser')?.value.toLowerCase() || '';
    const filteredUsers = users.filter(user => 
        user.phone.includes(searchTerm) || 
        user.username.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = filteredUsers.map(user => {
        const userTokens = tokens[user.phone] || 0;
        const premium = premiumUsers[user.phone];
        const isPremium = premium && premium.active && new Date(premium.expires) > new Date();
        const expiresText = isPremium ? new Date(premium.expires).toLocaleString() : '-';
        
        return `
            <tr>
                <td>${user.phone}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td style="color:#FFD700;">${userTokens} token</td>
                <td style="color:${isPremium ? '#4CAF50' : '#888'}">${isPremium ? '⭐ Aktif' : 'Nonaktif'}</td>
                <td>${expiresText}</td>
            </tr>
        `;
    }).join('');
}

// Add mock users for demo
function initMockUsers() {
    if (users.length === 0) {
        users = [
            { phone: "628123456789", username: "blastuser1", email: "user1@email.com" },
            { phone: "628987654321", username: "blastuser2", email: "user2@email.com" },
            { phone: "628555555555", username: "blastuser3", email: "user3@email.com" }
        ];
        tokens = {
            "628123456789": 5,
            "628987654321": 12,
            "628555555555": 3
        };
        premiumUsers = {
            "628987654321": { active: true, expires: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString() }
        };
        saveData();
    }
}

// Tab navigation
function initTabs() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab-content');
    
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            const tabName = {
                'dashboard': 'Dashboard',
                'verify': 'Verifikasi Centang Merah',
                'announcement': 'Pengumuman Massal',
                'update': 'Upload Update APK',
                'users': 'Data User'
            };
            
            document.getElementById('pageTitle').innerText = tabName[tabId] || 'Dashboard';
            
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabs.forEach(tab => tab.classList.remove('active-tab'));
            document.getElementById(`${tabId}Tab`).classList.add('active-tab');
            
            if (tabId === 'users') {
                updateUsersTable();
            }
            if (tabId === 'verify') {
                updateVerifiedList();
            }
        });
    });
}

function initVerifyTypeButtons() {
    const typeBtns = document.querySelectorAll('.type-btn');
    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentVerifyType = btn.dataset.type;
            updateVerifiedList();
            document.getElementById('verifyInput').placeholder = 
                currentVerifyType === "number" ? "Masukkan nomor (contoh: 6283121811008)" :
                currentVerifyType === "group" ? "Masukkan link grup WhatsApp" :
                "Masukkan link channel WhatsApp";
        });
    });
}

// Chart initialization
function initChart() {
    const canvas = document.getElementById('growthChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dates = [];
    const counts = [];
    
    for (let i = 30; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        dates.push(date.toLocaleDateString());
        counts.push(Math.floor(Math.random() * 1000) + (30 - i) * 50);
    }
    
    canvas.width = 800;
    canvas.height = 300;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    
    ctx.fillStyle = '#1E1E1E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const maxCount = Math.max(...counts);
    const barWidth = canvas.width / counts.length - 2;
    
    counts.forEach((count, i) => {
        const height = (count / maxCount) * (canvas.height - 60);
        const x = i * (barWidth + 2);
        const y = canvas.height - height - 30;
        
        ctx.fillStyle = '#E53935';
        ctx.fillRect(x, y, barWidth, height);
        
        ctx.fillStyle = '#888';
        ctx.font = '10px Inter';
        if (i % 5 === 0) {
            ctx.fillText(dates[i].substring(5), x, canvas.height - 10);
        }
    });
    
    ctx.fillStyle = '#FFF';
    ctx.font = '12px Inter';
    ctx.fillText('30 hari terakhir', canvas.width - 120, 20);
}

// Login function
function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    if (password === OWNER_PASSWORD) {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('adminContainer').style.display = 'flex';
        updateStats();
        updateHistoryList();
        updateVerifiedList();
        updateUsersTable();
        initChart();
    } else {
        document.getElementById('loginError').innerText = '❌ Password salah! Akses ditolak.';
    }
}

function logout() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminContainer').style.display = 'none';
    document.getElementById('passwordInput').value = '';
}

// Initialize
function init() {
    initMockUsers();
    initTabs();
    initVerifyTypeButtons();
    updateStats();
    updateHistoryList();
    updateVerifiedList();
    updateUsersTable();
    
    // Listen for search input
    const searchInput = document.getElementById('searchUser');
    if (searchInput) {
        searchInput.addEventListener('input', updateUsersTable);
    }
}

document.addEventListener('DOMContentLoaded', init);