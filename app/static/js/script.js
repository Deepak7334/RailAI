        // ═══════════════════════════════════════════════════════════════
        //  DATA
        // ═══════════════════════════════════════════════════════════════

        const STATES = [
            { name: 'Tamil Nadu', flag: '🌴', code: 'TN' },
            { name: 'Maharashtra', flag: '🏙️', code: 'MH' },
            { name: 'Delhi', flag: '🏛️', code: 'DL' },
            { name: 'Karnataka', flag: '🌿', code: 'KA' },
            { name: 'West Bengal', flag: '🌉', code: 'WB' },
            { name: 'Telangana', flag: '🏰', code: 'TS' },
            { name: 'Rajasthan', flag: '🏯', code: 'RJ' },
            { name: 'Gujarat', flag: '🦁', code: 'GJ' },
            { name: 'Uttar Pradesh', flag: '🕌', code: 'UP' },
            { name: 'Punjab', flag: '🌾', code: 'PB' },
            { name: 'Madhya Pradesh', flag: '🌳', code: 'MP' },
            { name: 'Kerala', flag: '🌴', code: 'KL' },
            { name: 'Bihar', flag: '🪔', code: 'BR' },
            { name: 'Odisha', flag: '🛕', code: 'OD' },
            { name: 'Assam', flag: '🍵', code: 'AS' },
        ];

        const ALL_STATIONS = {
            TN: [
                { code: 'MAS', name: 'Chennai Central', zone: 'SR', city: 'Chennai' },
                { code: 'MS', name: 'Chennai Egmore', zone: 'SR', city: 'Chennai' },
                { code: 'CBE', name: 'Coimbatore Jn', zone: 'SR', city: 'Coimbatore' },
                { code: 'MDU', name: 'Madurai Jn', zone: 'SR', city: 'Madurai' },
                { code: 'TPJ', name: 'Tiruchirappalli Jn', zone: 'SR', city: 'Trichy' },
                { code: 'SA', name: 'Salem Jn', zone: 'SR', city: 'Salem' },
                { code: 'ED', name: 'Erode Jn', zone: 'SR', city: 'Erode' },
                { code: 'TEN', name: 'Tirunelveli Jn', zone: 'SR', city: 'Tirunelveli' },
                { code: 'VM', name: 'Villupuram Jn', zone: 'SR', city: 'Villupuram' },
                { code: 'KPD', name: 'Katpadi Jn', zone: 'SR', city: 'Vellore' },
                { code: 'NGT', name: 'Nagercoil Jn', zone: 'SR', city: 'Nagercoil' },
                { code: 'PGT', name: 'Palakkad Jn', zone: 'SR', city: 'Palakkad' },
            ],
            MH: [
                { code: 'CSTM', name: 'Mumbai CST', zone: 'CR', city: 'Mumbai' },
                { code: 'BCT', name: 'Mumbai Central', zone: 'WR', city: 'Mumbai' },
                { code: 'DR', name: 'Dadar', zone: 'CR', city: 'Mumbai' },
                { code: 'PUNE', name: 'Pune Jn', zone: 'CR', city: 'Pune' },
                { code: 'NGP', name: 'Nagpur Jn', zone: 'CR', city: 'Nagpur' },
                { code: 'AWB', name: 'Aurangabad', zone: 'SCR', city: 'Aurangabad' },
                { code: 'NED', name: 'Hazur Sahib Nanded', zone: 'SCR', city: 'Nanded' },
                { code: 'KOP', name: 'Kolhapur', zone: 'CR', city: 'Kolhapur' },
            ],
            DL: [
                { code: 'NDLS', name: 'New Delhi', zone: 'NR', city: 'Delhi' },
                { code: 'DLI', name: 'Delhi Jn', zone: 'NR', city: 'Delhi' },
                { code: 'NZM', name: 'Hazrat Nizamuddin', zone: 'NR', city: 'Delhi' },
                { code: 'DEE', name: 'Delhi Sarai Rohilla', zone: 'NR', city: 'Delhi' },
                { code: 'ANVT', name: 'Anand Vihar Trm', zone: 'NR', city: 'Delhi' },
            ],
            KA: [
                { code: 'SBC', name: 'Bengaluru City Jn', zone: 'SWR', city: 'Bengaluru' },
                { code: 'YPR', name: 'Yesvantpur Jn', zone: 'SWR', city: 'Bengaluru' },
                { code: 'UBL', name: 'Hubli Jn', zone: 'SWR', city: 'Hubli' },
                { code: 'MYS', name: 'Mysuru Jn', zone: 'SWR', city: 'Mysuru' },
                { code: 'GDG', name: 'Gadag Jn', zone: 'SWR', city: 'Gadag' },
            ],
            WB: [
                { code: 'HWH', name: 'Howrah Jn', zone: 'ER', city: 'Kolkata' },
                { code: 'KOAA', name: 'Kolkata', zone: 'ER', city: 'Kolkata' },
                { code: 'SDAH', name: 'Sealdah', zone: 'ER', city: 'Kolkata' },
                { code: 'BWN', name: 'Barddhaman', zone: 'ER', city: 'Barddhaman' },
                { code: 'NJP', name: 'New Jalpaiguri', zone: 'NFR', city: 'Siliguri' },
            ],
            TS: [
                { code: 'HYB', name: 'Hyderabad Deccan', zone: 'SCR', city: 'Hyderabad' },
                { code: 'SC', name: 'Secunderabad Jn', zone: 'SCR', city: 'Hyderabad' },
                { code: 'KZJ', name: 'Kazipet Jn', zone: 'SCR', city: 'Warangal' },
                { code: 'WL', name: 'Warangal', zone: 'SCR', city: 'Warangal' },
            ],
            RJ: [
                { code: 'JP', name: 'Jaipur Jn', zone: 'NWR', city: 'Jaipur' },
                { code: 'JU', name: 'Jodhpur Jn', zone: 'NWR', city: 'Jodhpur' },
                { code: 'BKN', name: 'Bikaner Jn', zone: 'NWR', city: 'Bikaner' },
                { code: 'AII', name: 'Ajmer Jn', zone: 'NWR', city: 'Ajmer' },
                { code: 'UDZ', name: 'Udaipur City', zone: 'NWR', city: 'Udaipur' },
            ],
            GJ: [
                { code: 'ADI', name: 'Ahmedabad Jn', zone: 'WR', city: 'Ahmedabad' },
                { code: 'ST', name: 'Surat', zone: 'WR', city: 'Surat' },
                { code: 'BRC', name: 'Vadodara Jn', zone: 'WR', city: 'Vadodara' },
                { code: 'RJT', name: 'Rajkot Jn', zone: 'WR', city: 'Rajkot' },
            ],
            UP: [
                { code: 'LKO', name: 'Lucknow Charbagh', zone: 'NR', city: 'Lucknow' },
                { code: 'CNB', name: 'Kanpur Central', zone: 'NCR', city: 'Kanpur' },
                { code: 'ALD', name: 'Prayagraj Jn', zone: 'NCR', city: 'Prayagraj' },
                { code: 'BSB', name: 'Varanasi Jn', zone: 'NER', city: 'Varanasi' },
                { code: 'AGC', name: 'Agra Cantt', zone: 'NCR', city: 'Agra' },
                { code: 'MGS', name: 'Mughal Sarai Jn', zone: 'ECR', city: 'Chandauli' },
            ],
            PB: [
                { code: 'ASR', name: 'Amritsar Jn', zone: 'NR', city: 'Amritsar' },
                { code: 'LDH', name: 'Ludhiana Jn', zone: 'NR', city: 'Ludhiana' },
                { code: 'JUC', name: 'Jalandhar City', zone: 'NR', city: 'Jalandhar' },
                { code: 'PTA', name: 'Patiala', zone: 'NR', city: 'Patiala' },
            ],
            MP: [
                { code: 'BPL', name: 'Bhopal Jn', zone: 'WCR', city: 'Bhopal' },
                { code: 'IDH', name: 'Indore Jn', zone: 'WR', city: 'Indore' },
                { code: 'JBP', name: 'Jabalpur', zone: 'WCR', city: 'Jabalpur' },
                { code: 'GWL', name: 'Gwalior Jn', zone: 'NCR', city: 'Gwalior' },
            ],
            KL: [
                { code: 'TVC', name: 'Thiruvananthapuram', zone: 'SR', city: 'Trivandrum' },
                { code: 'ERS', name: 'Ernakulam Jn', zone: 'SR', city: 'Kochi' },
                { code: 'CLT', name: 'Kozhikode', zone: 'SR', city: 'Kozhikode' },
                { code: 'SRR', name: 'Shoranur Jn', zone: 'SR', city: 'Shoranur' },
                { code: 'CAPE', name: 'Kanyakumari', zone: 'SR', city: 'Kanyakumari' },
            ],
            BR: [
                { code: 'PNBE', name: 'Patna Jn', zone: 'ECR', city: 'Patna' },
                { code: 'GAYA', name: 'Gaya Jn', zone: 'ECR', city: 'Gaya' },
                { code: 'MFP', name: 'Muzaffarpur Jn', zone: 'ECR', city: 'Muzaffarpur' },
            ],
            OD: [
                { code: 'BBS', name: 'Bhubaneswar', zone: 'ECoR', city: 'Bhubaneswar' },
                { code: 'PURI', name: 'Puri', zone: 'ECoR', city: 'Puri' },
                { code: 'CTC', name: 'Cuttack', zone: 'ECoR', city: 'Cuttack' },
            ],
            AS: [
                { code: 'GHY', name: 'Guwahati', zone: 'NFR', city: 'Guwahati' },
                { code: 'DBRG', name: 'Dibrugarh', zone: 'NFR', city: 'Dibrugarh' },
            ],
        };

        // flatten all stations for "to" search
        const ALL_STNS_FLAT = Object.values(ALL_STATIONS).flat();

        // Train data generator
        function genTrains(from, to) {
            const pairs = [
                { no: '12621', name: 'Tamil Nadu Exp', type: 'exp', dep: '22:00', arr: '07:30', dur: '33h 30m', days: [1, 1, 1, 1, 1, 1, 1] },
                { no: '12433', name: 'Chennai Raj Exp', type: 'raj', dep: '06:00', arr: '16:30', dur: '10h 30m', days: [1, 0, 1, 0, 1, 0, 1] },
                { no: '12639', name: 'Brindavan Exp', type: 'sf', dep: '07:45', arr: '14:00', dur: '6h 15m', days: [1, 1, 1, 1, 1, 1, 1] },
                { no: '16057', name: 'Udyan Exp', type: 'exp', dep: '21:30', arr: '11:45', dur: '14h 15m', days: [1, 1, 0, 1, 1, 0, 1] },
                { no: '11013', name: 'Coimbatore Mail', type: 'mail', dep: '23:00', arr: '12:30', dur: '13h 30m', days: [1, 1, 1, 1, 1, 1, 1] },
                { no: '12163', name: 'Dadar Chennai Exp', type: 'sf', dep: '11:05', arr: '22:40', dur: '11h 35m', days: [0, 1, 0, 1, 0, 1, 0] },
                { no: '22625', name: 'Double Decker Exp', type: 'sf', dep: '06:20', arr: '11:50', dur: '5h 30m', days: [1, 1, 1, 1, 1, 1, 1] },
                { no: '17229', name: 'Sabari Exp', type: 'exp', dep: '14:00', arr: '05:30', dur: '15h 30m', days: [1, 0, 0, 1, 0, 0, 1] },
            ];
            return pairs.map(t => ({
                ...t,
                from: from.code,
                to: to.code,
                classes: genClasses(t.type)
            }));
        }

        function genClasses(type) {
            const base = {
                'raj': [
                    { code: '1A', name: 'AC 1 Tier', fare: 4200, avail: rand(2, 8), wl: false },
                    { code: '2A', name: 'AC 2 Tier', fare: 2450, avail: rand(5, 18), wl: false },
                    { code: '3A', name: 'AC 3 Tier', fare: 1650, avail: rand(10, 40), wl: false },
                ],
                'sf': [
                    { code: '1A', name: 'AC 1 Tier', fare: 3800, avail: rand(0, 5), wl: Math.random() > .6 },
                    { code: '2A', name: 'AC 2 Tier', fare: 2100, avail: rand(4, 20), wl: false },
                    { code: '3A', name: 'AC 3 Tier', fare: 1450, avail: rand(8, 45), wl: false },
                    { code: 'SL', name: 'Sleeper', fare: 420, avail: rand(15, 80), wl: false },
                    { code: 'GN', name: 'General', fare: 180, avail: 999, wl: false },
                ],
                'exp': [
                    { code: '2A', name: 'AC 2 Tier', fare: 1950, avail: rand(0, 12), wl: Math.random() > .5 },
                    { code: '3A', name: 'AC 3 Tier', fare: 1280, avail: rand(5, 50), wl: false },
                    { code: 'SL', name: 'Sleeper', fare: 380, avail: rand(10, 90), wl: false },
                    { code: 'GN', name: 'General', fare: 155, avail: 999, wl: false },
                ],
                'mail': [
                    { code: '2A', name: 'AC 2 Tier', fare: 1800, avail: rand(2, 15), wl: false },
                    { code: '3A', name: 'AC 3 Tier', fare: 1150, avail: rand(10, 55), wl: false },
                    { code: 'SL', name: 'Sleeper', fare: 340, avail: rand(20, 100), wl: false },
                    { code: 'GN', name: 'General', fare: 140, avail: 999, wl: false },
                ],
            };
            return base[type] || base['exp'];
        }

        function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

        // ═══════════════════════════════════════════════════════════════
        //  STATE VARIABLES
        // ═══════════════════════════════════════════════════════════════
        let selState = null;
        let fromStn = null, toStn = null;
        let selTrain = null, selClass = null;
        let selDate = null;
        let paxCount = 1;
        let trains = [];
        let activeFilter = 'all';

        // ── LIVE STATUS DATA ──
        const LIVE_TRAINS = [
            { no: '12621', name: 'TN Express', status: 'Running on time', station: 'Nagpur', delay: '0 min' },
            { no: '12433', name: 'Rajdhani Exp', status: 'Delayed', station: 'Bhopal', delay: '15 min' },
            { no: '12639', name: 'Brindavan Exp', status: 'Running on time', station: 'Katpadi', delay: '0 min' },
            { no: '22625', name: 'Shatabdi Exp', status: 'Running on time', station: 'Jolarpettai', delay: '5 min' },
        ];

        function renderLiveStatus() {
            const g = document.getElementById('liveStatusGrid');
            g.innerHTML = LIVE_TRAINS.map(t => `
                <div class="live-train-card">
                    <div class="live-icon">🚂</div>
                    <div style="flex:1;">
                        <div style="font-weight:700; color:var(--blue);">${t.no} - ${t.name}</div>
                        <div style="font-size:0.8rem; color:var(--text2);">Next: ${t.station}</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:0.75rem; color:${t.status === 'Delayed' ? 'var(--orange)' : 'var(--green)'};">
                            <span class="status-dot" style="background:${t.status === 'Delayed' ? 'var(--orange)' : 'var(--green)'}; box-shadow:0 0 10px ${t.status === 'Delayed' ? 'var(--orange)' : 'var(--green)'};"></span>
                            ${t.status}
                        </div>
                        <div style="font-size:0.7rem; color:var(--text3);">${t.delay}</div>
                    </div>
                </div>
            `).join('');
        }

        function updateDateTime() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
            const el = document.getElementById('currentDateTime');
            if (el) el.innerHTML = `${timeStr}<br><span style="font-size:1rem; color:var(--text3);">${dateStr}</span>`;
        }
        setInterval(updateDateTime, 1000);

        // ═══════════════════════════════════════════════════════════════
        //  SCREEN 1 — STATES
        // ═══════════════════════════════════════════════════════════════
        function renderStates(list) {
            const g = document.getElementById('stateGrid');
            if (!list.length) { g.innerHTML = '<div class="empty"><div class="empty-icon">🔍</div><div class="empty-text">No state found</div></div>'; return; }
            g.innerHTML = list.map(s => {
                const cnt = (ALL_STATIONS[s.code] || []).length;
                return `<div class="state-card ${selState && selState.code === s.code ? 'selected' : ''}" onclick="selectState('${s.code}')">
      <div class="state-flag">${s.flag}</div>
      <div class="state-info">
        <div class="state-name">${s.name}</div>
        <div class="state-count">${cnt} stations</div>
      </div>
    </div>`;
            }).join('');
        }

        function filterStates(q) {
            const f = STATES.filter(s => s.name.toLowerCase().includes(q.toLowerCase()));
            renderStates(f);
        }

        function selectState(code) {
            selState = STATES.find(s => s.code === code);
            renderStates(STATES);
            document.getElementById('btnState').disabled = false;
            showToast(`✓ ${selState.name} selected — ${(ALL_STATIONS[code] || []).length} stations`, 'success');
        }

        // ═══════════════════════════════════════════════════════════════
        //  SCREEN 2 — STATIONS
        // ═══════════════════════════════════════════════════════════════
        function buildStationList(type, stns) {
            const id = type === 'from' ? 'fromList' : 'toList';
            const list = document.getElementById(id);
            if (!stns.length) { list.innerHTML = '<div class="empty" style="padding:24px;"><div class="empty-icon">🔍</div><div class="empty-text">No stations found</div></div>'; return; }
            list.innerHTML = stns.slice(0, 20).map(s => {
                const isSel = type === 'from' ? (fromStn && fromStn.code === s.code) : (toStn && toStn.code === s.code);
                return `<div class="stn-item ${isSel ? 'selected' : ''}" onclick="selectStation('${type}','${s.code}')">
      <div class="stn-left">
        <div class="stn-code">${s.code}</div>
        <div>
          <div class="stn-name">${s.name}</div>
          <div class="stn-zone">${s.zone} · ${s.city}</div>
        </div>
      </div>
      <span class="stn-check">✓</span>
    </div>`;
            }).join('');
        }

        function filterStations(type, q) {
            const pool = type === 'from' ? (ALL_STATIONS[selState.code] || []) : ALL_STNS_FLAT;
            const f = q ? pool.filter(s =>
                s.name.toLowerCase().includes(q.toLowerCase()) ||
                s.code.toLowerCase().includes(q.toLowerCase()) ||
                s.city.toLowerCase().includes(q.toLowerCase())
            ) : pool;
            buildStationList(type, f);
        }

        function selectStation(type, code) {
            const pool = type === 'from' ? (ALL_STATIONS[selState.code] || []) : ALL_STNS_FLAT;
            const stn = pool.find(s => s.code === code) || ALL_STNS_FLAT.find(s => s.code === code);
            if (type === 'from') fromStn = stn;
            else toStn = stn;
            filterStations(type, type === 'from' ? document.getElementById('fromSearch').value : document.getElementById('toSearch').value);
            const ready = fromStn && toStn && fromStn.code !== toStn.code;
            document.getElementById('btnStation').disabled = !ready;
            if (ready) showToast(`✓ ${fromStn.code} → ${toStn.code}`, 'success');
        }

        // ═══════════════════════════════════════════════════════════════
        //  SCREEN 3 — TRAINS
        // ═══════════════════════════════════════════════════════════════
        function buildRouteRow() {
            document.getElementById('routeRow').innerHTML = `
    <div class="route-stn">
      <div class="route-label">From</div>
      <div class="route-code">${fromStn.code}</div>
      <div class="route-stn-name">${fromStn.name}</div>
    </div>
    <div class="route-arrow">→</div>
    <div class="route-stn">
      <div class="route-label">To</div>
      <div class="route-code">${toStn.code}</div>
      <div class="route-stn-name">${toStn.name}</div>
    </div>`;
        }

        function buildDateRow() {
            const row = document.getElementById('dateRow');
            const today = new Date();
            let html = '';
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            for (let i = 0; i < 6; i++) {
                const d = new Date(today); d.setDate(today.getDate() + i);
                const iso = d.toISOString().split('T')[0];
                const isToday = i === 0;
                if (i === 0 && !selDate) selDate = iso;
                html += `<div class="date-chip ${selDate === iso ? 'selected' : ''}" onclick="pickDate('${iso}',this)">
      <span class="date-chip-day">${isToday ? 'Today' : days[d.getDay()]}</span>
      <span class="date-chip-num">${d.getDate()}</span>
      <span class="date-chip-mon">${months[d.getMonth()]}</span>
    </div>`;
            }
            html += `<div class="date-custom">
    <input type="date" class="date-input" id="customDate" min="${today.toISOString().split('T')[0]}" 
      value="" onchange="pickDateCustom(this.value)" placeholder="Custom date"/>
  </div>`;
            row.innerHTML = html;
        }

        function pickDate(iso, el) {
            selDate = iso;
            document.querySelectorAll('.date-chip').forEach(c => c.classList.remove('selected'));
            el.classList.add('selected');
            document.getElementById('customDate').value = '';
            renderTrains();
        }
        function pickDateCustom(iso) {
            if (!iso) return;
            selDate = iso;
            document.querySelectorAll('.date-chip').forEach(c => c.classList.remove('selected'));
            renderTrains();
        }

        function renderTrains() {
            const list = document.getElementById('trainsList');
            let data = trains;
            if (activeFilter !== 'all') data = data.filter(t => t.type === activeFilter);
            if (!data.length) { list.innerHTML = '<div class="empty"><div class="empty-icon">🚫</div><div class="empty-text">No trains found for this filter</div></div>'; return; }
            list.innerHTML = data.map(t => {
                const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
                const dayDots = t.days.map((r, i) => `<div class="day-dot ${r ? 'run' : 'norun'}">${dayNames[i]}</div>`).join('');
                const typeBadge = { exp: 'badge-exp', mail: 'badge-mail', sf: 'badge-sf', raj: 'badge-raj' }[t.type] || 'badge-exp';
                const typeLabel = { exp: 'Express', mail: 'Mail', sf: 'Superfast', raj: 'Rajdhani' }[t.type];
                const clsPills = t.classes.map(c => {
                    const availCls = c.avail === 0 ? 'full' : c.wl ? 'waitlist' : 'avail';
                    const availText = c.avail === 0 ? '<span class="avail-no">FULL</span>' : c.wl ? `<span class="avail-wl">WL ${rand(1, 40)}</span>` : `<span class="avail-yes">AVAIL ${c.avail}</span>`;
                    const isSel = selTrain && selTrain.no === t.no && selClass && selClass.code === c.code;
                    return `<div class="cls-pill ${availCls} ${isSel ? 'selected' : ''}" onclick="selectClass('${t.no}','${c.code}',event)" title="${c.name}">
        <span class="cls-name">${c.code}</span>
        <span class="cls-fare">₹${c.fare}</span>
        <span class="cls-avail">${availText}</span>
      </div>`;
                }).join('');
                const isSel = selTrain && selTrain.no === t.no;
                return `<div class="train-card ${isSel ? 'selected' : ''}" id="tc-${t.no}">
      <div class="train-head">
        <div class="train-name-row">
          <span class="train-no">${t.no}</span>
          <span class="train-name">${t.name}</span>
          <span class="train-type-badge ${typeBadge}">${typeLabel}</span>
        </div>
      </div>
      <div class="train-timing">
        <div class="t-dep"><div class="t-time">${t.dep}</div><div class="t-stn">${fromStn.code}</div></div>
        <div class="t-arrow">
          <div class="t-dur">${t.dur}</div>
          <div class="t-line"></div>
          <div class="t-days">Runs: ${t.days.filter(Boolean).length} days/week</div>
        </div>
        <div class="t-arr"><div class="t-time">${t.arr}</div><div class="t-stn">${toStn.code}</div></div>
      </div>
      <div class="train-classes">${clsPills}</div>
      <div class="train-days-row">${dayDots}</div>
    </div>`;
            }).join('');
        }

        function filterTrains(f, el) {
            activeFilter = f;
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('on'));
            el.classList.add('on');
            renderTrains();
        }

        function selectClass(trainNo, clsCode, e) {
            e.stopPropagation();
            const train = trains.find(t => t.no === trainNo);
            const cls = train.classes.find(c => c.code === clsCode);
            if (cls.avail === 0 && !cls.wl) { showToast('❌ This class is FULL on this date', 'error'); return; }
            selTrain = train;
            selClass = cls;
            document.getElementById('btnTrain').disabled = false;
            renderTrains();
            showToast(`✓ ${train.name} · ${cls.code} (₹${cls.fare}) selected`, 'success');
        }

        // ═══════════════════════════════════════════════════════════════
        //  SCREEN 4 — PASSENGERS
        // ═══════════════════════════════════════════════════════════════
        function buildBookSummary() {
            const d = new Date(selDate);
            const fmt = d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
            document.getElementById('bookSummary').innerHTML = `
    <div class="summary-bar-info">
      <div class="sb-item"><span class="sb-label">Train</span><span class="sb-val">${selTrain.no} ${selTrain.name}</span></div>
      <div class="sb-item"><span class="sb-label">Route</span><span class="sb-val">${fromStn.code} → ${toStn.code}</span></div>
      <div class="sb-item"><span class="sb-label">Class</span><span class="sb-val">${selClass.code} · ${selClass.name}</span></div>
      <div class="sb-item"><span class="sb-label">Date</span><span class="sb-val">${fmt}</span></div>
    </div>
    <div class="sb-item"><span class="sb-label">Fare/pax</span><span class="sb-val">₹${selClass.fare}</span></div>`;
        }

        function buildPaxForms() {
            const berths = ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper', 'No Preference'];
            let html = '';
            for (let i = 1; i <= paxCount; i++) {
                html += `<div class="pax-card">
      <div class="pax-card-head">
        <div class="pax-card-title"><div class="pax-num">${i}</div> Passenger ${i}</div>
      </div>
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Full Name *</label>
          <input class="form-input" id="pax${i}_name" placeholder="As per government ID" required/>
        </div>
        <div class="form-group">
          <label class="form-label">Age *</label>
          <input class="form-input" id="pax${i}_age" type="number" min="1" max="120" placeholder="Age"/>
        </div>
        <div class="form-group">
          <label class="form-label">Gender *</label>
          <select class="form-select" id="pax${i}_gender">
            <option value="">Select</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="T">Transgender</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">ID Type</label>
          <select class="form-select" id="pax${i}_idtype">
            <option value="AADHAR">Aadhaar Card</option>
            <option value="PAN">PAN Card</option>
            <option value="PASSPORT">Passport</option>
            <option value="DL">Driving License</option>
            <option value="VOTER">Voter ID</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">ID Number</label>
          <input class="form-input" id="pax${i}_idno" placeholder="ID number"/>
        </div>
        <div class="form-group full">
          <label class="form-label">Berth Preference</label>
          <div class="berth-row">
            ${berths.map(b => `<div class="berth-chip" onclick="pickBerth(this,${i},'${b}')" data-pax="${i}">${b}</div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
            }
            document.getElementById('paxForm').innerHTML = html;
            // set defaults
            for (let i = 1; i <= paxCount; i++) {
                const el = document.querySelector(`.berth-chip[data-pax="${i}"]`);
                if (el) pickBerth(document.querySelector(`.berth-chip[data-pax="${i}"]:last-child`), i, 'No Preference');
            }
            buildFareSummary();
        }

        function pickBerth(el, pax, val) {
            document.querySelectorAll(`.berth-chip[data-pax="${pax}"]`).forEach(c => c.classList.remove('selected'));
            el.classList.add('selected');
            el.dataset.selected = val;
        }

        function changePaxCount(d) {
            paxCount = Math.max(1, Math.min(6, paxCount + d));
            document.getElementById('paxCountVal').textContent = paxCount;
            buildPaxForms();
        }

        function buildFareSummary() {
            const base = selClass.fare * paxCount;
            const res = Math.round(base * 0.03);
            const gst = Math.round(base * 0.05);
            const total = base + res + gst;
            document.getElementById('fareSummary').innerHTML = `
    <div class="fare-row"><span class="fare-label">Base Fare (${paxCount} × ₹${selClass.fare})</span><span class="fare-val">₹${base}</span></div>
    <div class="fare-row"><span class="fare-label">Reservation Charges</span><span class="fare-val">₹${res}</span></div>
    <div class="fare-row"><span class="fare-label">GST (5%)</span><span class="fare-val">₹${gst}</span></div>
    <div class="fare-row fare-total"><span class="fare-label">Total Amount</span><span class="fare-val">₹${total}</span></div>`;
        }

        // ═══════════════════════════════════════════════════════════════
        //  BOOK TICKET
        // ═══════════════════════════════════════════════════════════════
        function bookTicket() {
            // validate
            for (let i = 1; i <= paxCount; i++) {
                const name = document.getElementById(`pax${i}_name`).value.trim();
                const age = document.getElementById(`pax${i}_age`).value;
                const gen = document.getElementById(`pax${i}_gender`).value;
                if (!name) { showToast(`❌ Enter name for Passenger ${i}`, 'error'); return; }
                if (!age || age < 1) { showToast(`❌ Enter valid age for Passenger ${i}`, 'error'); return; }
                if (!gen) { showToast(`❌ Select gender for Passenger ${i}`, 'error'); return; }
            }
            const phone = document.getElementById('contactPhone').value.trim();
            if (!phone || phone.length !== 10) { showToast('❌ Enter valid 10-digit mobile number', 'error'); return; }

            // collect passenger data
            const passengers = [];
            const coaches = ['S1', 'S2', 'S3', 'S4', 'B1', 'B2', 'B3', 'A1', 'A2'];
            for (let i = 1; i <= paxCount; i++) {
                const berth = document.querySelector(`.berth-chip.selected[data-pax="${i}"]`);
                passengers.push({
                    name: document.getElementById(`pax${i}_name`).value.trim(),
                    age: document.getElementById(`pax${i}_age`).value,
                    gender: document.getElementById(`pax${i}_gender`).value,
                    idtype: document.getElementById(`pax${i}_idtype`).value,
                    idno: document.getElementById(`pax${i}_idno`).value,
                    berth: berth ? berth.dataset.selected : 'No Preference',
                    seat: coaches[Math.floor(Math.random() * 3)] + '/' + rand(1, 72),
                    status: 'CNF'
                });
            }

            renderTicket(passengers, phone);
            
            // Go to payment screen instead of final ticket
            generatePaymentQR();
            goToScreen('payment');
            showToast('✓ Details confirmed. Please pay.', 'success');
        }

        function generatePaymentQR() {
            const base = selClass.fare * paxCount;
            const total = base + Math.round(base * 0.03) + Math.round(base * 0.05);
            const qrWrap = document.getElementById('paymentQR');
            qrWrap.innerHTML = `
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=irctc@sbi&pn=IndianRail&am=${total}&cu=INR" alt="UPI QR" />
                <div style="font-size:1.5rem; font-weight:700; margin-top:15px;">₹${total}</div>
                <div class="payment-status">Waiting for payment...</div>
            `;
        }

        function processPayment() {
            const status = document.querySelector('.payment-status');
            status.innerHTML = '<span style="color:var(--green)">✓ Payment Verifying...</span>';
            showToast('Verifying payment...', 'primary');
            
            setTimeout(() => {
                status.innerHTML = '<span style="color:var(--green)">✅ Payment Successful!</span>';
                showToast('Payment Successful!', 'success');
                setTimeout(() => {
                    goToScreen(5);
                }, 1500);
            }, 2000);
        }

        // ═══════════════════════════════════════════════════════════════
        //  RENDER TICKET
        // ═══════════════════════════════════════════════════════════════
        function renderTicket(passengers, phone) {
            const pnr = String(Math.floor(1e9 + Math.random() * 9e9));
            const d = new Date(selDate);
            const fmt = d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
            const base = selClass.fare * passengers.length;
            const total = base + Math.round(base * .03) + Math.round(base * .05);
            const genderMap = { M: 'Male', F: 'Female', T: 'Trans' };

            const paxRows = passengers.map((p, i) => `
    <div class="ticket-pax-row">
      <span class="pax-name">${p.name}</span>
      <span>${p.age}/${p.gender}</span>
      <span class="seat">${p.seat}</span>
      <span>${p.berth.split(' ')[0]}</span>
      <span class="status-cnf">${p.status}</span>
    </div>`).join('');

            document.getElementById('ticketOut').innerHTML = `
    <div class="ticket-top">
      <div class="ticket-brand">🚆 IndianRail · E-Ticket</div>
      <div class="ticket-route">
        <div>
          <div class="ticket-city">${fromStn.code}</div>
          <div class="ticket-stn">${fromStn.name}</div>
        </div>
        <div class="ticket-arrow-mid"><span>→</span></div>
        <div style="text-align:right">
          <div class="ticket-city">${toStn.code}</div>
          <div class="ticket-stn">${toStn.name}</div>
        </div>
      </div>
      <div class="ticket-pnr-row">
        <div>
          <div class="ticket-pnr-label">PNR Number</div>
          <div class="ticket-pnr">${pnr}</div>
        </div>
        <div class="ticket-status">✓ CONFIRMED</div>
      </div>
    </div>

    <div class="ticket-divider">
      <div class="ticket-notch left"></div>
      <div class="ticket-notch right"></div>
    </div>

    <div class="ticket-body">
      <div class="ticket-grid">
        <div class="tkt-field">
          <div class="tkt-label">Train</div>
          <div class="tkt-val">${selTrain.no}</div>
          <div style="font-size:.72rem;color:var(--text3)">${selTrain.name}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Date of Journey</div>
          <div class="tkt-val">${fmt}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Class</div>
          <div class="tkt-val">${selClass.code} — ${selClass.name}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Departure</div>
          <div class="tkt-val mono">${selTrain.dep}</div>
          <div style="font-size:.72rem;color:var(--text3)">${fromStn.code}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Arrival</div>
          <div class="tkt-val mono">${selTrain.arr}</div>
          <div style="font-size:.72rem;color:var(--text3)">${toStn.code}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Duration</div>
          <div class="tkt-val">${selTrain.dur}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Passengers</div>
          <div class="tkt-val">${passengers.length}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Booked By</div>
          <div class="tkt-val" style="font-size:.8rem">${phone}</div>
        </div>
        <div class="tkt-field">
          <div class="tkt-label">Booking Date</div>
          <div class="tkt-val" style="font-size:.78rem">${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
        </div>
      </div>

      <div style="font-size:.7rem;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px;">Passenger Details</div>
      <div class="ticket-pax-list">
        <div class="ticket-pax-head">
          <span>Name</span><span>Age/Sex</span><span>Seat</span><span>Berth</span><span>Status</span>
        </div>
        ${paxRows}
      </div>

      <div style="font-size:.7rem;color:var(--text3);background:rgba(88,166,255,.06);border:1px solid rgba(88,166,255,.15);border-radius:6px;padding:10px 12px;line-height:1.8;">
        ⚠️ Carry original photo ID proof · This is a valid ticket · Chart will be prepared 4 hrs before departure
      </div>
    </div>

    <div class="ticket-bottom">
      <div class="ticket-fare-total">
        <span class="ticket-fare-label">Total Fare Paid</span>
        <span class="ticket-fare-amt">₹${total}</span>
      </div>
      <div class="ticket-qr" style="display:flex; flex-direction:column; align-items:center; gap:4px;">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=upi://pay?pa=irctc@sbi&pn=IndianRail&am=${total}&cu=INR" alt="UPI QR" style="width:70px;height:70px; border-radius:4px;" />
        <span style="font-size: 0.6rem; color: var(--text3); font-weight: 600;">SCAN TO PAY</span>
      </div>
    </div>`;
        }

        // ═══════════════════════════════════════════════════════════════
        //  NAVIGATION
        // ═══════════════════════════════════════════════════════════════
        function goToScreen(n) {
            const screens = ['screen0', 'screen_general', 'screen1', 'screen2', 'screen3', 'screen4', 'screen_payment', 'screen5'];
            let targetId = '';
            
            if (typeof n === 'number') {
                if (n === 5) targetId = 'screen5';
                else targetId = 'screen' + n;
            } else {
                targetId = 'screen_' + n;
            }

            document.querySelectorAll('.screen').forEach(s => {
                s.classList.toggle('active', s.id === targetId);
            });

            // Handle stepper visibility - only for booking flow (1-4)
            const stepper = document.getElementById('stepper');
            if (targetId.startsWith('screen') && !['screen0', 'screen_payment', 'screen5'].includes(targetId)) {
                stepper.style.display = 'flex';
                const stepNum = parseInt(targetId.replace('screen', ''));
                if (!isNaN(stepNum)) updateStepper(stepNum);
            } else {
                stepper.style.display = 'none';
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goToGeneral() {
            goToScreen('general');
            updateDateTime();
            speakVoice("This is the general interface. How can I help you? You can say 'start my journey' to book a ticket.");
        }

        function goToScreen2() {
            if (!selState) return;
            document.getElementById('s2Title').textContent = `📍 Stations in ${selState.name}`;
            buildStationList('from', ALL_STATIONS[selState.code] || []);
            buildStationList('to', ALL_STNS_FLAT);
            goToScreen(2);
        }

        function goToScreen3() {
            if (!fromStn || !toStn) return;
            trains = genTrains(fromStn, toStn);
            selTrain = null; selClass = null;
            document.getElementById('btnTrain').disabled = true;
            buildRouteRow();
            buildDateRow();
            renderTrains();
            goToScreen(3);
        }

        function goToScreen4() {
            if (!selTrain || !selClass) return;
            buildBookSummary();
            paxCount = 1;
            document.getElementById('paxCountVal').textContent = '1';
            buildPaxForms();
            goToScreen(4);
        }

        function updateStepper(n) {
            for (let i = 1; i <= 5; i++) {
                const s = document.getElementById('st' + i);
                const l = document.getElementById('sl' + i);
                s.className = 'step ' + (i < n ? 'done' : i === n ? 'active' : '');
                if (l) l.className = 'step-line ' + (i < n ? 'done' : '');
            }
        }

        function restartApp() {
            selState = null; fromStn = null; toStn = null; selTrain = null; selClass = null;
            selDate = null; paxCount = 1; trains = [];
            document.getElementById('btnState').disabled = true;
            document.getElementById('btnStation').disabled = true;
            document.getElementById('btnTrain').disabled = true;
            document.getElementById('stateSearch').value = '';
            renderStates(STATES);
            goToScreen(0);
            renderLiveStatus();
        }

        // ═══════════════════════════════════════════════════════════════
        //  TOAST
        // ═══════════════════════════════════════════════════════════════
        let toastTimer;
        function showToast(msg, type = '') {
            const t = document.getElementById('toast');
            t.textContent = msg;
            t.className = `toast ${type} show`;
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => { t.classList.remove('show'); }, 3000);
        }

        // ═══════════════════════════════════════════════════════════════
        //  VOICE ASSISTANT (Speech API)
        // ═══════════════════════════════════════════════════════════════
        const voiceStatus = document.getElementById('voiceStatus');
        const micBtn = document.getElementById('micBtn');

        let synth = window.speechSynthesis;
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        try {
            if (SpeechRecognition) recognition = new SpeechRecognition();
        } catch (e) {
            console.error("Speech Recognition initialization failed:", e);
        }

        if (!recognition) {
            voiceStatus.innerHTML = "Speech Recognition API not supported in this browser. Please use Chrome/Edge on Desktop.";
            micBtn.style.display = 'none';
        }

        let vStage = 0;
        let vMatches = [];
        let vDisambiguateMode = ''; // 'state', 'from', 'to'
        let currentLang = 'en-IN';

        const voicePrompts = {
            'en-IN': {
                noState: "I couldn't find a state by that name. Which state are you starting from?",
                multiState: "I found multiple states: {0}. Which one?",
                selectState: "You selected {0}. Which station do you want to travel from?",
                noFrom: "I couldn't find that station in the selected state. Which station are you travelling from?",
                multiFrom: "I found multiple stations: {0}. Which one?",
                selectFrom: "Got it, {0}. Where do you want to go to? You can say any city in India.",
                noTo: "I couldn't find that destination. Where do you want to go to?",
                multiTo: "I found multiple stations like {0}. Which one exactly?",
                selectToYesNo: "I have found trains to {0}. I automatically selected the {1}. Shall I proceed to book the ticket? Say Yes or No.",
                noTrains: "Sorry, I couldn't find any direct trains between those stations.",
                confirmed: "Your ticket has been confirmed. Thank you for using Indian Rail.",
                manual: "Okay, you can manually choose your train from the list instead.",
                noHear: "Sorry, I didn't hear you. Please try again.",
                askClassType: "I automatically selected {0}. Do you want a General ticket or a Reservation?",
                askName: "Please tell me the name of the passenger.",
                confirmReservation: "Got it. Passenger name is {0}. Shall I confirm this reservation? Say Yes or No."
            },
            'hi-IN': {
                noState: "मुझे उस नाम से कोई राज्य नहीं मिला। आप किस राज्य से शुरू कर रहे हैं?",
                multiState: "मुझे कई राज्य मिले: {0}। कौन सा?",
                selectState: "आपने {0} चुना है। आप किस स्टेशन से यात्रा करना चाहते हैं?",
                noFrom: "मुझे चयनित राज्य में वह स्टेशन नहीं मिला। आप किस स्टेशन से यात्रा कर रहे हैं?",
                multiFrom: "मुझे कई स्टेशन मिले: {0}। कौन सा?",
                selectFrom: "समझ गया, {0}। आप कहाँ जाना चाहते हैं? आप भारत के किसी भी शहर का नाम ले सकते हैं।",
                noTo: "मुझे वह गंतव्य नहीं मिला। आप कहाँ जाना चाहते हैं?",
                multiTo: "मुझे {0} जैसे कई स्टेशन मिले हैं। कौन सा?",
                selectToYesNo: "मुझे {0} के लिए ट्रेनें मिल गई हैं। मैंने स्वचालित रूप से {1} को चुना है। क्या मैं टिकट बुक करने के लिए आगे बढ़ूं? हाँ या ना कहें।",
                noTrains: "क्षमा करें, मुझे उन स्टेशनों के बीच कोई सीधी ट्रेन नहीं मिली।",
                confirmed: "आपका टिकट कन्फर्म हो गया है। भुगतान के लिए कोड स्कैन करें।",
                manual: "ठीक है, आप इसके बजाय सूची से मैन्युअल रूप से अपनी ट्रेन चुन सकते हैं।",
                noHear: "क्षमा करें, मैंने आपको नहीं सुना। कृपया पुनः प्रयास करें।",
                askClassType: "मैंने स्वचालित रूप से {0} का चयन किया है। क्या आपको जनरल टिकट चाहिए या आरक्षण?",
                askName: "कृपया यात्री का नाम बताएं।",
                confirmReservation: "समझ गया। यात्री का नाम {0} है। क्या मैं इस आरक्षण की पुष्टि करूं? हाँ या ना कहें।"
            },
            'ta-IN': {
                noState: "அந்த பெயரில் எனக்கு எந்த மாநிலமும் கிடைக்கவில்லை. நீங்கள் எந்த மாநிலத்திலிருந்து தொடங்குகிறீர்கள்?",
                multiState: "எனக்கு பல மாநிலங்கள் கிடைத்தன: {0}. எது?",
                selectState: "நீங்கள் {0} ஐ தேர்ந்தெடுத்துள்ளீர்கள். நீங்கள் எந்த நிலையத்திலிருந்து பயணம் செய்ய விரும்புகிறீர்கள்?",
                noFrom: "தேர்ந்தெடுக்கப்பட்ட மாநிலத்தில் அந்த நிலையம் கிடைக்கவில்லை. நீங்கள் எந்த நிலையத்திலிருந்து பயணம் செய்கிறீர்கள்?",
                multiFrom: "எனக்கு பல நிலையங்கள் கிடைத்தன: {0}. எது?",
                selectFrom: "புரிந்தது, {0}. நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள்? இந்தியாவில் உள்ள எந்த நகரத்தையும் நீங்கள் கூறலாம்.",
                noTo: "அந்த இலக்கு எனக்கு கிடைக்கவில்லை. நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள்?",
                multiTo: "{0} போன்ற பல நிலையங்களை நான் கண்டேன். எது வேண்டும்?",
                selectToYesNo: "{0} க்கான ரயில்களை நான் கண்டேன். நான் தானாகவே {1} ஐத் தேர்ந்தெடுத்தேன். நான் டிக்கெட்டை முன்பதிவு செய்ய தொடரலாமா? ஆம் அல்லது இல்லை என்று சொல்லுங்கள்.",
                noTrains: "மன்னிக்கவும், அந்த நிலையங்களுக்கு இடையே எந்த நேரடி ரயில்களையும் என்னால் கண்டுபிடிக்க முடியவில்லை.",
                confirmed: "உங்கள் டிக்கெட் உறுதிப்படுத்தப்பட்டுள்ளது. பணம் செலுத்த குறியீட்டை ஸ்கேன் செய்யவும்.",
                manual: "சரி, நீங்கள் பட்டியலிலிருந்து உங்கள் ரயிலை கைமுறையாக தேர்ந்தெடுக்கலாம்.",
                noHear: "மன்னிக்கவும், நான் நீங்கள் சொல்வதைக் கேட்கவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
                askClassType: "நான் தானாகவே {0} ஐத் தேர்ந்தெடுத்தேன். உங்களுக்கு பொதுவான டிக்கெட் வேண்டுமா அல்லது முன்பதிவு வேண்டுமா?",
                askName: "பயணியின் பெயரைக் கூறவும்.",
                confirmReservation: "புரிந்தது. பயணியின் பெயர் {0}. இந்த முன்பதிவை நான் உறுதிப்படுத்தலாமா? ஆம் அல்லது இல்லை என்று சொல்லுங்கள்."
            }
        };

        function getPrompt(key, ...args) {
            let text = voicePrompts[currentLang][key] || voicePrompts['en-IN'][key];
            for (let i = 0; i < args.length; i++) {
                text = text.replace(`{${i}}`, args[i]);
            }
            return text;
        }

        function setVoiceStatus(text) {
            voiceStatus.innerHTML = text;
        }

        function speakVoice(text, callback = null, overrideLang = null) {
            micBtn.classList.remove('listening');
            micBtn.classList.add('speaking');
            synth.cancel();

            let utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = overrideLang || currentLang;
            utterance.rate = 1.0;

            utterance.onend = () => {
                micBtn.classList.remove('speaking');
                if (callback) callback();
            };

            setVoiceStatus(text);
            synth.speak(utterance);
        }

        function listenVoice(onResult, overrideLang = null) {
            if (!recognition) return;
            recognition.lang = overrideLang || currentLang;

            // Allow continuous/interim results to process speech faster
            // and pick up phrases without waiting for total silence (helps with distance)
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            micBtn.classList.add('listening');

            recognition.onstart = () => {
                setVoiceStatus("<i>Listening...</i>");
            };

            let finalTranscript = '';

            recognition.onresult = (event) => {
                let interimTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                // Show real-time feedback
                setVoiceStatus(`<strong>You:</strong> ${finalTranscript || interimTranscript}`);

                // If we got a final result, stop and process it immediately
                if (finalTranscript) {
                    recognition.stop();
                    micBtn.classList.remove('listening');
                    setTimeout(() => onResult(finalTranscript), 300);
                }
            };

            recognition.onerror = (event) => {
                micBtn.classList.remove('listening');
                console.error("Speech error", event.error);
                if (event.error === 'no-speech') {
                    speakVoice(getPrompt('noHear'), () => listenVoice(onResult, overrideLang), overrideLang);
                } else {
                    setVoiceStatus(`Microphone Error: ${event.error}. Tap microphone to restart.`);
                    vStage = 0;
                }
            };

            recognition.onend = () => {
                micBtn.classList.remove('listening');
            };

            recognition.start();
        }

        function startVoiceAssistant() {
            if (vStage === 0) {
                // If on dashboard, ask for general or direct
                if (document.getElementById('screen0').classList.contains('active')) {
                    speakVoice("Welcome. Say 'General' to ask questions, or 'Journey' to start booking.", () => {
                        listenVoice(handleInitialDashboardSpeech);
                    });
                } else if (document.getElementById('screen_general').classList.contains('active')) {
                    speakVoice("How can I help you? You can say 'start my journey' to begin booking.", () => {
                        listenVoice(handleGeneralInterfaceSpeech);
                    });
                } else {
                    restartApp();
                    vStage = 1;
                    speakVoice("Hi! Welcome to Indian Rail. Please say English, Hindi, or Tamil for your language.", () => {
                        listenVoice(handleLanguageSpeech, 'en-IN');
                    }, 'en-IN');
                }
            } else {
                // Stop recording / speech if tapped again
                synth.cancel();
                if (recognition) recognition.stop();
                vStage = 0;
                currentLang = 'en-IN';
                micBtn.classList.remove('speaking', 'listening');
                setVoiceStatus("Tap the microphone to book using your voice!");
            }
        }

        function handleInitialDashboardSpeech(transcript) {
            let lower = transcript.toLowerCase();
            if (lower.includes('general') || lower.includes('जेनर')) {
                goToGeneral();
            } else if (lower.includes('journey') || lower.includes('यात्रा') || lower.includes('ticket')) {
                vStage = 1;
                speakVoice("Please select your language: English, Hindi, or Tamil.", () => {
                    listenVoice(handleLanguageSpeech, 'en-IN');
                });
            } else {
                speakVoice("Sorry, I didn't get that. Say 'General' or 'Journey'.", () => {
                    listenVoice(handleInitialDashboardSpeech);
                });
            }
        }

        function handleGeneralInterfaceSpeech(transcript) {
            let lower = transcript.toLowerCase();
            if (lower.includes('start') || lower.includes('journey') || lower.includes('ticket') || lower.includes('जाना')) {
                vStage = 1;
                speakVoice("Sure, let's start. Please select your language: English, Hindi, or Tamil.", () => {
                    listenVoice(handleLanguageSpeech, 'en-IN');
                });
            } else if (lower.includes('back') || lower.includes('dashboard') || lower.includes('पीछे')) {
                goToScreen(0);
            } else {
                speakVoice("You can say 'start my journey' to book a ticket, or 'back to dashboard'.", () => {
                    listenVoice(handleGeneralInterfaceSpeech);
                });
            }
        }

        function handleLanguageSpeech(transcript) {
            let lower = transcript.toLowerCase();
            if (lower.includes("hindi") || lower.includes("हिन्दी") || lower.includes("हिंदी")) {
                currentLang = 'hi-IN';
                speakVoice("नमस्ते! इंडियन रेलवे में आपका स्वागत है। आप किस राज्य से यात्रा कर रहे हैं?", () => {
                    listenVoice(handleStateSpeech);
                });
            } else if (lower.includes("tamil") || lower.includes("தமிழ்")) {
                currentLang = 'ta-IN';
                speakVoice("வணக்கம்! இந்தியன் ரயில்வேக்கு உங்களை வரவேற்கிறோம். நீங்கள் எந்த மாநிலத்திலிருந்து பயணம் செய்கிறீர்கள்?", () => {
                    listenVoice(handleStateSpeech);
                });
            } else if (lower.includes("english")) {
                currentLang = 'en-IN';
                speakVoice("Great, English it is! Which state are you travelling from?", () => {
                    listenVoice(handleStateSpeech);
                });
            } else {
                speakVoice("Sorry, I didn't catch that. Please say English, Hindi, or Tamil.", () => {
                    listenVoice(handleLanguageSpeech, 'en-IN');
                }, 'en-IN');
            }
        }

        function handleStateSpeech(transcript) {
            let lower = transcript.toLowerCase();
            let matches = STATES.filter(s => lower.includes(s.name.toLowerCase()));

            if (matches.length === 0) {
                speakVoice(getPrompt('noState'), () => listenVoice(handleStateSpeech));
                return;
            }

            if (matches.length > 1) {
                vMatches = matches;
                vDisambiguateMode = 'state';
                let names = matches.map(m => m.name).join(", or ");
                speakVoice(getPrompt('multiState', names), () => listenVoice(handleDisambiguation));
                return;
            }

            // Single match
            selectStateVoice(matches[0]);
        }

        function selectStateVoice(stateObj) {
            selectState(stateObj.code);
            goToScreen2();
            vStage = 2;
            speakVoice(getPrompt('selectState', stateObj.name), () => listenVoice(handleFromSpeech));
        }

        function handleFromSpeech(transcript) {
            let lower = transcript.toLowerCase();
            let pool = ALL_STATIONS[selState.code] || [];
            let matches = pool.filter(s => lower.includes(s.name.toLowerCase()) || lower.includes(s.city.toLowerCase()));

            if (matches.length === 0) {
                speakVoice(getPrompt('noFrom'), () => listenVoice(handleFromSpeech));
                return;
            }

            if (matches.length > 1) {
                vMatches = matches;
                vDisambiguateMode = 'from';
                let names = matches.map(m => m.name).join(", or ");
                speakVoice(getPrompt('multiFrom', names), () => listenVoice(handleDisambiguation));
                return;
            }

            selectFromVoice(matches[0]);
        }

        function selectFromVoice(stnObj) {
            selectStation('from', stnObj.code);
            vStage = 3;
            speakVoice(getPrompt('selectFrom', stnObj.name), () => listenVoice(handleToSpeech));
        }

        function handleToSpeech(transcript) {
            let lower = transcript.toLowerCase();
            let matches = ALL_STNS_FLAT.filter(s => lower.includes(s.name.toLowerCase()) || lower.includes(s.city.toLowerCase()));

            if (matches.length === 0) {
                speakVoice(getPrompt('noTo'), () => listenVoice(handleToSpeech));
                return;
            }

            if (matches.length > 1) {
                vMatches = matches;
                vDisambiguateMode = 'to';
                let names = matches.map(m => m.name).slice(0, 4).join(", or ");
                speakVoice(getPrompt('multiTo', names), () => listenVoice(handleDisambiguation));
                return;
            }

            selectToVoice(matches[0]);
        }

        let vPassengerName = "";

        function selectToVoice(stnObj) {
            selectStation('to', stnObj.code);
            goToScreen3();
            vStage = 4;

            // Auto-select first train for simplicity in voice mode
            if (trains.length > 0) {
                selTrain = trains[0];
                renderTrains();
                document.getElementById('btnTrain').disabled = false;

                speakVoice(getPrompt('askClassType', selTrain.name), () => listenVoice(handleClassTypeSpeech));
            } else {
                speakVoice(getPrompt('noTrains'));
                vStage = 0;
            }
        }

        function handleClassTypeSpeech(transcript) {
            let lower = transcript.toLowerCase();
            // check if they said general
            if (lower.includes('general') || lower.includes('जनरल') || lower.includes('பொது')) {
                // find GN class
                selClass = selTrain.classes.find(c => c.code === 'GN') || selTrain.classes[0];
                renderTrains();

                // Book instantly for general
                goToScreen4();
                bookTicketVoiceMode("General Passenger");
                speakVoice(getPrompt('confirmed'));
                vStage = 0;
            } else {
                // assume reservation - default to SL or 3A or first available
                selClass = selTrain.classes.find(c => c.code === 'SL' || c.code === '3A') || selTrain.classes[0];
                renderTrains();

                vStage = 5;
                speakVoice(getPrompt('askName'), () => listenVoice(handlePassengerNameSpeech));
            }
        }

        function handlePassengerNameSpeech(transcript) {
            vPassengerName = transcript;
            vStage = 6;
            speakVoice(getPrompt('confirmReservation', vPassengerName), () => listenVoice(handleConfirmSpeech));
        }

        function handleConfirmSpeech(transcript) {
            let lower = transcript.toLowerCase();
            // yes, yep, book, proceed, हाँ, ஆம், சரி, etc.
            if (lower.includes('yes') || lower.includes('yep') || lower.includes('book') || lower.includes('proceed') || lower.includes('हाँ') || lower.includes('ஆம்') || lower.includes('சரி')) {
                goToScreen4();
                bookTicketVoiceMode(vPassengerName);
                speakVoice(getPrompt('confirmed'));
                vStage = 0;
            } else {
                speakVoice(getPrompt('manual'));
                vStage = 0;
            }
        }

        function bookTicketVoiceMode(paxName) {
            // Bypass validation visually and use voice data
            paxCount = 1;
            document.getElementById('pax1_name').value = paxName || "Voice Passenger";
            document.getElementById('pax1_age').value = "30"; // default
            document.getElementById('pax1_gender').value = "M"; // default
            document.getElementById('contactPhone').value = "9876543210"; // dummy
            bookTicket();
        }

        function handleDisambiguation(transcript) {
            let lower = transcript.toLowerCase();
            // find exactly which one from vMatches
            let match = vMatches.find(s => lower.includes(s.name.toLowerCase()));

            if (!match) {
                // Default to the first one if they fumbled
                match = vMatches[0];
            }

            if (vDisambiguateMode === 'state') {
                selectStateVoice(match);
            } else if (vDisambiguateMode === 'from') {
                selectFromVoice(match);
            } else if (vDisambiguateMode === 'to') {
                selectToVoice(match);
            }
        }

        // ═══════════════════════════════════════════════════════════════
        //  INIT
        // ═══════════════════════════════════════════════════════════════
        renderStates(STATES);
        renderLiveStatus();
        updateDateTime();
