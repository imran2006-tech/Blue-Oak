const properties = [
    {
        title: "Luxury Apartment",
        location: "HISAR",
        price: 5000000,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        details: "3 BHK luxury apartment."
    },
    {
        title: "Modern Villa",
        location: "GURGAON",
        price: 8500000,
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
        details: "Villa with garden and parking."
    },
    {
        title: "Budget Flat",
        location: "PANCHKULA",
        price: 3000000,
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
        details: "Affordable flat near IT park."
    },
    {
        title: "City Apartment",
        location: "HISAR",
        price: 4200000,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        details: "2 BHK city apartment."
    },
    {
        title: "Beachside Home",
        location: "GURGAON",
        price: 9000000,
        image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
        details: "Sea-facing property."
    },
    {
        title: "Studio Apartment",
        location: "PANCHKULA",
        price: 2500000,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        details: "Compact studio apartment."
    },
    {
        title: "Independent House",
        location: "HISAR",
        price: 7000000,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
        details: "Independent house with terrace."
    },
    {
        title: "Gated Community Flat",
        location: "GURGAON",
        price: 6000000,
        image: "https://images.unsplash.com/photo-1600566753151-384129cf4e3e",
        details: "Flat in gated society."
    },
    {
        title: "Penthouse",
        location: "PANCHKULA",
        price: 9500000,
        image: "https://images.unsplash.com/photo-1599423300746-b62533397364",
        details: "Luxury penthouse with city view."
    },
    {
        title: "Family Home",
        location: "HISAR",
        price: 5500000,
        image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1",
        details: "Perfect home for families."
    }
];

const container = document.getElementById("propertyContainer");
const locationFilter = document.getElementById("locationFilter");
const priceFilter = document.getElementById("priceFilter");

function displayProperties(list) {
    container.innerHTML = "";
    list.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="Property Image">
                <div class="card-content">
                    <h3>${p.title}</h3>
                    <p>${p.location}</p>
                    <p class="price">₹${p.price.toLocaleString()}</p>
                    <p>${p.details}</p>
                </div>
            </div>
        `;
    });
}

function filterProperties() {
    const loc = locationFilter.value;
    const price = priceFilter.value;

    const filtered = properties.filter(p =>
        (loc === "all" || p.location === loc) &&
        (!price || p.price <= price)
    );

    displayProperties(filtered);
}

locationFilter.addEventListener("change", filterProperties);
priceFilter.addEventListener("input", filterProperties);

// Initial load
displayProperties(properties);