// ==========================================
// 1. MULTI-PAGE NAVIGATION
// ==========================================

function switchPage(pageId) {
    document.querySelectorAll('.page-section').forEach((section) => {
        section.classList.remove('page-active');
        section.classList.add('hidden');
    });

    const target = document.getElementById(`page-${pageId}`);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('page-active');
    }

    document.querySelectorAll('.nav-btn').forEach((btn) => {
        btn.className = 'nav-btn px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 text-slate-600 hover:text-slate-900';
    });

    const activeNav = document.getElementById(`nav-${pageId}`);
    if (activeNav) {
        activeNav.className = 'nav-btn px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 bg-blue-600 text-white shadow-sm';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 2. MODAL DETAIL SKALA JARINGAN
// ==========================================

const skalaDataInfo = {
    wpan: {
        title: 'WPAN (Wireless Personal Area Network)',
        badge: 'Jarak Pendek (1 - 10 Meter)',
        badgeClass: 'bg-indigo-600',
        imgUrl: 'Gambar/WPAN (Wireless Personal Area Network.jpeg',
        desc: 'WPAN adalah jaringan nirkabel yang jangkauannya sangat dekat, biasanya hanya berpusat di sekitar tubuh seseorang atau dalam satu ruangan kecil. Digunakan untuk menghubungkan perangkat personal secara nirkabel tanpa kabel fisik.',
        range: '1 - 10 Meter',
        examples: 'Bluetooth, Infrared, TWS / Earphone Wireless'
    },
    wlan: {
        title: 'WLAN (Wireless Local Area Network)',
        badge: 'Jarak Menengah (10 - 100 Meter)',
        badgeClass: 'bg-blue-600',
        imgUrl: 'Gambar/WLAN (Wireless Local Area Network).jpeg',
        desc: 'WLAN menghubungkan beberapa perangkat ke internet atau jaringan lokal dalam satu area gedung, rumah, sekolah, atau kafe menggunakan Access Point atau Router Wi-Fi.',
        range: '10 - 100 Meter',
        examples: 'Wi-Fi Router, Hotspot HP, Wireless Access Point'
    },
    wman: {
        title: 'WMAN (Wireless Metropolitan Area Network)',
        badge: 'Jarak Kota (5 - 50 KM)',
        badgeClass: 'bg-emerald-600',
        imgUrl: 'Gambar/WMAN (Wireless Metropolitan Area Network).jpeg',
        desc: 'WMAN dirancang untuk menghubungkan beberapa gedung atau area yang terpisah jarak jauh dalam satu lingkup kota menggunakan gelombang radio berdaya tinggi atau antena Point-to-Point.',
        range: '5 - 50 KM',
        examples: 'WiMAX, Antena Radio Outdoor P2P Antar Gedung'
    },
    wwan: {
        title: 'WWAN (Wireless Wide Area Network)',
        badge: 'Jarak Global / Lintas Negara',
        badgeClass: 'bg-orange-600',
        imgUrl: 'Gambar/WWAN (Wireless Wide Area Network).jpeg',
        desc: 'WWAN adalah jaringan tanpa kabel dengan jangkauan paling luas di dunia. Jaringan ini memanfaatkan menara seluler operator telekomunikasi atau satelit di orbit bumi untuk menghubungkan antar wilayah, pulau, dan negara.',
        range: 'Seluruh Dunia / Antar Benua',
        examples: 'Jaringan Seluler 4G / 5G, Satelit Starlink, GPS'
    }
};

function openSkalaModal(key) {
    const data = skalaDataInfo[key];
    if (!data) return;

    document.getElementById('modal-skala-title').innerText = data.title;
    document.getElementById('modal-skala-desc').innerText = data.desc;
    document.getElementById('modal-skala-range').innerText = data.range;
    document.getElementById('modal-skala-examples').innerText = data.examples;

    const badge = document.getElementById('modal-skala-badge');
    badge.innerText = data.badge;
    badge.className = `px-3 py-1 rounded-lg text-white font-bold text-xs uppercase tracking-wider ${data.badgeClass}`;

    const modalImg = document.getElementById('modal-skala-img');
    modalImg.src = data.imgUrl;
    modalImg.alt = data.title;

    const modal = document.getElementById('skala-modal');
    const box = document.getElementById('skala-modal-box');
    modal.classList.remove('hidden');

    setTimeout(() => {
        box.classList.remove('scale-90', 'opacity-0');
        box.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeSkalaModal() {
    const modal = document.getElementById('skala-modal');
    const box = document.getElementById('skala-modal-box');
    if (modal.classList.contains('hidden')) return;

    box.classList.remove('scale-100', 'opacity-100');
    box.classList.add('scale-90', 'opacity-0');

    setTimeout(() => {
        modal.classList.add('hidden');
    }, 250);
}

// ==========================================
// 3. DATA & INTERAKSI MEDIA TRANSMISI
// ==========================================

const materiThemes = {
    blue: {
        tabActive: 'text-blue-600',
        pillBg: 'bg-blue-600/85',
        iconBg: 'bg-blue-600 shadow-blue-500/30',
        gaugeIcon: 'text-blue-600',
        distBadge: 'bg-blue-50 text-blue-700',
        specHover: 'hover:bg-blue-50'
    },
    indigo: {
        tabActive: 'text-indigo-600',
        pillBg: 'bg-indigo-600/85',
        iconBg: 'bg-indigo-600 shadow-indigo-500/30',
        gaugeIcon: 'text-indigo-600',
        distBadge: 'bg-indigo-50 text-indigo-700',
        specHover: 'hover:bg-indigo-50'
    },
    red: {
        tabActive: 'text-red-600',
        pillBg: 'bg-red-600/85',
        iconBg: 'bg-red-600 shadow-red-500/30',
        gaugeIcon: 'text-red-600',
        distBadge: 'bg-red-50 text-red-700',
        specHover: 'hover:bg-red-50'
    },
    orange: {
        tabActive: 'text-orange-600',
        pillBg: 'bg-orange-600/85',
        iconBg: 'bg-orange-600 shadow-orange-500/30',
        gaugeIcon: 'text-orange-600',
        distBadge: 'bg-orange-50 text-orange-700',
        specHover: 'hover:bg-orange-50'
    }
};

const materiData = {
    wifi: {
        title: 'Wi-Fi (Gelombang Radio WLAN)',
        imageUrl: 'Gambar/Wi-Fi (Gelombang Radio WLAN).jpeg',
        icon: 'fa-solid fa-wifi',
        theme: 'blue',
        desc: 'Menggunakan gelombang radio untuk menghubungkan banyak perangkat ke internet secara lokal dengan kecepatan tinggi dan mampu menembus tembok tipis.',
        freq: '2.4 GHz & 5 GHz',
        speed: 'Hingga 9.6 Gbps',
        rangeText: '± 50 Meter Indoor',
        pros: ['Kecepatan data sangat tinggi', 'Mendukung banyak perangkat sekaligus'],
        cons: ['Konsumsi daya cukup besar', 'Rentan interferensi sinyal radio lain'],
        sliderMax: 100,
        unit: 'Meter',
        calcSignal: (dist) => {
            if (dist <= 15) return 100;
            if (dist > 85) return 0;
            return Math.max(0, Math.round(100 - ((dist - 15) * 1.4)));
        }
    },
    bluetooth: {
        title: 'Bluetooth (Jarak Pendek WPAN)',
        imageUrl: 'Gambar/Bluetooth (Jarak Pendek WPAN).jpeg',
        icon: 'fa-brands fa-bluetooth-b',
        theme: 'indigo',
        desc: 'Dirancang untuk komunikasi langsung antar perangkat jarak dekat dengan konsumsi baterai yang sangat hemat (Bluetooth Low Energy).',
        freq: '2.4 GHz UHF',
        speed: '2 - 3 Mbps',
        rangeText: 'Maksimal 10 Meter',
        pros: ['Sangat hemat baterai', 'Pairing mudah tanpa internet'],
        cons: ['Jangkauan pendek', 'Kurang cocok untuk file berukuran besar'],
        sliderMax: 30,
        unit: 'Meter',
        calcSignal: (dist) => {
            if (dist <= 3) return 100;
            if (dist > 15) return 0;
            return Math.max(0, Math.round(100 - ((dist - 3) * 8.3)));
        }
    },
    infrared: {
        title: 'Inframerah (Sinar Cahaya Lurus)',
        imageUrl: 'Gambar/Inframerah (Sinar Cahaya Lurus).jpeg',
        icon: 'fa-solid fa-tower-broadcast',
        theme: 'red',
        desc: 'Memanfaatkan spektrum cahaya tak kasat mata. Sinyal wajib lurus tanpa penghalang (Line of Sight) dan tidak bisa menembus dinding.',
        freq: '300 GHz - 400 THz',
        speed: '< 4 Mbps (Kontrol)',
        rangeText: '1 - 5 Meter Lurus',
        pros: ['Bebas gangguan gelombang radio', 'Sangat aman dalam satu ruangan'],
        cons: ['Wajib lurus tanpa penghalang', 'Jarak sangat terbatas'],
        sliderMax: 15,
        unit: 'Meter',
        calcSignal: (dist) => {
            if (dist <= 4) return 100;
            if (dist > 10) return 0;
            return Math.max(0, Math.round(100 - ((dist - 4) * 16.5)));
        }
    },
    satellite: {
        title: 'Satelit (Gelombang Mikro Angkasa)',
        imageUrl: 'Gambar/Satelit (Gelombang Mikro Angkasa).jpeg',
        icon: 'fa-solid fa-satellite',
        theme: 'orange',
        desc: 'Memancarkan gelombang mikro dari stasiun parabola bumi ke satelit di luar angkasa untuk menjangkau daerah terpencil, laut, dan antarbenua.',
        freq: 'Gelombang Mikro (Ku/Ka Band)',
        speed: '50 - 200+ Mbps',
        rangeText: 'Seluruh Permukaan Bumi',
        pros: ['Jangkauan global hingga pelosok', 'Tidak butuh menara kabel darat'],
        cons: ['Dipengaruhi cuaca/hujan lebat', 'Biaya perangkat parabola tinggi'],
        sliderMax: 36000,
        unit: 'KM (Orbit)',
        calcSignal: (dist) => {
            if (dist < 500) return 20;
            if (dist <= 2000) return 95;
            return 80;
        }
    }
};

function changeMateri(techKey) {
    const data = materiData[techKey];
    if (!data) return;

    const theme = materiThemes[data.theme] || materiThemes.blue;

    document.querySelectorAll('.materi-tab').forEach((btn) => {
        btn.className = 'materi-tab px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition text-slate-600 hover:text-slate-900 bg-slate-200/50';
    });

    const activeTab = document.getElementById(`tab-${techKey}`);
    if (activeTab) {
        activeTab.className = `materi-tab px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition bg-white ${theme.tabActive} shadow-md transform scale-105`;
    }

    const contentBox = document.getElementById('materi-content-box');
    contentBox.innerHTML = `
        <div class="grid lg:grid-cols-12 animate-fade-in">
            <!-- Left Image & Distance Simulator -->
            <div class="lg:col-span-5 bg-slate-50 flex flex-col justify-between p-6 border-b lg:border-b-0 lg:border-r border-slate-200">
                <div class="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 relative group aspect-video">
                    <img src="${data.imageUrl}" alt="${data.title}" class="w-full h-full object-cover group-hover:scale-105 transition-all duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent flex items-end p-4">
                        <span class="text-xs font-bold text-white ${theme.pillBg} backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Transmisi Aktif
                        </span>
                    </div>
                </div>

                <div class="bg-white p-5 rounded-2xl border border-slate-200 mt-6 shadow-sm">
                    <div class="flex justify-between items-center mb-3">
                        <span class="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                            <i class="fa-solid fa-gauge-high ${theme.gaugeIcon} animate-spin" style="animation-duration: 6s;"></i> Simulasi Uji Jarak
                        </span>
                        <span class="text-xs font-extrabold px-2.5 py-1 rounded-md ${theme.distBadge}">
                            <span id="dist-display">0</span> ${data.unit}
                        </span>
                    </div>

                    <input type="range" min="0" max="${data.sliderMax}" value="0" oninput="updateSignal('${techKey}', this.value)">

                    <div class="flex justify-between items-center mt-4">
                        <span class="text-xs font-bold text-slate-500">Kekuatan Sinyal:</span>
                        <span id="signal-display" class="text-lg font-black text-emerald-600">100%</span>
                    </div>
                    <div class="w-full h-3 bg-slate-100 rounded-full mt-1.5 overflow-hidden p-0.5 border border-slate-200">
                        <div id="signal-bar" class="h-full bg-emerald-500 w-full rounded-full transition-all duration-300 shadow-sm"></div>
                    </div>
                </div>
            </div>

            <!-- Right Technology Details -->
            <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                    <div class="flex items-center gap-3 mb-3">
                        <div class="w-12 h-12 rounded-2xl ${theme.iconBg} text-white flex items-center justify-center text-xl shadow-lg shrink-0">
                            <i class="${data.icon}"></i>
                        </div>
                        <h3 class="text-2xl sm:text-3xl font-black text-slate-900">${data.title}</h3>
                    </div>

                    <p class="text-slate-600 font-medium text-base leading-relaxed mb-6">
                        ${data.desc}
                    </p>

                    <div class="grid sm:grid-cols-3 gap-3 mb-6">
                        <div class="bg-slate-50 ${theme.specHover} transition p-3.5 rounded-2xl border border-slate-200">
                            <span class="text-xs font-bold text-slate-400 block mb-0.5"><i class="fa-solid fa-wave-square"></i> Frekuensi</span>
                            <span class="text-xs sm:text-sm font-extrabold text-slate-800">${data.freq}</span>
                        </div>
                        <div class="bg-slate-50 ${theme.specHover} transition p-3.5 rounded-2xl border border-slate-200">
                            <span class="text-xs font-bold text-slate-400 block mb-0.5"><i class="fa-solid fa-gauge"></i> Kecepatan</span>
                            <span class="text-xs sm:text-sm font-extrabold text-slate-800">${data.speed}</span>
                        </div>
                        <div class="bg-slate-50 ${theme.specHover} transition p-3.5 rounded-2xl border border-slate-200">
                            <span class="text-xs font-bold text-slate-400 block mb-0.5"><i class="fa-solid fa-arrows-split-up-and-left"></i> Jangkauan</span>
                            <span class="text-xs sm:text-sm font-extrabold text-slate-800">${data.rangeText}</span>
                        </div>
                    </div>
                </div>

                <div class="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div class="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 hover:shadow-md transition">
                        <h4 class="font-extrabold text-emerald-900 text-sm mb-2 flex items-center gap-2">
                            <i class="fa-solid fa-circle-check text-emerald-600"></i> Keunggulan Utama
                        </h4>
                        <ul class="text-xs sm:text-sm text-emerald-800 font-medium space-y-1.5">
                            ${data.pros.map((p) => `<li class="flex items-start gap-1.5"><i class="fa-solid fa-check text-emerald-600 mt-0.5"></i> <span>${p}</span></li>`).join('')}
                        </ul>
                    </div>
                    <div class="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 hover:shadow-md transition">
                        <h4 class="font-extrabold text-rose-900 text-sm mb-2 flex items-center gap-2">
                            <i class="fa-solid fa-circle-xmark text-rose-600"></i> Keterbatasan
                        </h4>
                        <ul class="text-xs sm:text-sm text-rose-800 font-medium space-y-1.5">
                            ${data.cons.map((c) => `<li class="flex items-start gap-1.5"><i class="fa-solid fa-xmark text-rose-600 mt-0.5"></i> <span>${c}</span></li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    updateSignal(techKey, 0);
}

function updateSignal(techKey, dist) {
    const data = materiData[techKey];
    if (!data) return;

    const sig = data.calcSignal(Number(dist));
    document.getElementById('dist-display').innerText = dist;

    const sigDisplay = document.getElementById('signal-display');
    const sigBar = document.getElementById('signal-bar');

    sigDisplay.innerText = `${sig}%`;
    sigBar.style.width = `${sig}%`;

    if (sig >= 70) {
        sigDisplay.className = 'text-lg font-black text-emerald-600';
        sigBar.className = 'h-full bg-emerald-500 rounded-full transition-all duration-200';
    } else if (sig >= 35) {
        sigDisplay.className = 'text-lg font-black text-amber-500';
        sigBar.className = 'h-full bg-amber-500 rounded-full transition-all duration-200';
    } else {
        sigDisplay.className = 'text-lg font-black text-rose-600';
        sigBar.className = 'h-full bg-rose-500 rounded-full transition-all duration-200';
    }
}

// ==========================================
// 4. LAB SIMULASI PRAKTEK
// ==========================================

const missions = [
    {
        id: 1,
        title: 'Internet Cepat di Rumah',
        desc: 'Hubungkan Smartphone ke Router rumah agar bisa streaming video lancar tanpa kuota seluler.',
        correctTech: 'wifi',
        devices: ['dev-router', 'dev-hp'],
        indicator: 'conn-wifi',
        successColor: 'text-blue-400',
        completed: false,
        explanation: 'Benar! Wi-Fi sangat ideal untuk jaringan lokal (WLAN) berkecepatan tinggi di dalam rumah.'
    },
    {
        id: 2,
        title: 'Audio Tanpa Kabel',
        desc: 'Hubungkan Smartphone dengan Earphone TWS untuk mendengarkan musik sambil berolahraga.',
        correctTech: 'bluetooth',
        devices: ['dev-hp', 'dev-tws'],
        indicator: 'conn-bt',
        successColor: 'text-indigo-400',
        completed: false,
        explanation: 'Benar! Bluetooth adalah jaringan pribadi (WPAN) yang hemat daya untuk aksesori jarak dekat.'
    },
    {
        id: 3,
        title: 'Ganti Saluran Smart TV',
        desc: 'Gunakan Remote dari sofa untuk menyalakan TV tepat di depanmu.',
        correctTech: 'infrared',
        devices: ['dev-remote', 'dev-tv'],
        indicator: 'conn-ir',
        successColor: 'text-red-400',
        completed: false,
        explanation: 'Benar! Remote TV memancarkan cahaya Inframerah lurus ke sensor penerima TV.'
    },
    {
        id: 4,
        title: 'Koneksi Desa Pegunungan',
        desc: 'Hubungkan Stasiun Bumi di desa terpencil ke jaringan global melalui luar angkasa.',
        correctTech: 'satellite',
        devices: ['dev-parabola', 'dev-satelit'],
        indicator: 'conn-sat',
        successColor: 'text-orange-400',
        completed: false,
        explanation: 'Benar! Satelit (WWAN) menjangkau wilayah terpencil yang tidak terlewati kabel fiber optik.'
    }
];

const allSuccessColors = ['text-blue-400', 'text-indigo-400', 'text-red-400', 'text-orange-400'];
let activeMissionId = null;

function renderTasks() {
    const listEl = document.getElementById('task-list');
    listEl.innerHTML = '';

    let doneCount = 0;

    missions.forEach((m, idx) => {
        if (m.completed) doneCount++;

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `w-full text-left p-4 rounded-2xl border transition flex items-center justify-between gap-3 ${
            m.completed
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                : 'bg-slate-50 hover:bg-blue-50/60 border-slate-200 hover:border-blue-300 text-slate-800'
        }`;
        card.onclick = () => !m.completed && openModal(m.id);

        card.innerHTML = `
            <div class="flex items-center gap-3.5">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                    m.completed ? 'bg-emerald-600 text-white' : 'bg-blue-100 text-blue-700'
                }">
                    ${m.completed ? '<i class="fa-solid fa-check"></i>' : idx + 1}
                </div>
                <div>
                    <h4 class="font-extrabold text-base">${m.title}</h4>
                    <p class="text-xs text-slate-500 font-medium">${m.desc}</p>
                </div>
            </div>
            <span class="text-xs font-extrabold px-3 py-1.5 rounded-lg shrink-0 ${
                m.completed ? 'bg-emerald-200 text-emerald-800' : 'bg-white border border-slate-200 text-slate-700'
            }">
                ${m.completed ? 'Terhubung' : 'Pilih'}
            </span>
        `;
        listEl.appendChild(card);

        if (m.completed) {
            m.devices.forEach((devId) => {
                const dev = document.getElementById(devId);
                dev.classList.remove('opacity-40');
                dev.classList.add('opacity-100', 'scale-105');

                const icon = dev.querySelector('i');
                icon.classList.remove('text-slate-400', ...allSuccessColors);
                icon.classList.add(m.successColor);
            });
            document.getElementById(m.indicator).classList.remove('hidden');
        }
    });

    document.getElementById('mission-progress-badge').innerText = `${doneCount} / ${missions.length} Misi Selesai`;
}

function openModal(id) {
    activeMissionId = id;
    const m = missions.find((item) => item.id === id);
    if (!m) return;

    document.getElementById('modal-title').innerText = m.title;
    document.getElementById('modal-desc').innerText = m.desc;
    document.getElementById('sim-feedback').classList.add('hidden');
    document.getElementById('tech-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('tech-modal').classList.add('hidden');
    activeMissionId = null;
}

function checkSimulation(tech) {
    const m = missions.find((item) => item.id === activeMissionId);
    if (!m) return;

    const fb = document.getElementById('sim-feedback');
    fb.classList.remove('hidden');

    if (tech === m.correctTech) {
        fb.className = 'mt-5 p-4 rounded-2xl text-sm font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-3';
        fb.innerHTML = `<i class="fa-solid fa-circle-check text-xl text-emerald-600"></i> <span>${m.explanation}</span>`;
        m.completed = true;
        renderTasks();
        setTimeout(() => closeModal(), 1500);
    } else {
        fb.className = 'mt-5 p-4 rounded-2xl text-sm font-bold bg-rose-100 text-rose-900 border border-rose-300 flex items-center gap-3';
        fb.innerHTML = '<i class="fa-solid fa-circle-exclamation text-xl text-rose-600"></i> <span>Kurang tepat! Perhatikan jarak dan fungsi perangkatnya.</span>';
    }
}

function resetSimulation() {
    missions.forEach((m) => {
        m.completed = false;
        m.devices.forEach((devId) => {
            const dev = document.getElementById(devId);
            dev.classList.add('opacity-40');
            dev.classList.remove('opacity-100', 'scale-105');

            const icon = dev.querySelector('i');
            icon.classList.remove(...allSuccessColors);
            icon.classList.add('text-slate-400');
        });
        document.getElementById(m.indicator).classList.add('hidden');
    });
    renderTasks();
}

// ==========================================
// 5. INITIALIZATION & MODAL EVENTS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    changeMateri('wifi');
    renderTasks();

    const techModal = document.getElementById('tech-modal');
    const skalaModal = document.getElementById('skala-modal');

    techModal.addEventListener('click', (e) => {
        if (e.target === techModal) closeModal();
    });

    skalaModal.addEventListener('click', (e) => {
        if (e.target === skalaModal) closeSkalaModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeSkalaModal();
        }
    });
});
