// Navigation functionality
function navigateTo(page) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.style.display = 'none'); // hide all

    const target = document.getElementById(page);
    if (target) target.style.display = 'block'; // show current

    // Update nav links, close mobile menu, scroll to top, update hash
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`.nav-link[data-page="${page}"]`);
    if (activeLink) activeLink.classList.add('active');

    const navLinksContainer = document.getElementById('navLinks');
    if (navLinksContainer) navLinksContainer.classList.remove('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    window.location.hash = page;

    if (page === 'cars') loadCars();
}


// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
});

// Handle nav link clicks
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.getAttribute('data-page');
        navigateTo(page);
    });
});

// Handle initial page load
window.addEventListener('DOMContentLoaded', function() {
    const hash = window.location.hash.substring(1);
    if (hash) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }

    // Initialize calculator
    initCalculator();

    // Initialize contact form
    initContactForm();
});

// Cars data
let carsData = JSON.parse(localStorage.getItem('carsData')) || [{
        id: 1,
        name: '2024 Luxury Sedan',
        type: 'Sedan',
        price: 45999,
        year: 2024,
        mileage: '5,000',
        transmission: 'Automatic',
        fuelType: 'Gas',
        image: 'https://images.unsplash.com/photo-1749566710664-2190fe0e2281?w=400',
        condition: 'New',
    },
    {
        id: 2,
        name: '2023 Sports Coupe',
        type: 'Coupe',
        price: 62999,
        year: 2023,
        mileage: '12,000',
        transmission: 'Manual',
        fuelType: 'Gas',
        image: 'https://images.unsplash.com/photo-1653047256226-5abbfa82f1d7?w=400',
        condition: 'Certified Pre-Owned',
    },
    {
        id: 3,
        name: '2024 Family SUV',
        type: 'SUV',
        price: 52999,
        year: 2024,
        mileage: '8,500',
        transmission: 'Automatic',
        fuelType: 'Gas',
        image: 'https://images.unsplash.com/photo-1758217209786-95458c5d30a7?w=400',
        condition: 'New',
    },
    {
        id: 4,
        name: '2024 Electric Vehicle',
        type: 'Sedan',
        price: 55999,
        year: 2024,
        mileage: '2,000',
        transmission: 'Automatic',
        fuelType: 'Electric',
        image: 'https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?w=400',
        condition: 'New',
    },
    {
        id: 5,
        name: '2023 Compact Sedan',
        type: 'Sedan',
        price: 28999,
        year: 2023,
        mileage: '15,000',
        transmission: 'Automatic',
        fuelType: 'Gas',
        image: 'https://images.unsplash.com/photo-1749566710664-2190fe0e2281?w=400',
        condition: 'Used',
    },
    {
        id: 6,
        name: '2024 Luxury SUV',
        type: 'SUV',
        price: 72999,
        year: 2024,
        mileage: '3,000',
        transmission: 'Automatic',
        fuelType: 'Hybrid',
        image: 'https://images.unsplash.com/photo-1758217209786-95458c5d30a7?w=400',
        condition: 'New',
    },
];

function saveCarsToStorage() {
    localStorage.setItem('carsData', JSON.stringify(carsData));
}


// ----- Car Details Modal -----------------------
// ----- Car Details Modal -----------------------
function openCarModal(car) {
    document.getElementById('modalTitle').innerText = car.name;
    document.getElementById('modalYear').innerText = "Year: " + car.year;
    document.getElementById('modalPrice').innerText = "Price: $" + car.price.toLocaleString();
    document.getElementById('modalMiles').innerText = "Mileage: " + car.mileage;
    document.getElementById('modalTransmission').innerText = "Transmission: " + car.transmission;

    const modalImages = document.querySelector('.modal-images');
    modalImages.innerHTML = `<img src="${car.image}" alt="${car.name}" style="width:100%; border-radius:8px;">`;

    document.getElementById('carModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('carModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('carModal');
    if (event.target === modal) modal.style.display = "none";
};

// ---------------- Render Cars ----------------
function renderCars() {
    const grid = document.getElementById('carsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    carsData.forEach(car => {
        const card = document.createElement('div');
        card.className = 'card car-card';
        card.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="card-body">
                <div class="car-header">
                    <div>
                        <h3>${car.name}</h3>
                        <p class="text-muted">${car.year}</p>
                    </div>
                    <span class="price">$${car.price.toLocaleString()}</span>
                </div>
                <div class="car-details">
                    <span>${car.mileage}</span>
                    <span>${car.transmission}</span>
                </div>
                <button class="btn btn-primary btn-block view-btn">View Details</button>
            </div>
        `;
        grid.appendChild(card);

        // Add click listener for View button
        card.querySelector('.view-btn').addEventListener('click', () => openCarModal(car));
    });
}



// Load and filter cars
function loadCars() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;

    const filteredCars = carsData.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(searchTerm) ||
            car.type.toLowerCase().includes(searchTerm);
        const matchesType = typeFilter === 'all' || car.type === typeFilter;
        const matchesPrice = priceFilter === 'all' ||
            (priceFilter === 'under30k' && car.price < 30000) ||
            (priceFilter === '30k-50k' && car.price >= 30000 && car.price <= 50000) ||
            (priceFilter === 'over50k' && car.price > 50000);

        return matchesSearch && matchesType && matchesPrice;
    });

    const carsGrid = document.getElementById('carsGrid');
    const noCarsMessage = document.getElementById('noCarsMessage');
    const filterResults = document.getElementById('filterResults');

    if (filteredCars.length === 0) {
        carsGrid.style.display = 'none';
        noCarsMessage.style.display = 'block';
        filterResults.textContent = `Showing 0 of ${carsData.length} vehicles`;
    } else {
        carsGrid.style.display = 'grid';
        noCarsMessage.style.display = 'none';
        filterResults.textContent = `Showing ${filteredCars.length} of ${carsData.length} vehicles`;

        carsGrid.innerHTML = filteredCars.map((car, index) => `
      <div class="card car-card">
        <div style="position: relative;">
          <img src="${car.image}" alt="${car.name}">
          <span class="badge" style="position: absolute; top: 1rem; left: 1rem;">${car.condition}</span>
          ${car.fuelType === 'Electric'
            ? '<span class="badge" style="background-color: #16a34a; position: absolute; top: 1rem; right: 1rem;">Electric</span>'
            : car.fuelType === 'Hybrid'
            ? '<span class="badge" style="background-color: #059669; position: absolute; top: 1rem; right: 1rem;">Hybrid</span>'
            : ''}
        </div>
        <div class="card-body">
          <div class="car-header">
            <div>
              <h3>${car.name}</h3>
              <p class="text-muted">${car.year} • ${car.type}</p>
            </div>
            <span class="price">$${car.price.toLocaleString()}</span>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.875rem; color: #64748b; margin-bottom: 1rem;">
            <div><span style="color: #94a3b8;">Mileage:</span> ${car.mileage}</div>
            <div><span style="color: #94a3b8;">Transmission:</span> ${car.transmission}</div>
            <div style="grid-column: 1 / -1;"><span style="color: #94a3b8;">Fuel:</span> ${car.fuelType}</div>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-primary view-btn" style="flex:1;" data-index="${index}">View Details</button>
            <button class="btn btn-outline" style="flex: 1;">Test Drive</button>
          </div>
        </div>
      </div>
    `).join('');

        // ✅ Attach event listeners only once after rendering
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                const index = e.target.getAttribute('data-index');
                openCarModal(filteredCars[index]);
            });
        });
        // ✅ NEW — link Test Drive button to Contact page
        document.querySelectorAll('.btn-outline').forEach(btn => {
            btn.addEventListener('click', () => {
                navigateTo('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }
}


// Clear filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('typeFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    loadCars();
}

// Add event listeners for filters
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const typeFilter = document.getElementById('typeFilter');
    const priceFilter = document.getElementById('priceFilter');

    if (searchInput) {
        searchInput.addEventListener('input', loadCars);
    }
    if (typeFilter) {
        typeFilter.addEventListener('change', loadCars);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', loadCars);
    }
});

// Finance Calculator
function initCalculator() {
    const loanAmountSlider = document.getElementById('loanAmount');
    const loanAmountInput = document.getElementById('loanAmountInput');
    const downPaymentSlider = document.getElementById('downPayment');
    const downPaymentInput = document.getElementById('downPaymentInput');
    const interestRateSlider = document.getElementById('interestRate');
    const interestRateInput = document.getElementById('interestRateInput');
    const loanTermSlider = document.getElementById('loanTerm');

    if (!loanAmountSlider) return;

    function calculatePayment() {
        const loanAmount = parseFloat(loanAmountInput.value);
        const downPayment = parseFloat(downPaymentInput.value);
        const interestRate = parseFloat(interestRateInput.value);
        const loanTerm = parseFloat(document.getElementById('loanTerm').value);

        const principal = loanAmount - downPayment;
        const monthlyRate = interestRate / 100 / 12;
        const numberOfPayments = loanTerm;

        let monthlyPayment = 0;
        if (monthlyRate > 0) {
            monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
                (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        } else {
            monthlyPayment = principal / numberOfPayments;
        }

        const totalPayment = monthlyPayment * loanTerm;
        const totalInterest = totalPayment - principal;

        // Update displays
        document.getElementById('loanAmountDisplay').textContent = '$' + loanAmount.toLocaleString();
        document.getElementById('downPaymentDisplay').textContent = '$' + downPayment.toLocaleString();
        document.getElementById('interestRateDisplay').textContent = interestRate.toFixed(2) + '%';
        document.getElementById('loanTermDisplay').textContent = loanTerm + ' months';

        document.getElementById('monthlyPayment').textContent = '$' + monthlyPayment.toFixed(2);
        document.getElementById('loanAmountResult').textContent = '$' + principal.toLocaleString();
        document.getElementById('totalInterest').textContent = '$' + totalInterest.toFixed(2);
        document.getElementById('totalPayment').textContent = '$' + totalPayment.toFixed(2);
    }

    // Sync sliders with inputs
    loanAmountSlider.addEventListener('input', function() {
        loanAmountInput.value = this.value;
        calculatePayment();
    });

    loanAmountInput.addEventListener('input', function() {
        loanAmountSlider.value = this.value;
        calculatePayment();
    });

    downPaymentSlider.addEventListener('input', function() {
        downPaymentInput.value = this.value;
        calculatePayment();
    });

    downPaymentInput.addEventListener('input', function() {
        downPaymentSlider.value = this.value;
        calculatePayment();
    });

    interestRateSlider.addEventListener('input', function() {
        interestRateInput.value = this.value;
        calculatePayment();
    });

    interestRateInput.addEventListener('input', function() {
        interestRateSlider.value = this.value;
        calculatePayment();
    });

    loanTermSlider.addEventListener('input', function() {
        calculatePayment();
    });

    // Initial calculation
    calculatePayment();
}

// Set loan term
function setLoanTerm(months) {
    const loanTermSlider = document.getElementById('loanTerm');
    if (loanTermSlider) {
        loanTermSlider.value = months;

        // Update button styles
        const buttons = document.querySelectorAll('.term-buttons .btn');
        buttons.forEach(btn => {
            btn.classList.remove('btn-primary');
        });
        event.target.classList.add('btn-primary');

        // Trigger calculation
        const event = new Event('input');
        loanTermSlider.dispatchEvent(event);
    }
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const department = document.getElementById('department').value;
            const message = document.getElementById('message').value;

            // Show success message (in a real app, this would send to a server)
            alert('Message sent successfully! We\'ll get back to you soon.');

            // Reset form
            contactForm.reset();
        });
    }
}
// --- Admin Credentials ---

const ADMIN_CREDENTIALS = {
    username: "owner",
    password: "1234"
};

// --- Show or hide Admin button ---
function updateAdminButton() {
    const adminNavBtn = document.getElementById("adminNavBtn");
    const isAdmin = localStorage.getItem("isAdmin");
    if (adminNavBtn) {
        adminNavBtn.style.display = (isAdmin === "true") ? "block" : "none";
    }
}

// --- Check Admin Login on page load ---
function checkAdminLogin() {
    const isAdmin = localStorage.getItem("isAdmin");
    updateAdminButton();
    if (isAdmin === "true") {
        // Logged in – show admin panel directly
        navigateTo("adminPanel");
        loadAdminCars();
    } else {
        // Not logged in – hide panel
        document.getElementById("adminPanel").style.display = "none";
    }
}

// --- Admin Login Form ---
const adminLoginForm = document.getElementById("loginForm");
if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const user = document.getElementById("adminUsername").value.trim();
        const pass = document.getElementById("adminPassword").value.trim();
        const message = document.getElementById("loginMessage");

        if (user === ADMIN_CREDENTIALS.username && pass === ADMIN_CREDENTIALS.password) {
            localStorage.setItem("isAdmin", "true");
            message.style.color = "green";
            message.textContent = "Login successful!";
            updateAdminButton();
            navigateTo("adminPanel");
            loadAdminCars();
        } else {
            message.style.color = "red";
            message.textContent = "Incorrect username or password!";
        }
    });
}

// --- Admin Logout ---
function adminLogout() {
    localStorage.removeItem("isAdmin");
    updateAdminButton();
    alert("Logged out successfully!");
    navigateTo("home");
}




// --- Add/Edit Car Form ---
const addCarForm = document.getElementById("addCarForm");
const addCarBtn = document.getElementById("addCarBtn");

if (addCarForm) {
    addCarForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const id = document.getElementById("carId").value;
        const newCar = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById("carName").value,
            type: document.getElementById("carType").value,
            price: parseFloat(document.getElementById("carPrice").value),
            year: parseInt(document.getElementById("carYear").value),
            mileage: document.getElementById("carMileage").value,
            transmission: document.getElementById("carTransmission").value,
            fuelType: document.getElementById("carFuel").value,
            image: document.getElementById("carImage").value,
            condition: document.getElementById("carCondition").value
        };

        if (id) {
            // Editing existing car
            const index = carsData.findIndex(c => c.id === parseInt(id));
            carsData[index] = newCar;
            alert("Car updated successfully!");
        } else {
            // Adding new car
            carsData.push(newCar);
            alert("Car added successfully!");
        }

        // ✅ Save to localStorage
        saveCarsToStorage();

        // Refresh lists
        loadAdminCars();
        loadCars();


        // Reset form
        addCarForm.reset();
        document.getElementById("carId").value = "";
        addCarBtn.textContent = "Add Car";
    });
}

// --- Load Cars in Admin Panel ---
function loadAdminCars() {
    const adminCarsList = document.getElementById("adminCarsList");
    if (!adminCarsList) return;

    adminCarsList.innerHTML = carsData.map(car => `
        <div class="admin-car">
            <span>${car.name} - $${car.price}</span>
            <button onclick="editCar(${car.id})">Edit</button>
            <button onclick="deleteCar(${car.id})">Delete</button>
        </div>
    `).join('');
}

// --- Edit Car ---
function editCar(id) {
    const car = carsData.find(c => c.id === id);
    if (!car) return;

    document.getElementById("carId").value = car.id;
    document.getElementById("carName").value = car.name;
    document.getElementById("carType").value = car.type;
    document.getElementById("carPrice").value = car.price;
    document.getElementById("carYear").value = car.year;
    document.getElementById("carMileage").value = car.mileage;
    document.getElementById("carTransmission").value = car.transmission;
    document.getElementById("carFuel").value = car.fuelType;
    document.getElementById("carImage").value = car.image;
    document.getElementById("carCondition").value = car.condition;

    // Fix: get the button element properly
    const addCarBtn = document.getElementById("addCarBtn");
    if (addCarBtn) addCarBtn.textContent = "Update Car";

    navigateTo("adminPanel");
}


// --- Delete Car ---
function deleteCar(id) {
    if (!confirm("Are you sure you want to delete this car?")) return;

    const index = carsData.findIndex(c => c.id === id);
    if (index > -1) {
        carsData.splice(index, 1);

        // ✅ Save changes
        saveCarsToStorage();

        loadAdminCars();
        loadCars();
        alert("Car deleted!");
    }
}

// --- Secret Owner Access ---
window.addEventListener("keydown", function(e) {
    // Press Ctrl + Shift + A to show Admin button
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        const adminBtn = document.getElementById("adminNavBtn");
        if (adminBtn) {
            adminBtn.style.display = "inline-block";
            alert("🔓 Admin access enabled!");
        }
    }
});




// --- Run on page load ---
window.addEventListener('DOMContentLoaded', () => {
    checkAdminLogin();
});



// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    const hash = window.location.hash.substring(1) || 'home';
    navigateTo(hash);
});
// Attach modal listeners for hardcoded Home page featured cars
document.querySelectorAll('#home .view-btn').forEach(btn => {
    const carId = parseInt(btn.dataset.id);
    const car = carsData.find(c => c.id === carId);
    if (car) {
        btn.addEventListener('click', () => openCarModal(car));
    }
});