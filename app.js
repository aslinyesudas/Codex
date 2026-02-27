const URL = 'YOUR_SUPABASE_URL';
const KEY = 'YOUR_SUPABASE_ANON_KEY';
const _supabase = supabase.createClient(URL, KEY);

const sosBtn = document.getElementById('sos-btn');
const mainUI = document.getElementById('main-ui');
const successScreen = document.getElementById('success-screen');

// 1. SOS ACTION
sosBtn.addEventListener('click', () => {
    sosBtn.innerText = "Locating...";
    
    // Get location from the browser
    navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;

        // Send to Supabase
        const { error } = await _supabase
            .from('sos_alerts')
            .insert([{ latitude, longitude }]);

        if (!error) {
            mainUI.classList.add('hidden');
            successScreen.classList.remove('hidden');
        } else {
            alert("Error sending SOS. Please call 911.");
        }
    }, (err) => {
        alert("Please enable location access for the demo!");
    });
});

// 2. FAKE CALL ACTION
document.getElementById('fake-call-trigger').addEventListener('click', () => {
    // Wait 3 seconds to "simulate" a delay
    setTimeout(() => {
        document.getElementById('incoming-call').classList.remove('hidden');
    }, 3000);
});

function closeCall() {
    document.getElementById('incoming-call').classList.add('hidden');
}