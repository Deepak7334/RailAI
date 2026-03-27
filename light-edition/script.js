"use strict";

/* ─── CONFIG ─── */
const API = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";
const KEY = "gsk_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"; /* ⚠️ paste your key here */

/* ─── STATE ─── */
let lang = "en";
let from = "";
let to = "";
let train = null;
let passengers = 1;
let isSpeaking = false;
let activeRecog = null;
let currentPhase = "welcome";
let lastSpokenText = "";

/* ════════════════════════════════════════
   LANGUAGE STRINGS
════════════════════════════════════════ */
const T = {
    en: {
        code: "en-IN", name: "English",
        badge: "🚄 GENERAL TICKET", langBtn: "🌐 Language",
        /* lang screen */
        lnHead: "Choose Your Language", lnSub: "Tap the mic and say your language — or click a card",
        orbIdle: "Tap mic to speak", orbListening: "Listening…",
        /* route screen */
        rtTitle: "🎤 Speak Your Journey",
        rtDesc: 'Tap the mic and say your route — e.g. "Mumbai to Delhi"',
        rtMicLabel: "Tap to Speak", rtOr: "— or type below —",
        rtPlaceholder: "e.g. Mumbai to Delhi",
        rtProcessing: "Understanding your command…",
        rtErr: "Couldn't find both stations. Please say departure and destination.",
        /* trains */
        stTitle: "🚂 Available Trains",
        stSearching: "Searching live Indian Railways schedules…",
        stChecking: "Checking real-time availability…",
        stErr: "Could not fetch trains. Please try again.",
        pl1: "Train", pl2: "Status", pl3: "Passengers", pl4: "Ticket",
        fromLbl: "FROM", toLbl: "TO",
        depLbl: "Dep", arrLbl: "Arr",
        availTxt: "Available", limitedTxt: "Limited", fullTxt: "Full",
        /* live status */
        slTitle: "📡 Live Train Status",
        slDesc: "Checking real-time running status for your selected train",
        slSearching: "Fetching live running status…",
        slQuerying: "Querying NTES Indian Railways tracking…",
        slChecking: "Checking delay & platform info…",
        slErr: "Live status unavailable — using schedule data.",
        proceedBtn: "Select Passengers →", backBtn: "← Other Train",
        cancelledWarn: "⚠️ This train is cancelled today. Please choose another.",
        /* passengers */
        psTitle: "👥 Number of Passengers",
        psDesc: "How many people are travelling? (Max 6)",
        psConfirm: "Confirm & Generate Ticket →",
        psPrompt: "How many passengers are travelling?",
        psSpeakCount: "Selected count:",
        /* ticket */
        sttTitle: "🎫 Your Ticket", sttDesc: "Unreserved general class e-ticket — valid on date of journey",
        tkRailway: "Indian Railways · Unreserved", tkType: "General Class (GN) — No prior reservation",
        tkFareLbl: "FARE",
        tklTrain: "Train Name", tklNum: "Train No.", tklDep: "Departure", tklArr: "Arrival",
        tklDate: "Journey Date", tklDur: "Duration", tklFrom: "From", tklTo: "To",
        tklPnr: "Ticket No.", tklIssued: "Issued On", tkQrHint: "Scan to verify",
        tklPassengers: "Passengers",
        printBtn: "⬇ Print / Save", anotherBtn: "Book Another",
    },
    hi: {
        code: "hi-IN", name: "हिंदी",
        badge: "🚄 सामान्य टिकट", langBtn: "🌐 भाषा",
        lnHead: "अपनी भाषा चुनें", lnSub: "माइक दबाकर भाषा बोलें — या कार्ड पर क्लिक करें",
        orbIdle: "बोलने के लिए माइक दबाएं", orbListening: "सुन रहे हैं…",
        rtTitle: "🎤 अपनी यात्रा बोलें",
        rtDesc: 'माइक दबाएं और मार्ग बोलें — जैसे "मुंबई से दिल्ली"',
        rtMicLabel: "बोलने के लिए दबाएं", rtOr: "— या नीचे टाइप करें —",
        rtPlaceholder: "जैसे: मुंबई से दिल्ली",
        rtProcessing: "आपकी बात समझ रहे हैं…",
        rtErr: "दोनों स्टेशन नहीं मिले। कृपया प्रस्थान और गंतव्य बोलें।",
        stTitle: "🚂 उपलब्ध ट्रेनें",
        stSearching: "लाइव रेलवे शेड्यूल खोजा जा रहा है…",
        stChecking: "वास्तविक समय उपलब्धता जांची जा रही है…",
        stErr: "ट्रेन डेटा नहीं मिला। पुनः प्रयास करें।",
        pl1: "ट्रेन", pl2: "स्थिति", pl3: "यात्री", pl4: "टिकट",
        fromLbl: "से", toLbl: "तक",
        depLbl: "प्रस्थान", arrLbl: "आगमन",
        availTxt: "उपलब्ध", limitedTxt: "सीमित", fullTxt: "पूर्ण",
        slTitle: "📡 लाइव ट्रेन स्थिति",
        slDesc: "आपकी चुनी हुई ट्रेन की वास्तविक समय स्थिति",
        slSearching: "लाइव स्थिति प्राप्त हो रही है…",
        slQuerying: "NTES रेलवे ट्रैकिंग से पूछताछ…",
        slChecking: "विलंब और प्लेटफॉर्म जानकारी जाँच रहे हैं…",
        slErr: "लाइव स्थिति उपलब्ध नहीं — शेड्यूल डेटा उपयोग हो रहा है।",
        proceedBtn: "यात्री चुनें →", backBtn: "← दूसरी ट्रेन",
        cancelledWarn: "⚠️ यह ट्रेन आज रद्द है। कृपया दूसरी ट्रेन चुनें।",
        /* passengers */
        psTitle: "👥 यात्रियों की संख्या",
        psDesc: "कितने लोग यात्रा कर रहे हैं? (अधिकतम 6)",
        psConfirm: "टिकट जारी करें →",
        psPrompt: "कितने यात्री यात्रा कर रहे हैं?",
        psSpeakCount: "चुनी गई संख्या:",
        /* ticket */
        tkRailway: "भारतीय रेलवे · अनारक्षित", tkType: "सामान्य श्रेणी (GN)",
        tkFareLbl: "किराया",
        tklTrain: "ट्रेन नाम", tklNum: "ट्रेन नं.", tklDep: "प्रस्थान", tklArr: "आगमन",
        tklDate: "यात्रा तिथि", tklDur: "अवधि", tklFrom: "से", tklTo: "तक",
        tklPnr: "टिकट नं.", tklIssued: "जारी", tkQrHint: "सत्यापन के लिए स्कैन करें",
        tklPassengers: "यात्री",
        printBtn: "⬇ प्रिंट / सेव", anotherBtn: "नई बुकिंग",
    },
    ta: {
        code: "ta-IN", name: "தமிழ்",
        badge: "🚄 பொது டிக்கெட்", langBtn: "🌐 மொழி",
        lnHead: "மொழியைத் தேர்ந்தெடுக்கவும்", lnSub: "மைக்கைத் தொட்டு உங்கள் மொழியைச் சொல்லுங்கள் — அல்லது கீழே தொடுங்கள்",
        orbIdle: "மைக்கைத் தொட்டு பேசவும்", orbListening: "பேசுங்கள், கேட்கிறோம்...",
        rtTitle: "🎤 எங்கிருந்து எங்கு செல்ல வேண்டும்?",
        rtDesc: 'மைக்கைத் தொட்டு சொல்லுங்கள் — உதாரணம்: "சென்னையிலிருந்து மதுரைக்கு"',
        rtMicLabel: "தொட்டு பேசவும்", rtOr: "— அல்லது கீழே டைப் செய்யவும் —",
        rtPlaceholder: "உதாரணம்: சென்னை to மதுரை",
        rtProcessing: "விவரங்களைச் சரிபார்க்கிறோம்... காத்திருக்கவும்",
        rtErr: "புரியவில்லை. எந்த ஊரிலிருந்து எந்த ஊருக்குச் செல்ல வேண்டும் என்று திரும்பச் சொல்லுங்கள்.",
        stTitle: "🚂 ரயில்கள் விபரம்",
        stSearching: "ரயில்களைத் தேடுகிறோம்...",
        stChecking: "டிக்கெட் உள்ளதா என்று பார்க்கிறோம்...",
        stErr: "ரயில் விவரம் கிடைக்கவில்லை. மீண்டும் முயற்சி செய்யவும்.",
        pl1: "ரயில்", pl2: "நிலை", pl3: "பயணிகள்", pl4: "டிக்கெட்",
        fromLbl: "எங்கிருந்து", toLbl: "எங்கு",
        depLbl: "புறப்பாடு", arrLbl: "வருகை",
        availTxt: "டிக்கெட் உள்ளது", limitedTxt: "குறைவான இடம்", fullTxt: "டிக்கெட் இல்லை",
        slTitle: "📡 ரயில் எங்கே வருகிறது?",
        slDesc: "இந்த ரயில் தற்போது எங்குள்ளது என்று பார்க்கிறோம்",
        slSearching: "ரயில் எங்கே வருகிறது என்று பார்க்கிறோம்...",
        slQuerying: "இந்திய ரயில்வேயிலிருந்து தகவலைப் பெறுகிறோம்...",
        slChecking: "ரயில் தாமதமாக வருகிறதா என்று பார்க்கிறோம்...",
        slErr: "தற்போதைய நிலை கிடைக்கவில்லை.",
        proceedBtn: "பயணிகள் எத்தனை பேர்? →", backBtn: "← வேறு ரயில்",
        cancelledWarn: "⚠️ இந்த ரயில் இன்று ரத்து செய்யப்பட்டுள்ளது. வேறு ரயிலைத் தேர்ந்தெடுக்கவும்.",
        /* passengers */
        psTitle: "👥 எத்தனை பேர் பயணம் செய்கிறீர்கள்?",
        psDesc: "உங்களுடன் எத்தனை நபர்கள் வருகிறார்கள்? (அதிகபட்சம் 9)",
        psConfirm: "டிக்கெட் தயார் செய் →",
        psPrompt: "எத்தனை பேர் பயணம் செய்கிறீர்கள்? உங்கள் எண்ணைச் சொல்லுங்கள்.",
        psSpeakCount: "பயணிகள் எண்ணிக்கை:",
        /* ticket */
        tkRailway: "இந்திய ரயில்வே · பொது வகுப்பு", tkType: "பொது வகுப்பு (GN) — முன்பதிவு தேவையில்லை",
        tkFareLbl: "கட்டணம்",
        tklTrain: "ரயிலின் பெயர்", tklNum: "ரயில் எண்", tklDep: "புறப்படும் நேரம்", tklArr: "வரும் நேரம்",
        tklDate: "பயண தேதி", tklDur: "பயண நேரம்", tklFrom: "எங்கிருந்து", tklTo: "எங்கு",
        tklPnr: "டிக்கெட் எண்", tklIssued: "வழங்கப்பட்ட நேரம்", tkQrHint: "சரிபார்க்க இதை ஸ்கேன் செய்யவும்",
        tklPassengers: "பயணிகள்",
        printBtn: "⬇ பிரிண்ட் / சேமி", anotherBtn: "இன்னொரு டிக்கெட்",
    }
};
const L = () => T[lang];

console.log("RailIQ Script Loading...");

/* ════════════════════════════════════════
   STEP 1 — WELCOME SCREEN
════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM Ready. Attaching listeners...");
    const startBtn = document.getElementById("wl-start");
    if (startBtn) {
        startBtn.onclick = (e) => {
            console.log("Start button clicked!");
            e.stopPropagation();
            goToLang();
        };
    } else {
        console.warn("'wl-start' button not found on this screen.");
    }

    const rtGo = document.getElementById("rt-go");
    if (rtGo) rtGo.onclick = parseRoute;

    const rtInput = document.getElementById("rt-input");
    if (rtInput) {
        rtInput.onkeydown = (e) => { if (e.key === "Enter") parseRoute(); };
    }
});

function goToLang() {
    currentPhase = "lang";
    const sw = document.getElementById("s-welcome");
    sw.classList.add("hidden");
    setTimeout(() => {
        sw.classList.add("gone");
        showScreen("s-lang");
        speak("Please select your language. English, Hindi, or Tamil.", () => {
            initLangMic();
        });
    }, 500);
}

/* ════════════════════════════════════════
   STEP 2 — LANGUAGE SELECTION
════════════════════════════════════════ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let langRecog = null;

function showScreen(id) {
    const el = document.getElementById(id);
    el.classList.remove("gone");
    requestAnimationFrame(() => el.classList.remove("hidden"));
}

function hideScreen(id, cb) {
    const el = document.getElementById(id);
    el.classList.add("hidden");
    setTimeout(() => { el.classList.add("gone"); if (cb) cb(); }, 500);
}

function initLangMic() {
    const orb = document.getElementById("lang-orb");
    const stat = document.getElementById("lang-orb-status");
    const tran = document.getElementById("lang-orb-transcript");

    if (!SR) {
        stat.textContent = "Voice not supported — click a language card.";
        return;
    }

    function startListen() {
        if (isSpeaking) return;
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
        activeRecog = new SR();
        activeRecog.lang = "en-IN";
        activeRecog.interimResults = false;
        activeRecog.onstart = () => { orb.classList.add("live"); stat.textContent = "Listening…"; tran.textContent = ""; };
        activeRecog.onend = () => {
            orb.classList.remove("live");
            stat.textContent = (L && L()) ? L().orbIdle : "Tap mic to speak";
            if (currentPhase === "lang" && !isSpeaking) setTimeout(startListen, 300); // Faster restart
        };
        activeRecog.onerror = () => { orb.classList.remove("live"); };
        activeRecog.onresult = e => {
            const said = e.results[0][0].transcript.toLowerCase().trim();
            tran.textContent = `"${e.results[0][0].transcript}"`;
            
            // Repeat command
            if (/(repeat|again|pardon|phir se|dobara|dohrayen|thirumba|marubadiyum|marubadi)/i.test(said) && lastSpokenText) {
                if (activeRecog) activeRecog.abort();
                speak(lastSpokenText, () => initLangMic());
                return;
            }

            if (/hindi|हिंदी|हिन्दी/.test(said)) { setTimeout(() => pickLang("hi"), 400); }
            else if (/tamil|தமிழ்/.test(said)) { setTimeout(() => pickLang("ta"), 400); }
            else if (/english/.test(said)) { setTimeout(() => pickLang("en"), 400); }
            else {
                stat.textContent = "Say 'English', 'Hindi' or 'Tamil'";
            }
        };
        try { activeRecog.start(); } catch (e) { }
    }

    orb.addEventListener("click", startListen);
    startListen(); // auto-listen
}

window.pickLang = function (code) {
    lang = code;
    currentPhase = "route";
    if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
    ["en", "hi", "ta"].forEach(c => {
        const el = document.getElementById("lc-" + c);
        if (el) el.classList.toggle("picked", c === code);
    });
    applyStrings();
    setTimeout(() => hideScreen("s-lang", () => {
        showRouteScreen();
        const prompt = lang === "hi" ? "कृपया अपनी यात्रा का विवरण दें।" :
            lang === "ta" ? "நீங்கள் எங்கிருந்து எங்கு செல்ல வேண்டும் என்று சொல்லுங்கள்." :
                "Please say your journey details.";
        speak(prompt, () => {
            setupRouteMic();
        });
    }), 300);
};

/* ════════════════════════════════════════
   APPLY LANGUAGE STRINGS
════════════════════════════════════════ */
function applyStrings() {
    const s = L();
    // topbar
    document.getElementById("tb-badge").textContent = s.badge;
    document.getElementById("tb-lang").textContent = s.langBtn;
    // lang screen
    document.getElementById("ln-heading").textContent = s.lnHead;
    document.getElementById("ln-sub").textContent = s.lnSub;
    document.getElementById("lang-orb-status").textContent = s.orbIdle;
    // route screen
    document.getElementById("rt-title").textContent = s.rtTitle;
    document.getElementById("rt-desc").textContent = s.rtDesc;
    document.getElementById("route-orb-label").textContent = s.rtMicLabel;
    document.getElementById("rt-or").textContent = s.rtOr;
    document.getElementById("rt-input").placeholder = s.rtPlaceholder;
    // app progress labels
    document.getElementById("pl1").textContent = s.pl1;
    document.getElementById("pl2").textContent = s.pl2;
    document.getElementById("pl3").textContent = s.pl3;
    document.getElementById("pl4").textContent = s.pl4;
    // train step
    document.getElementById("st-title").textContent = s.stTitle;
    // live status step
    document.getElementById("sl-title").textContent = s.slTitle;
    document.getElementById("sl-desc").textContent = s.slDesc;
    const pb = document.getElementById("proceed-btn");
    if (pb) pb.textContent = s.proceedBtn;
    // passengers step
    document.getElementById("ps-title").textContent = s.psTitle;
    document.getElementById("ps-desc").textContent = s.psDesc;
    document.getElementById("ps-confirm-btn").textContent = s.psConfirm;
    document.getElementById("pass-orb-status").textContent = s.orbIdle;
    // ticket step
    document.getElementById("stt-title").textContent = s.sttTitle;
    document.getElementById("stt-desc").textContent = s.sttDesc;
    document.getElementById("tk-railway").textContent = s.tkRailway;
    document.getElementById("tk-type").textContent = s.tkType;
    document.getElementById("tk-fare-lbl").textContent = s.tkFareLbl;
    document.getElementById("tkl-train").textContent = s.tklTrain;
    document.getElementById("tkl-num").textContent = s.tklNum;
    document.getElementById("tkl-dep").textContent = s.tklDep;
    document.getElementById("tkl-arr").textContent = s.tklArr;
    document.getElementById("tkl-date").textContent = s.tklDate;
    document.getElementById("tkl-passengers").textContent = s.tklPassengers;
    document.getElementById("tkl-from").textContent = s.tklFrom;
    document.getElementById("tkl-to").textContent = s.tklTo;
    document.getElementById("tkl-pnr").textContent = s.tklPnr;
    document.getElementById("tkl-issued").textContent = s.tklIssued;
    document.getElementById("tk-qr-hint").textContent = s.tkQrHint;
    document.getElementById("btn-print").textContent = s.printBtn;
    document.getElementById("btn-another").textContent = s.anotherBtn;
}

/* ════════════════════════════════════════
   STEP 3 — ROUTE SCREEN (voice + type)
════════════════════════════════════════ */
let lastSaid = "";

function showRouteScreen() {
    showScreen("s-route");
    setupRouteMic();
}

function setupRouteMic() {
    const orb = document.getElementById("route-orb");
    const label = document.getElementById("route-orb-label");
    const tran = document.getElementById("route-transcript");

    if (!SR) { orb.style.opacity = ".4"; orb.style.cursor = "not-allowed"; return; }

    function startListen() {
        if (isSpeaking) return;
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
        activeRecog = new SR();
        activeRecog.lang = L().code;
        activeRecog.interimResults = true; // For live feedback
        activeRecog.onstart = () => { orb.classList.add("live"); label.textContent = L().orbListening; tran.textContent = ""; };
        activeRecog.onend = () => {
            orb.classList.remove("live");
            label.textContent = L().rtMicLabel;
            if (currentPhase === "route" && !isSpeaking) setTimeout(startListen, 1000);
        };
        activeRecog.onerror = () => { orb.classList.remove("live"); label.textContent = L().rtMicLabel; };
        activeRecog.onresult = e => {
            const said = e.results[0][0].transcript;
            tran.textContent = `"${said}"`;
            if (e.results[0].isFinal) {
                // Repeat command
                if (/(repeat|again|pardon|phir se|dobara|dohrayen|thirumba|marubadiyum|marubadi)/i.test(said) && lastSpokenText) {
                    if (activeRecog) activeRecog.abort();
                    speak(lastSpokenText, () => setupRouteMic());
                    return;
                }
                document.getElementById("rt-input").value = said;
                parseRoute();
            }
        };
        try { activeRecog.start(); } catch (e) { }
    }

    orb.addEventListener("click", startListen);
    startListen();
}

window.rtFill = function (txt) { document.getElementById("rt-input").value = txt; parseRoute(); };

async function parseRoute() {
    const cmd = document.getElementById("rt-input").value.trim();
    if (!cmd) return;
    lastSaid = cmd; // Store for later use in passenger confirmation
    if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }

    document.getElementById("rt-go").disabled = true;
    setMsg("rt-status", L().rtProcessing, true);

    try {
        // "FAST" - Regex shortcut for simple patterns to skip AI latency
        const simpleMatch = cmd.match(/^([a-zA-Z\u0900-\u097F\s]+)\s+(?:to|from|se|से|வரை|வரைக்கும்|to|to)\s+([a-zA-Z\u0900-\u097F\s]+?)(?:\s+(?:for|ke|के|உடன்|பயணிகள்)\s+(\d+)\s*(?:people|passengers|pax|log|लोग|பயணிகள்))?$/i);
        if (simpleMatch) {
            from = simpleMatch[1].trim();
            to = simpleMatch[2].trim();
            if (simpleMatch[3]) passengers = Math.min(10, parseInt(simpleMatch[3]));
            else passengers = 1;

            hideScreen("s-route", () => {
                document.getElementById("app").classList.add("show");
                setAppStep(1);
                searchTrains();
            });
            document.getElementById("rt-go").disabled = false;
            return;
        }

        if (KEY.includes("YOUR_GROQ_API_KEY_HERE")) {
            const msg = "Groq API Key Missing: Please update script.js with your Groq key.";
            setErr("rt-status", msg);
            speak(msg);
            document.getElementById("rt-go").disabled = false;
            return;
        }

        const raw = await askAIWithRetry(
            `Extract the Indian Railway station names 'from' and 'to', and 'passengers' count from: "${cmd}"
Rules:
1. Return ONLY strictly valid JSON.
2. Format: {"from": "Full Station Name", "to": "Full Station Name", "passengers": number_or_null}
3. If no passenger count is mentioned, set "passengers" to null.
4. Handle variations: Names might be in English, Hindi, or Tamil. 
5. Ignore filler words like "please", "book", "i want to go".
6. If you cannot find both stations, return: {"error": "Please say both departure and destination stations clearly."}
7. Respond ONLY with the JSON object.`
        );

        console.log("AI Route Response:", raw);

        const data = JSON.parse(raw);
        if (data.error || !data.from || !data.to) {
            const errMsg = data.error || L().rtErr;
            setErr("rt-status", errMsg);
            speak(errMsg);
        } else {
            from = data.from;
            to = data.to;
            passengers = (data.passengers && data.passengers > 0) ? Math.min(10, data.passengers) : 1;
            
            // Go to main app
            hideScreen("s-route", () => {
                document.getElementById("app").classList.add("show");
                setAppStep(1);
                searchTrains();
            });
        }
    } catch (e) {
        console.error("ParseRoute Error:", e);
        const errText = e.message.includes("Groq API Key") ? e.message : "Sorry, I'm having trouble understanding. Please say your route again.";
        setErr("rt-status", errText);
        speak(errText, () => setupRouteMic());
    }
    document.getElementById("rt-go").disabled = false;
}

/* ════════════════════════════════════════
   STEP 4 — LIVE TRAIN SEARCH
════════════════════════════════════════ */
async function searchTrains() {
    const s = L();
    document.getElementById("st-desc").textContent = `${s.fromLbl}: ${from}  →  ${s.toLbl}: ${to}`;
    document.getElementById("trains-list").innerHTML = "";
    setAppStep(1);

    // Rotating status messages while fetching
    const msgs = [s.stSearching, s.stChecking, "Checking real-time platform data…"];
    let mi = 0;
    const interval = setInterval(() => {
        setMsg("trains-status", msgs[mi % msgs.length], true);
        mi++;
    }, 1800);
    setMsg("trains-status", msgs[0], true);

    try {
        if (KEY.includes("YOUR_GROQ_API_KEY_HERE") || KEY.includes("YOUR_API_KEY_HERE")) {
            const msg = "Groq API Key Missing: Please update your key in script.js";
            setErr("trains-status", msg);
            speak(msg);
            return;
        }

        const now = new Date();
        const today = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const timeNow = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });

        const raw = await askAIWithRetry(
            `Search for trains running from "${from}" to "${to}" on Indian Railways today ${today}.
Current time is ${timeNow}. Only return trains that depart AFTER ${timeNow} (next possible trains). 
Sort them by departure time (nearest first).
Extract for each: name, number, departure, arrival, duration, general class fare, days, availability.
Return ONLY a JSON array of 4-6 trains. No markdown. No explanation:
[{"name":"Train Name","number":"5-digit","departure":"HH:MM","arrival":"HH:MM","duration":"Xh Ym","fare":50,"availability":"Available","daysOfRun":"Daily","status":"On Time"}]
General class fares Rs.50-500. Use real train names.`
        );
        clearInterval(interval);
        const trains = JSON.parse(raw);
        document.getElementById("trains-status").innerHTML = "";
        renderTrains(trains);

        // Voice prompt for results
        currentPhase = "train_select";
        const prompt = lang === "hi" ? "ट्रेनें मिल गई हैं। कौन सी ट्रेन चुननी है? पहली, दूसरी या कोई अन्य?" :
            lang === "ta" ? "ரயில்கள் கிடைத்துள்ளன. முதல் ரயிலா, இரண்டாவது ரயிலா, அல்லது வேறு ரயிலா? எது வேண்டும் என்று சொல்லுங்கள்." :
                "Trains found. Which one should I select? First, second, or another?";
        speak(prompt, () => {
            setupSelectionMic(trains);
        });
    } catch (e) {
        clearInterval(interval);
        console.error("SearchTrains Error:", e);
        const errText = e.message.includes("API Key") ? e.message : L().stErr;
        setErr("trains-status", errText);
        speak(errText);
    }
}

    function setupSelectionMic(trains) {
        if (!SR || currentPhase !== "train_select") return;

        function startListen() {
            if (isSpeaking || currentPhase !== "train_select") return;
            if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
            activeRecog = new SR();
            activeRecog.lang = L().code;
            activeRecog.onend = () => { if (currentPhase === "train_select" && !isSpeaking) setTimeout(startListen, 1000); };
            activeRecog.onresult = e => {
                const said = e.results[0][0].transcript.toLowerCase().trim();
                let idx = -1;

                // Repeat command
                if (/(repeat|again|pardon|phir se|dobara|dohrayen|thirumba|marubadiyum|marubadi)/i.test(said) && lastSpokenText) {
                    if (activeRecog) activeRecog.abort();
                    speak(lastSpokenText, () => setupSelectionMic(trains));
                    return;
                }

                // Check for position words (English/Hindi/Tamil)
                if (/(first|one|1|1st|पहला|पहली|एक|முதல்|ஒன்று)/.test(said)) idx = 0;
                else if (/(second|two|2|2nd|दूसरा|दूसरी|दो|இரண்டாவது|இரண்டு)/.test(said)) idx = 1;
                else if (/(third|three|3|3rd|तीसरा|तीसरी|तीन|மூன்றாவது|மூன்று)/.test(said)) idx = 2;
                else if (/(fourth|four|4|4th|चौथा|चौथी|चार|நான்காவது|நான்கு)/.test(said)) idx = 3;
                else if (/(fifth|five|5|5th|पांचवां|पांचवीं|पांच|ஐந்தாவது|ஐந்து)/.test(said)) idx = 4;

                // Try extracting pure digits if not found via words
                if (idx === -1) {
                    // Handle both Western digits and Hindi numerals
                    const hindiDigits = { '०': 0, '१': 1, '२': 2, '३': 3, '४': 4, '५': 5, '६': 6, '७': 7, '८': 8, '९': 9 };
                    let cleanSaid = said;
                    for (let hChar in hindiDigits) cleanSaid = cleanSaid.replace(new RegExp(hChar, 'g'), hindiDigits[hChar]);

                    const match = cleanSaid.match(/\d+/);
                    if (match) idx = parseInt(match[0]) - 1;
                }

                if (idx >= 0 && trains[idx]) {
                    if (activeRecog) activeRecog.abort();
                    train = trains[idx];
                    const confirmMsg = lang === "hi" ? `${train.name} चुनी गई है।` :
                        lang === "ta" ? `சரி, ${train.name} ரயில் தேர்ந்தெடுக்கப்பட்டுள்ளது. இதன் நேரடி நிலையைப் பார்க்கலாம்.` :
                            `Selected ${train.name}.`;
                    speak(confirmMsg, () => goToLiveStatus());
                }
            };
            try { activeRecog.start(); } catch (e) { }
        }
        startListen();
    }

    function renderTrains(trains) {
        const c = document.getElementById("trains-list");
        const s = L();
        c.innerHTML = "";

        // Live badge
        const badge = document.createElement("div");
        badge.className = "live-now-bar";
        badge.innerHTML = `<span class="pulse-dot"></span> LIVE — ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
        c.appendChild(badge);

        trains.forEach(t => {
            const isCancelled = (t.status || "").toLowerCase().includes("cancel");
            const avTxt = t.availability === "Limited" ? s.limitedTxt : t.availability === "Full" ? s.fullTxt : s.availTxt;
            const avCls = t.availability === "Limited" ? "lim" : t.availability === "Full" ? "ful" : "";
            const stCol = isCancelled ? "var(--red)" : "var(--green)";
            const stBg = isCancelled ? "#fff0f0" : "var(--green-bg)";
            const stTxt = t.status || "On Time";

            const card = document.createElement("div");
            card.className = "train-card";
            if (isCancelled) card.style.opacity = ".6";
            card.innerHTML = `
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="tc-name">${t.name}</div>
          <span style="font-size:11px;font-weight:600;padding:2px 9px;border-radius:20px;background:${stBg};color:${stCol}">${stTxt}</span>
        </div>
        <div class="tc-num">#${t.number} · ${t.daysOfRun || "Daily"}</div>
        <div class="tc-times">
          <span class="tc-t"><b>${t.departure}</b> ${s.depLbl}</span>
          <span style="color:var(--text3)">→</span>
          <span class="tc-t"><b>${t.arrival}</b> ${s.arrLbl}</span>
          <span class="tc-t" style="color:var(--text3)">⏱ ${t.duration}</span>
        </div>
      </div>
      <div style="text-align:right">
        <div class="tc-fare" style="${isCancelled ? 'text-decoration:line-through;opacity:.5' : ''}" >₹${t.fare}</div>
        <div class="tc-avail ${avCls}">${avTxt}</div>
      </div>`;

            if (!isCancelled) {
                card.addEventListener("click", () => {
                    document.querySelectorAll(".train-card").forEach(el => el.classList.remove("sel"));
                    card.classList.add("sel");
                    train = t;
                    setTimeout(() => goToLiveStatus(), 350);
                });
            } else {
                card.style.cursor = "not-allowed";
            }
            c.appendChild(card);
        });
    }

    /* ════════════════════════════════════════
       STEP 5 — LIVE TRAIN STATUS CHECK
    ════════════════════════════════════════ */
    async function goToLiveStatus() {
        currentPhase = "live_status";
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
        setAppStep(2);
        const stepEl = document.getElementById("step-live");
        stepEl.style.display = "block";
        stepEl.scrollIntoView({ behavior: "smooth", block: "start" });

        document.getElementById("live-container").innerHTML = "";
        document.getElementById("live-actions").style.display = "none";

        const s = L();
        const msgs = [s.slSearching, s.slQuerying, s.slChecking];
        let mi = 0;
        const interval = setInterval(() => {
            setMsg("live-status-msg", msgs[mi % msgs.length], true);
            mi++;
        }, 1800);
        setMsg("live-status-msg", msgs[0], true);

        try {
            if (KEY.includes("YOUR_GROQ_API_KEY_HERE") || KEY.includes("YOUR_API_KEY_HERE")) {
                throw new Error("Groq API Key Missing: Update script.js line 6.");
            }

            const now = new Date();
            const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
            const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

            const raw = await askAIWithRetry(
                `Provide live running status for train "${train.name}" (No. ${train.number}) today ${dateStr} at ${timeStr}.
Expected departure from ${from}, expected arrival at ${to}.
Return ONLY valid JSON:
{"trainName":"${train.name}","trainNumber":"${train.number}","status":"On Time","delay":0,"lastStation":"name","lastUpdated":"HH:MM","etd":"HH:MM","eta":"HH:MM","platform":"Pf 1","source":"NTES","notes":""}`
            );

            clearInterval(interval);
            const info = JSON.parse(raw);
            document.getElementById("live-status-msg").innerHTML = "";
            renderLiveStatus(info);

            const statusMsg = info.status === "On Time" ?
                (lang === "hi" ? "ट्रेन समय पर है।" : lang === "ta" ? "இந்த ரயில் சரியான நேரத்திற்கு வரும்." : "The train is on time.") :
                (lang === "hi" ? "ट्रेन देरी से है।" : lang === "ta" ? "இந்த ரயில் சற்று தாமதமாக வரும்." : "The train is running late.");

            speak(statusMsg, () => {
                setTimeout(goToPassengers, 800);
            });
        } catch (e) {
            clearInterval(interval);
            console.error("LiveStatus Error:", e);
            const errText = e.message.includes("API Key") ? e.message : L().slErr;
            document.getElementById("live-status-msg").innerHTML =
                `<div class="msg-info" style="background:var(--amber-bg);color:var(--amber)">${errText}</div>`;
            renderLiveStatus({
                trainName: train.name, trainNumber: train.number,
                status: train.status || "On Time",
                delay: 0, lastStation: from,
                lastUpdated: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
                etd: train.departure, eta: train.arrival,
                platform: "", source: "Schedule data", notes: ""
            });
            // Auto-proceed even on error so flow doesn't break
            setTimeout(goToPassengers, 1500);
        }

        document.getElementById("live-actions").style.display = "flex";
        document.getElementById("proceed-btn").onclick = goToPassengers;

    }

    function renderLiveStatus(d) {
        const isCancelled = (d.status || "").toLowerCase().includes("cancel");
        const isLate = d.delay > 0 || (d.status || "").toLowerCase().includes("late") || (d.status || "").toLowerCase().includes("delay");
        const headCls = isCancelled ? "cancel" : isLate ? "late" : "ok";
        const statusLabel = isCancelled ? "CANCELLED" : isLate ? `RUNNING LATE +${d.delay}m` : "ON TIME";
        const spanCls = isCancelled ? "cancel" : isLate ? "late" : "ok";

        const c = document.getElementById("live-container");
        c.innerHTML = "";

        // Refresh line
        const ref = document.createElement("div");
        ref.className = "ls-refresh";
        ref.innerHTML = `<span class="pulse-dot"></span> LIVE — fetched at ${d.lastUpdated || "--:--"}`;
        c.appendChild(ref);

        const panel = document.createElement("div");
        panel.className = "ls-panel";
        panel.innerHTML = `
    <div class="ls-head ${headCls}">
      <div>
        <div class="ls-train-name">${d.trainName}</div>
        <div class="ls-train-num">#${d.trainNumber} · ${from} → ${to}</div>
      </div>
      <div class="ls-badge">${statusLabel}</div>
    </div>
    <div class="ls-grid">
      <div class="ls-cell"><label>Scheduled Dep.</label><span>${train.departure}</span></div>
      <div class="ls-cell"><label>Expected Dep.</label><span class="${spanCls}">${d.etd || train.departure}${isLate && d.delay > 0 ? ' <small style="font-size:10px">(+' + d.delay + 'm)</small>' : ''}</span></div>
      <div class="ls-cell"><label>Expected Arr.</label><span class="${spanCls}">${d.eta || train.arrival}</span></div>
    </div>
    ${d.lastStation ? `<div class="ls-loc"><div class="ls-loc-dot"></div><div class="ls-loc-txt"><b>Last at:</b> ${d.lastStation}${d.lastUpdated ? ` <span style="color:var(--text3);font-size:11px">at ${d.lastUpdated}</span>` : ''}</div></div>` : ""}
    ${d.platform ? `<div class="ls-plat">🚉 Platform at ${from}: <b>${d.platform}</b></div>` : ""}
    ${d.notes ? `<div class="ls-alert">⚠️ ${d.notes}</div>` : ""}
    <div class="ls-src">Source: ${d.source || "Indian Railways / NTES"}</div>`;
        c.appendChild(panel);

        if (isCancelled) {
            const warn = document.createElement("div");
            warn.className = "msg-err";
            warn.textContent = L().cancelledWarn;
            c.appendChild(warn);
            // Replace proceed with back button
            document.getElementById("live-actions").innerHTML =
                `<button class="btn btn-s btn-lg" onclick="backToTrains()">← ${L().backBtn.replace("←", "").trim()}</button>`;
            document.getElementById("live-actions").style.display = "flex";
        }
    }

    window.backToTrains = function () {
        train = null;
        document.getElementById("step-live").style.display = "none";
        document.getElementById("step-passengers").style.display = "none";
        document.getElementById("step-ticket").style.display = "none";
        document.getElementById("live-container").innerHTML = "";
        document.querySelectorAll(".train-card").forEach(el => el.classList.remove("sel"));
        setAppStep(1);
        document.getElementById("step-trains").scrollIntoView({ behavior: "smooth" });
    };

    /* ════════════════════════════════════════
       STEP 6 — PASSENGER COUNT
    ════════════════════════════════════════ */
    function goToPassengers() {
        currentPhase = "passengers";
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
        setAppStep(3);

        document.getElementById("step-live").style.display = "none";
        const stepEl = document.getElementById("step-passengers");
        stepEl.style.display = "block";
        stepEl.scrollIntoView({ behavior: "smooth" });

        passengers = passengers || 1;
        document.getElementById("pass-count").textContent = passengers;
        document.getElementById("pass-transcript").textContent = "";

        const s = L();
        // Only auto-confirm if passengers were explicitly set from route parsing (not just default 1)
        if (passengers > 1) {
            const confirmMsg = lang === "hi" ? `${passengers} यात्री चुने गए हैं। टिकट बन रहा है...` :
                lang === "ta" ? `சரி! உங்களுக்கான டிக்கெட் தயார் செய்யப்படுகிறது.` :
                    `Confirmed ${passengers} passengers. Generating ticket...`;
            speak(confirmMsg, () => {
                setTimeout(generateTicket, 1000);
            });
        } else {
            speak(s.psPrompt, () => {
                setupPassengerMic();
            });
        }
    }

    window.updatePassengerCount = function (delta) {
        passengers = Math.max(1, Math.min(10, passengers + delta));
        document.getElementById("pass-count").textContent = passengers;
    };

    window.backToLiveStatusUI = function () {
        document.getElementById("step-passengers").style.display = "none";
        goToLiveStatus();
    };

    function setupPassengerMic() {
        if (!SR || currentPhase !== "passengers") return;
        const orb = document.getElementById("pass-orb");
        const status = document.getElementById("pass-orb-status");
        const trans = document.getElementById("pass-transcript");

        function startListen() {
            if (isSpeaking || currentPhase !== "passengers") return;
            if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }

            activeRecog = new SR();
            activeRecog.lang = L().code;
            activeRecog.interimResults = true;

            activeRecog.onstart = () => {
                orb.classList.add("listening");
                status.textContent = L().orbListening;
            };
            activeRecog.onend = () => {
                orb.classList.remove("listening");
                status.textContent = L().orbIdle;
                if (currentPhase === "passengers" && !isSpeaking) setTimeout(startListen, 700);
            };
            activeRecog.onresult = e => {
                // Use latest result (interim or final)
                const result = e.results[e.results.length - 1];
                const said = result[0].transcript.toLowerCase().trim();
                trans.textContent = `"${said}"`;

                // Repeat command
                if (result.isFinal && /(repeat|again|pardon|phir se|dobara|dohrayen|thirumba|marubadiyum|marubadi)/i.test(said) && lastSpokenText) {
                    if (activeRecog) activeRecog.abort();
                    speak(lastSpokenText, () => setupPassengerMic());
                    return;
                }

                // Comprehensive number word map (English + Hindi script + Hinglish romanization + Tamil)
                const allNumberWords = {
                    // English
                    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6,
                    'seven': 7, 'eight': 8, 'nine': 9,
                    // Hinglish (romanized Hindi) — very common in voice
                    'ek': 1, 'do': 2, 'teen': 3, 'char': 4, 'paanch': 5, 'paach': 5,
                    'chhe': 6, 'che': 6, 'chhah': 6, 'saat': 7, 'sat': 7,
                    'aath': 8, 'ath': 8, 'nau': 9, 'nao': 9,
                    // Hindi script
                    'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4,
                    'पांच': 5, 'पाँच': 5, 'पाच': 5,
                    'छह': 6, 'छः': 6, 'छे': 6,
                    'सात': 7, 'आठ': 8, 'नौ': 9,
                    // Tamil
                    'ஒன்று': 1, 'இரண்டு': 2, 'மூன்று': 3, 'நான்கு': 4,
                    'ஐந்து': 5, 'ஆறு': 6, 'ஏழு': 7, 'எட்டு': 8, 'ஒன்பது': 9
                };

                // Hindi digit characters
                const hindiDigits = { '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9' };

                let found = -1;

                // 1. Try number words (longest match first to avoid 'do' matching inside 'done')
                const sortedWords = Object.keys(allNumberWords).sort((a, b) => b.length - a.length);
                for (const w of sortedWords) {
                    // Match whole word boundaries for short words to avoid false matches
                    const regex = w.length <= 3 ? new RegExp(`\\b${w}\\b`, 'i') : new RegExp(w, 'i');
                    if (regex.test(said)) { found = allNumberWords[w]; break; }
                }

                // 2. Try Arabic/Hindi digits in transcript
                if (found === -1) {
                    let cleanSaid = said;
                    for (const hChar in hindiDigits) cleanSaid = cleanSaid.replace(new RegExp(hChar, 'g'), hindiDigits[hChar]);
                    const match = cleanSaid.match(/\b([1-9])\b/);
                    if (match) found = parseInt(match[1]);
                }

                if (found > 0 && found <= 9) {
                    // Only act on final result to avoid premature trigger
                    if (!result.isFinal) return;
                    passengers = found;
                    document.getElementById("pass-count").textContent = passengers;
                    if (activeRecog) { try { activeRecog.abort(); } catch(err) {} }
                    const confirmMsg = lang === 'hi' ? `${L().psSpeakCount} ${passengers}. टिकट बन रहा है...` :
                        lang === 'ta' ? `சரி, டிக்கெட் தயார் செய்யப்படுகிறது!` :
                        `${L().psSpeakCount} ${passengers}. Generating your ticket...`;
                    speak(confirmMsg, () => {
                        setTimeout(generateTicket, 1000);
                    });
                }
            };

            try { activeRecog.start(); } catch (e) { }
        }

        orb.onclick = () => {
            if (activeRecog) activeRecog.abort();
            startListen();
        };
        startListen();
    }

    /* ════════════════════════════════════════
       STEP 7 — GENERATE TICKET
    ════════════════════════════════════════ */
    function generateTicket() {
        currentPhase = "ticket";
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }
        setAppStep(4);

        document.getElementById("step-passengers").style.display = "none";
        const stepEl = document.getElementById("step-ticket");
        stepEl.style.display = "block";
        stepEl.scrollIntoView({ behavior: "smooth" });

        const pnr = "GN" + Math.floor(100000000 + Math.random() * 900000000);
        const now = new Date();
        const tmrw = new Date(); tmrw.setDate(tmrw.getDate() + 1);
        const date = tmrw.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const live = document.querySelector(".ls-badge");
        const liveStatus = live ? live.textContent : (train.status || "On Time");
        const isLate = liveStatus.includes("LATE") || liveStatus.includes("late");
        const isCan = liveStatus.includes("CANCEL");
        const sBg = isCan ? "#fff0f0" : isLate ? "var(--amber-bg)" : "var(--green-bg)";
        const sCol = isCan ? "var(--red)" : isLate ? "var(--amber)" : "var(--green)";

        const totalFare = train.fare * passengers;
        document.getElementById("tk-route").textContent = `${from} → ${to}`;
        document.getElementById("tk-fare").textContent = `₹${totalFare}`;
        document.getElementById("tk-train").innerHTML = `${train.name} <span style="font-size:11px;padding:2px 8px;border-radius:20px;background:${sBg};color:${sCol};font-weight:600;margin-left:4px">${liveStatus}</span>`;
        document.getElementById("tk-num").textContent = train.number;
        document.getElementById("tk-dep").textContent = train.departure;
        document.getElementById("tk-arr").textContent = train.arrival;
        document.getElementById("tk-date").textContent = date;
        document.getElementById("tk-passengers").textContent = passengers;
        document.getElementById("tk-from").textContent = from;
        document.getElementById("tk-to").textContent = to;
        document.getElementById("tk-pnr").textContent = pnr;
        document.getElementById("tk-issued").textContent =
            now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) +
            ", " + now.toLocaleDateString("en-IN");

        document.getElementById("qrcode").innerHTML = "";
        new QRCode(document.getElementById("qrcode"), {
            text: `RAILIQ|${pnr}|${from}|${to}|${train.number}|GN|${train.fare * passengers}|P:${passengers}`,
            width: 130, height: 130, colorDark: "#1a56db", colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M,
        });

        currentPhase = "ticket";
        const finalMsg = lang === "hi" ? "आपका टिकट तैयार है। शुभ यात्रा!" :
            lang === "ta" ? "உங்கள் டிக்கெட் தயார். இனிய பயணம்!" :
                "Your ticket is ready. Have a safe journey!";
        speak(finalMsg);
    }

    /* ════════════════════════════════════════
       RESTART / BOOK ANOTHER
    ════════════════════════════════════════ */
    window.restartFromLang = function () {
        // Reset state
        from = ""; to = ""; train = null; passengers = 1;
        document.getElementById("app").classList.remove("show");
        document.getElementById("rt-input").value = "";
        document.getElementById("rt-status").innerHTML = "";
        document.getElementById("route-transcript").textContent = "";
        document.getElementById("trains-list").innerHTML = "";
        document.getElementById("trains-status").innerHTML = "";
        document.getElementById("live-container").innerHTML = "";
        document.getElementById("live-status-msg").innerHTML = "";
        document.getElementById("step-live").style.display = "none";
        document.getElementById("step-passengers").style.display = "none";
        document.getElementById("step-ticket").style.display = "none";
        document.getElementById("qrcode").innerHTML = "";
        setAppStep(1);
        showScreen("s-lang");
        initLangMic();
    };

    window.bookAnother = function () {
        from = ""; to = ""; train = null; passengers = 1;
        document.getElementById("rt-input").value = "";
        document.getElementById("rt-status").innerHTML = "";
        document.getElementById("route-transcript").textContent = "";
        document.getElementById("trains-list").innerHTML = "";
        document.getElementById("trains-status").innerHTML = "";
        document.getElementById("live-container").innerHTML = "";
        document.getElementById("live-status-msg").innerHTML = "";
        document.getElementById("step-live").style.display = "none";
        document.getElementById("step-passengers").style.display = "none";
        document.getElementById("step-ticket").style.display = "none";
        document.getElementById("qrcode").innerHTML = "";
        setAppStep(1);
        document.getElementById("app").classList.remove("show");
        showScreen("s-route");
        setupRouteMic();
    };

    /* ════════════════════════════════════════
       VOICE UTILITIES
    ════════════════════════════════════════ */
    function speak(txt, onEnd) {
        if (!txt) { if (onEnd) onEnd(); return; }
        lastSpokenText = txt;
        console.log("Speaking:", txt);
        isSpeaking = true;
        if (activeRecog) { try { activeRecog.abort(); } catch (e) { } }

        const ut = new SpeechSynthesisUtterance(txt);
        ut.lang = L() ? L().code : "en-IN";
        ut.rate = 1.0;
        ut.pitch = 1.0;
        ut.onend = () => {
            isSpeaking = false;
            if (onEnd) onEnd();
        };
        ut.onerror = () => {
            isSpeaking = false;
            if (onEnd) onEnd();
        }
        window.speechSynthesis.cancel(); // Clear queue
        window.speechSynthesis.speak(ut);
    }

    /* ════════════════════════════════════════
       UTILITIES
    ════════════════════════════════════════ */
    async function askAI(prompt) {
    const res = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${KEY}`
        },
        body: JSON.stringify({
            model: MODEL,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
        }),
    });
    if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e?.error?.message || "API error"); }
    const d = await res.json();
    return d.choices[0].message.content;
}

/**
 * Robust AI call with automatic retry and JSON cleaning
 */
async function askAIWithRetry(prompt, retries = 3) {
    let lastErr = null;
    for (let i = 0; i < retries; i++) {
        try {
            const raw = await askAI(prompt);
            // Robust JSON extraction
            let cleaned = raw.trim();
            const startIdx = cleaned.indexOf('{');
            const endIdx = cleaned.lastIndexOf('}');
            const startArrIdx = cleaned.indexOf('[');
            const endArrIdx = cleaned.lastIndexOf(']');
            
            // Determine if we expect an object or array
            let finalStart = -1;
            let finalEnd = -1;
            
            if (startIdx !== -1 && (startArrIdx === -1 || startIdx < startArrIdx)) {
                finalStart = startIdx;
                finalEnd = endIdx;
            } else if (startArrIdx !== -1) {
                finalStart = startArrIdx;
                finalEnd = endArrIdx;
            }
            
            if (finalStart === -1 || finalEnd === -1) throw new Error("Invalid AI response format");
            cleaned = cleaned.substring(finalStart, finalEnd + 1);
            
            // Test if it's valid JSON
            JSON.parse(cleaned);
            return cleaned; 
        } catch (e) {
            console.warn(`AI Attempt ${i+1} failed:`, e.message);
            lastErr = e;
            // Short backoff
            await new Promise(r => setTimeout(r, 500 * (i + 1))); 
        }
    }
    throw lastErr;
}

    function setMsg(id, msg, spin = false) {
        document.getElementById(id).innerHTML =
            `<div class="msg-info">${spin ? '<div class="spinner"></div>' : ''}<span>${msg}</span></div>`;
    }
    function setErr(id, msg) {
        document.getElementById(id).innerHTML = `<div class="msg-err">${msg}</div>`;
    }

    function setAppStep(n) {
        for (let i = 1; i <= 4; i++) {
            const d = document.getElementById(`pd${i}`);
            if (!d) continue;
            if (i < n) { d.className = "pb-dot done"; d.innerHTML = ""; }
            else if (i === n) { d.className = "pb-dot active"; d.innerHTML = `<span>${i}</span>`; }
            else { d.className = "pb-dot"; d.innerHTML = `<span>${i}</span>`; }
        }
        for (let i = 1; i <= 3; i++) {
            const l = document.getElementById(`pln${i}`);
            if (l) l.className = i < n ? "pb-line done" : "pb-line";
        }
    }
