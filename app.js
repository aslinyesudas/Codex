// --- CONFIGURATION ---
// REPLACE THESE WITH YOUR ACTUAL PROJECT KEYS FROM SUPABASE
const SUPABASE_URL = 'https://zyhdkxjvsdtwdrqporxd.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5aGRreGp2c2R0d2RycXBvcnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyMDg5ODYsImV4cCI6MjA4Nzc4NDk4Nn0.iHDscPuVNTr0yxbjILlKGsDXjrLJUYvLaa3zVr9gT_k';

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// --- DOM ELEMENTS ---
const sosBtn = document.getElementById('sos-btn');
const mainUI = document.getElementById('main-ui');
const successScreen = document.getElementById('success-screen');

// --- AUDIO ---
const ringtone = new Audio('https://www.soundjay.com/phone/sounds/telephone-ring-03a.mp3');

// --- SOS FUNCTIONALITY ---
sosBtn.addEventListener('click', () => {
    // 1. Immediate visual feedback to user
    sosBtn.disabled = true;
    sosBtn.innerText = "Locating...";

    // 2. Check if browser supports Geolocation
    if (!navigator.geolocation) {
        alert("Geolocation not supported by your browser.");
        resetSosButton();
        return;
    }

    // 3. Request user location
    navigator.geolocation.getCurrentPosition(
        sendDataToSupabase, // Success function
        handleGpsError      // Error function
    );
});

// --- HELPER FUNCTIONS ---
async function sendDataToSupabase(position) {
    const { latitude, longitude } = position.coords;

    // 4. Send data to Supabase
    const { data, error } = await _supabase
        .from('sos_alerts')
        .insert([{ 
            latitude: latitude, 
            longitude: longitude 
        }]);

    if (error) {
        console.error("Supabase Insert Error:", error);
        alert("Database Error. Please call 911.");
        resetSosButton();
    } else {
        // 5. Show Success Screen
        console.log("Data inserted:", data);
        mainUI.classList.add('hidden');
        successScreen.classList.remove('hidden');
    }
}

function handleGpsError(error) {
    console.error("GPS Error:", error);
    alert("Location access denied. Please enable GPS to use this feature.");
    resetSosButton();
}

function resetSosButton() {
    sosBtn.disabled = false;
    sosBtn.innerText = "SOS";
}

// --- FAKE CALL FUNCTIONALITY ---
document.getElementById('fake-call-trigger').addEventListener('click', () => {
    // 3-second delay to simulate a real incoming call
    setTimeout(() => {
        document.getElementById('incoming-call').classList.remove('hidden');
        ringtone.loop = true;
        ringtone.play();
    }, 3000);
});

function closeCall() {
    ringtone.pause();
    ringtone.currentTime = 0;
    document.getElementById('incoming-call').classList.add('hidden');
}