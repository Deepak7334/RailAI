const HUB_CITIES = {
    'Andhra Pradesh': 'Visakhapatnam',
    'Arunachal Pradesh': 'Itanagar',
    'Assam': 'Guwahati',
    'Bihar': 'Patna',
    'Chhattisgarh': 'Raipur',
    'Goa': 'Panaji',
    'Gujarat': 'Ahmedabad',
    'Haryana': 'Gurugram',
    'Himachal Pradesh': 'Shimla',
    'Jharkhand': 'Ranchi',
    'Karnataka': 'Bangalore',
    'Kerala': 'Kochi',
    'Madhya Pradesh': 'Bhopal',
    'Maharashtra': 'Mumbai',
    'Manipur': 'Imphal',
    'Meghalaya': 'Shillong',
    'Mizoram': 'Aizawl',
    'Nagaland': 'Kohima',
    'Odisha': 'Bhubaneswar',
    'Punjab': 'Amritsar',
    'Rajasthan': 'Jaipur',
    'Sikkim': 'Gangtok',
    'Tamil Nadu': 'Chennai',
    'Telangana': 'Hyderabad',
    'Tripura': 'Agartala',
    'Uttar Pradesh': 'Lucknow',
    'Uttarakhand': 'Dehradun',
    'West Bengal': 'Kolkata',
    'Delhi': 'Delhi',
    'Jammu & Kashmir': 'Srinagar',
    'Ladakh': 'Leh',
    'Puducherry': 'Puducherry',
    // Native Script Hubs (Hindi)
    'दिल्ली': 'Delhi',
    'मुंबई': 'Mumbai',
    'चेन्नई': 'Chennai',
    'कोलकाता': 'Kolkata',
    'बेंगलुरु': 'Bangalore',
    'पटना': 'Patna',
    'लखनऊ': 'Lucknow',
    // Native Script Hubs (Tamil)
    'டெல்லி': 'Delhi',
    'மும்பை': 'Mumbai',
    'சென்னை': 'Chennai',
    'தூத்துக்குடி': 'Tuticorin',
    'பெங்களூரு': 'Bangalore'
};

// Common city aliases and common misspellings to handle voice errors
const CITY_ALIASES = {
    'chennaai': 'Chennai',
    'chenai': 'Chennai',
    'madras': 'Chennai',
    'bombay': 'Mumbai',
    'mumbay': 'Mumbai',
    'banglore': 'Bangalore',
    'bengaluru': 'Bangalore',
    'calcutta': 'Kolkata',
    'tuticorin': 'Tuticorin',
    'thoothukudi': 'Tuticorin',
    'tuti': 'Tuticorin',
    'benaras': 'Varanasi',
    'kashi': 'Varanasi',
    'gurgaon': 'Gurugram',
    // Native Script Aliases (Hindi)
    'बॉम्बे': 'Mumbai',
    'मद्रास': 'Chennai',
    'बनारस': 'Varanasi',
    'गुड़गांव': 'Gurugram',
    // Native Script Aliases (Tamil)
    'மெட்ராஸ்': 'Chennai',
    'தூத்துக்குடி': 'Tuticorin'
};

const CITIES = [...Object.values(HUB_CITIES), 'Tuticorin', 'Madurai', 'Coimbatore', 'Trichy', 'Varanasi', 'Kanpur', 'Pune', 'Surat', 'Nagpur'];
const STATES = Object.keys(HUB_CITIES);

// ═══════════════════════════════════════════
//  TRAIN DATABASE — spread across all hours
// ═══════════════════════════════════════════
const TRAIN_DATA = [
    { no: '12621', name: 'Tamil Nadu Express', from: 'Chennai', to: 'Delhi', stateFrom: 'Tamil Nadu', stateTo: 'Delhi', dep: '22:00', arr: '07:30', duration: '33h 30m', currentStatus: 'Approaching Nagpur (NGP)', delay: '15 mins', progress: 65, stops: ['Chennai', 'Vijayawada', 'Nagpur', 'Jhansi', 'Delhi'] },
    { no: '12951', name: 'Mumbai Rajdhani', from: 'Mumbai', to: 'Delhi', stateFrom: 'Maharashtra', stateTo: 'Delhi', dep: '17:00', arr: '08:32', duration: '15h 32m', currentStatus: 'Departed Kota (KOTA)', delay: 'On Time', progress: 80, stops: ['Mumbai', 'Surat', 'Vadodara', 'Kota', 'Delhi'] },
    { no: '12101', name: 'Jnaneswari Exp', from: 'Mumbai', to: 'Kolkata', stateFrom: 'Maharashtra', stateTo: 'West Bengal', dep: '20:30', arr: '03:40', duration: '31h 10m', currentStatus: 'At Raipur (R)', delay: '45 mins', progress: 45, stops: ['Mumbai', 'Bhusaval', 'Nagpur', 'Raipur', 'Howrah'] },
    { no: '22625', name: 'SBC Double Decker', from: 'Chennai', to: 'Bangalore', stateFrom: 'Tamil Nadu', stateTo: 'Karnataka', dep: '07:25', arr: '13:10', duration: '5h 45m', currentStatus: 'Crossing Katpadi (KPD)', delay: '5 mins', progress: 30, stops: ['Chennai', 'Arakkonam', 'Katpadi', 'Bangalore'] },
    { no: '12693', name: 'Pearl City Express', from: 'Chennai', to: 'Tuticorin', stateFrom: 'Tamil Nadu', stateTo: 'Tamil Nadu', dep: '20:00', arr: '06:30', duration: '10h 30m', currentStatus: 'Approaching Madurai (MDU)', delay: 'On Time', progress: 75, stops: ['Chennai', 'Villupuram', 'Trichy', 'Madurai', 'Tuticorin'] }
];

// Universal Train Generator
function getUniversalTrain(start, end, sFrom, sTo) {
    const now = new Date();
    const curTime = now.getHours() * 60 + now.getMinutes();

    // Check if we have a hardcoded train first that is in the future
    const existing = TRAIN_DATA.filter(t => 
        (t.from.toLowerCase() === start.toLowerCase() && t.to.toLowerCase() === end.toLowerCase()) ||
        (t.stateFrom.toLowerCase() === sFrom.toLowerCase() && t.stateTo.toLowerCase() === sTo.toLowerCase())
    ).sort((a, b) => {
        const [ah, am] = a.dep.split(':').map(Number);
        const [bh, bm] = b.dep.split(':').map(Number);
        const aTotal = (ah * 60 + am);
        const bTotal = (bh * 60 + bm);
        return aTotal - bTotal;
    }).find(t => {
        const [h, m] = t.dep.split(':').map(Number);
        return (h * 60 + m) > curTime;
    });
    
    if (existing) return existing;

    // Generate a believable mock train if not found or all existing have passed
    const prefixes = ['12', '22', '11', '12', '13'];
    const suffixes = ['Express', 'Mail', 'Shatabdi', 'Superfast', 'Duronto'];
    const trainNo = prefixes[Math.floor(Math.random() * prefixes.length)] + Math.floor(Math.random() * 899 + 100);
    const trainName = start + " " + end + " " + suffixes[Math.floor(Math.random() * suffixes.length)];
    
    const delays = ['On Time', '10 mins', '25 mins', '5 mins', 'On Time'];
    const randomStatusIdx = Math.floor(Math.random() * 3);
    const statuses = [`Departed from nearby station`, `Scheduled to arrive soon`, `Running through hub area`];

    // Calculate a departure time in the next 1-4 hours
    const futureMinutes = curTime + 60 + Math.floor(Math.random() * 180);
    const depH = Math.floor((futureMinutes / 60) % 24);
    const depM = Math.floor(futureMinutes % 60);
    const arrMinutes = futureMinutes + 240 + Math.floor(Math.random() * 300); // 4-9 hours duration
    const arrH = Math.floor((arrMinutes / 60) % 24);
    const arrM = Math.floor(arrMinutes % 60);

    const depStr = `${String(depH).padStart(2, '0')}:${String(depM).padStart(2, '0')}`;
    const arrStr = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;
    const durationH = Math.floor((arrMinutes - futureMinutes) / 60);
    const durationM = (arrMinutes - futureMinutes) % 60;

    return {
        no: trainNo,
        name: trainName,
        from: start,
        to: end,
        stateFrom: sFrom,
        stateTo: sTo,
        dep: depStr,
        arr: arrStr,
        duration: `${durationH}h ${durationM}m`,
        currentStatus: statuses[randomStatusIdx],
        delay: delays[Math.floor(Math.random() * delays.length)],
        progress: 15 + Math.floor(Math.random() * 60),
        stops: [start, 'Intermediate Station', end]
    };
}
