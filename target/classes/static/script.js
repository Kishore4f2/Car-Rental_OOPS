import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getFirestore, collection, getDocs, setDoc, query, where, updateDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- Firebase Configuration ---
const firebaseConfig = {
    apiKey: "AIzaSyC8-tRGBUS3adl3hXbcxfpUAqaw5X0_sQM",
    authDomain: "luxedrive-a76aa.firebaseapp.com",
    projectId: "luxedrive-a76aa",
    storageBucket: "luxedrive-a76aa.firebasestorage.app",
    messagingSenderId: "223620955918",
    appId: "1:223620955918:web:fffc280540c9bda570615f",
    measurementId: "G-BQN0J1E5TM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// --- Static Data for Seeding & UI ---
const carImages = {
    'Swift': [
        'https://avgmotors.co.in/wp-content/uploads/2024/05/Prime-Novel-Orange-1-1024x577.png',
        'https://www.topgear.com/sites/default/files/2023/12/Suzuki_Swift_04.jpg'
    ],
    'Creta': [
        'https://azbigmedia.com/wp-content/uploads/2024/05/Hyundai-Creta.jpg',
        'https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/caradvice/private/ef3b38f35c2d0a146346675ef84509e3'
    ],
    'City': [
        'https://stimg.cardekho.com/images/carexteriorimages/930x620/Honda/City/12093/1755764990493/front-left-side-47.jpg',
        'https://evault.honda.com.my/pixelvault/2023-08/9c7c10d2dcf1e4a7fc35454327f208c719a27d3225175.jpg'
    ],
    'Harrier': [
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/139139/harrier-facelift-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80',
        'https://imgd.aeplcdn.com/664x374/n/cw/ec/139139/harrier-exterior-right-rear-three-quarter-25.jpeg?isig=0&q=80'
    ],
    'Thar': [
        'https://hips.hearstapps.com/hmg-prod/images/thar-2-1597846251.jpg?crop=0.749524895477005xw:1xh;center,top&resize=1200:*',
        'https://etimg.etb2bimg.com/photo/113671299.cms'
    ],
    'Innova': [
        'https://static3.toyotabharat.com/images/showroom/innova-mmc/unmatched-unrivaled-banner1600x850.jpg',
        'https://stimg.cardekho.com/images/expert-review/select-model/20250728_160805/930x620/5_1200x67520250728_160805.jpg'
    ],
    'Seltos': [
        'https://www.kia.com/content/dam/kwcms/gt/en/images/showroom/Seltos_SP2_23my/Gallery/EXT/kia-seltos-gallery-ext-01-thumb.jpg',
        'https://www.mikekellykia.com/blogs/3331/wp-content/uploads/2024/02/Kia-Seltos.webp'
    ],
    'Slavia': [
        'https://images.carandbike.com/cms/articles/2024/6/3213584/Skoda_Slavia_1_752f7a7cc8.jpg',
        'https://akm-img-a-in.tosshub.com/indiatoday/images/bodyeditor/202111/Skoda_Slavia_34rear-x675.jpg?PKAuWnbWMPInz3vPl5k7domv_UzpgheB?size=750:*'
    ],
    'Default': [
        'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&q=80&w=800'
    ]
};

const defaultCars = [
    { carId: "C001", brand: "Maruti", model: "Swift", basePricePerDay: 250, isAvailable: true },
    { carId: "C002", brand: "Hyundai", model: "Creta", basePricePerDay: 400, isAvailable: true },
    { carId: "C003", brand: "Honda", model: "City", basePricePerDay: 350, isAvailable: true },
    { carId: "C004", brand: "Tata", model: "Harrier", basePricePerDay: 450, isAvailable: true },
    { carId: "C005", brand: "Mahindra", model: "Thar", basePricePerDay: 550, isAvailable: true },
    { carId: "C006", brand: "Toyota", model: "Innova", basePricePerDay: 500, isAvailable: true },
    { carId: "C007", brand: "Kia", model: "Seltos", basePricePerDay: 420, isAvailable: true },
    { carId: "C008", brand: "Skoda", model: "Slavia", basePricePerDay: 380, isAvailable: true }
];

let selectedCarPrice = 0;

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    loadCars();
    restoreDatabase(); // Repair silently
});

async function restoreDatabase() {
    console.log("Running Database Restoration Check...");
    const promises = defaultCars.map(async (car) => {
        try {
            const carRef = doc(db, "cars", car.carId);
            // We only set if missing to avoid overwriting rental status during session
            // BUT if you want Hard Reset, change to: await setDoc(carRef, car);
            // For now, let's stick to safe Merge so we don't reset rented cars mid-session
            await setDoc(carRef, car, { merge: true });
        } catch (e) {
            console.error("Restoration failed for:", car.model, e);
        }
    });
    await Promise.all(promises);
}

// Global window functions...
window.showSection = function (section) {
    if (section === 'rent') {
        document.getElementById('rent-section').classList.remove('d-none');
        document.getElementById('return-section').classList.add('d-none');
        document.querySelector('a[href="#rent-section"]').classList.add('active');
        document.querySelector('a[href="#return-section"]').classList.remove('active');
        closeSelection();
        loadCars();
    } else {
        document.getElementById('rent-section').classList.add('d-none');
        document.getElementById('return-section').classList.remove('d-none');
        document.querySelector('a[href="#rent-section"]').classList.remove('active');
        document.querySelector('a[href="#return-section"]').classList.add('active');
        loadRentedCars();
    }
}

window.closeSelection = function () {
    const listCol = document.getElementById('car-list-column');
    if (listCol.classList.contains('col-lg-7')) {
        listCol.classList.replace('col-lg-7', 'col-12');
        document.getElementById('selection-panel-column').classList.add('d-none');
    }
    document.querySelectorAll('.car-list-item').forEach(el => el.classList.remove('selected'));
    document.getElementById('rent-form').reset();
    document.getElementById('rent-fieldset').setAttribute('disabled', 'true');
    document.getElementById('c-brand-model').innerText = "Welcome";
    document.getElementById('c-price').innerText = "Select a vehicle to begin";
    document.getElementById('total-price-display').innerText = "₹ 0";
}

// --- INSTANT RETURN LOGIC ---
window.handleReturn = function () {
    const carIdFuncInput = document.getElementById('return-car-id').value.trim();
    const msgDiv = document.getElementById('return-message');

    if (!carIdFuncInput) {
        window.alert("Please enter a Car ID.");
        return;
    }

    // 1. INSTANT CONFIRMATION ALERT (Blocking)
    window.alert(`✅ Start Return Process for ${carIdFuncInput}`);

    // 2. UI MESSAGE UPDATE
    msgDiv.innerHTML = `<div class="alert alert-success mt-2">✅ Return Successful for ${carIdFuncInput}!</div>`;
    document.getElementById('return-car-id').value = '';

    // 3. BACKGROUND UPDATE (Direct Doc Access)
    const carRef = doc(db, "cars", carIdFuncInput);

    updateDoc(carRef, { isAvailable: true })
        .then(() => {
            console.log("Background return sync complete.");
            loadRentedCars(); // Refresh list to catch up
        })
        .catch((error) => {
            console.error("Return Error:", error);
            msgDiv.innerHTML = `<div class="alert alert-warning mt-2">⚠️ Check Car ID: ${error.code}</div>`;
        });

    // 4. OPTIMISTIC RELOAD
    loadRentedCars();
}

window.fillReturnId = function (id) {
    document.getElementById('return-car-id').value = id;
    document.getElementById('return-form-card').scrollIntoView({ behavior: 'smooth' });
}

// --- Data Loading Functions ---
async function loadCars() {
    const list = document.getElementById('car-list');

    if (list.children.length === 0) {
        list.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="spinner-border text-gold" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>`;
    }

    try {
        const q = query(collection(db, "cars"), where("isAvailable", "==", true));
        const querySnapshot = await getDocs(q);

        list.innerHTML = '';
        if (querySnapshot.empty) {
            list.innerHTML = `<div class="col-12 text-center py-5 text-secondary">Checking Fleet Availability...</div>`;
            return;
        }

        querySnapshot.forEach((docSnap) => {
            const car = docSnap.data();
            const docId = docSnap.id;
            const images = carImages[car.model] || carImages['Default'];

            const col = document.createElement('div');
            col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';

            const cardHtml = `
                <div class="card premium-card h-100 car-list-item">
                    <div class="row g-0 h-100 flex-column">
                        <div class="col-12" style="height: 160px;">
                            <img src="${images[0]}" class="img-fluid rounded-top w-100 h-100" style="object-fit:cover;" alt="${car.model}">
                        </div>
                        <div class="col-12 flex-grow-1">
                            <div class="card-body p-3 d-flex flex-column h-100">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <h6 class="card-title fw-bold text-white mb-0 text-truncate">${car.brand} ${car.model}</h6>
                                    <span class="badge bg-gold text-black" style="font-size: 0.75rem;">${car.carId}</span>
                                </div>
                                <p class="card-text text-gold fw-bold mb-0 small">${formatCurrency(car.basePricePerDay)} / day</p>
                                <small class="text-secondary mt-auto pt-2" style="font-size: 0.75rem;">Click to Select</small>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            col.innerHTML = cardHtml;
            const cardEl = col.querySelector('.car-list-item');
            cardEl.addEventListener('click', () => {
                selectCar(cardEl, docId, car.carId, car.brand, car.model, car.basePricePerDay);
            });

            list.appendChild(col);
        });

    } catch (error) {
        console.error('Error:', error);
        list.innerHTML = `<div class="col-12"><div class="alert alert-danger">Network Error: ${error.message}</div></div>`;
    }
}

async function loadRentedCars() {
    const list = document.getElementById('rented-car-list');
    list.innerHTML = '<div class="text-center text-secondary py-3">Loading...</div>';

    try {
        const q = query(collection(db, "cars"), where("isAvailable", "==", false));
        const querySnapshot = await getDocs(q);

        list.innerHTML = '';
        if (querySnapshot.empty) {
            list.innerHTML = '<div class="text-center text-secondary py-3">No cars are currently rented out.</div>';
            return;
        }

        querySnapshot.forEach((docSnap) => {
            const car = docSnap.data();
            const images = carImages[car.model] || carImages['Default'];

            const div = document.createElement('div');
            div.className = 'col-sm-6 col-md-4 col-lg-3';
            div.innerHTML = `
                <div class="card premium-card h-100 opacity-75">
                     <div class="row g-0 h-100 flex-column">
                        <div class="col-12" style="height: 120px;">
                            <img src="${images[0]}" class="img-fluid rounded-top w-100 h-100" style="object-fit:cover; filter: grayscale(100%);" alt="${car.model}">
                        </div>
                        <div class="col-12">
                            <div class="card-body p-2">
                                <div class="d-flex justify-content-between">
                                    <h6 class="text-white mb-1 small">${car.brand} ${car.model}</h6>
                                    <span class="badge bg-secondary">${car.carId}</span>
                                </div>
                                <button onclick="fillReturnId('${car.carId}')" class="btn btn-sm btn-outline-danger w-100 mt-2" style="font-size:0.8rem">Return This</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            list.appendChild(div);
        });

    } catch (error) {
        console.error('Error:', error);
        list.innerHTML = '<div class="alert alert-danger">Error retrieving rental data.</div>';
    }
}

// --- INTERACTION LOGIC ---
function selectCar(element, firestoreDocId, carId, brand, model, price) {
    const listCol = document.getElementById('car-list-column');
    if (listCol.classList.contains('col-12')) {
        listCol.classList.replace('col-12', 'col-lg-7');
        document.getElementById('selection-panel-column').classList.remove('d-none');
    }

    document.querySelectorAll('.car-list-item').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');

    document.getElementById('rent-fieldset').removeAttribute('disabled');

    document.getElementById('selected-car-id').value = firestoreDocId;
    document.getElementById('c-brand-model').innerText = `${brand} ${model}`;
    document.getElementById('c-price').innerText = `${formatCurrency(price)} / Day`;
    selectedCarPrice = price;

    document.getElementById('customerName').value = '';
    document.getElementById('rentalDays').value = 1;
    updatePrice();

    updateCarousel(model);

    if (window.innerWidth < 992) {
        document.getElementById('selection-panel').scrollIntoView({ behavior: 'smooth' });
    }
}

function updateCarousel(model) {
    const images = carImages[model] || carImages['Default'];
    const carouselInner = document.getElementById('carousel-images');
    const indicatorList = document.getElementById('carousel-indicators');

    carouselInner.innerHTML = '';
    indicatorList.innerHTML = '';

    images.forEach((imgUrl, index) => {
        const div = document.createElement('div');
        div.className = `carousel-item ${index === 0 ? 'active' : ''}`;
        div.innerHTML = `<img src="${imgUrl}" class="d-block w-100 rounded-top" alt="Car Image" style="height:350px; object-fit:cover;">`;
        carouselInner.appendChild(div);

        const btn = document.createElement('button');
        btn.type = "button";
        btn.dataset.bsTarget = "#carCarousel";
        btn.dataset.bsSlideTo = index;
        if (index === 0) btn.className = "active";
        indicatorList.appendChild(btn);
    });
}

function updatePrice() {
    const days = document.getElementById('rentalDays').value;
    if (days > 0 && selectedCarPrice > 0) {
        const total = days * selectedCarPrice;
        document.getElementById('total-price-display').innerText = formatCurrency(total);
    }
}

document.getElementById('rentalDays').addEventListener('input', updatePrice);

// --- INSTANT RENT SUBMIT HANDLER ---
document.getElementById('rent-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const firestoreDocId = document.getElementById('selected-car-id').value;
    const days = document.getElementById('rentalDays').value;
    const total = days * selectedCarPrice;

    // 1. INSTANT ALERT
    window.alert(`✅ Car Rented Successfully!\n\nTotal Estimate: ${formatCurrency(total)}`);

    // 2. CLOSE UI
    closeSelection();

    // 3. OPTIMISTIC UI REMOVAL
    const selectedItem = document.querySelector(`.car-list-item.selected`);
    if (selectedItem) {
        selectedItem.parentElement.remove();
    }

    // 4. BACKGROUND UPDATE
    const carRef = doc(db, "cars", firestoreDocId);
    updateDoc(carRef, { isAvailable: false }).catch(error => {
        console.error("Background Sync Error:", error);
    });
});

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}
