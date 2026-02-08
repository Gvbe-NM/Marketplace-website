const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const phone = document.getElementById("Pnum").value.trim();
    const email = document.getElementById("Email").value.trim();
    const password = document.getElementById("Pass").value;
    const privacy = document.getElementById("privacy").checked;

    if (!fname || !lname || !phone || !email || !password || !privacy) {
        alert("Please complete all fields.");
        return;
    }

    if (phone.length !== 10) {
        alert("Phone number must be 10 digits.");
        return;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }

    alert(`Welcome ${fname}! Registration successful.`);
    form.reset();
});

const vehicles = [
    {
        name: "Toyota Supra MK5",
        year: 2022,
        price: "KES 7,800,000",
        image: "Images/Supra.jpg"
    },
    {
        name: "BMW M4 Competition",
        year: 2023,
        price: "KES 9,200,000",
        image: "Images/BMWm4.jpg"
    },
    {
        name: "Mercedes AMG C63",
        year: 2021,
        price: "KES 8,600,000",
        image: "Images/AMG.jpg"
    }
];

const vehicleList = document.getElementById("vehicle-list");

vehicles.forEach(vehicle => {
    const card = document.createElement("div");
    card.className = "vehicle-card";

    card.innerHTML = `
        <img src="${vehicle.image}" alt="${vehicle.name}">
        <h3>${vehicle.name}</h3>
        <p>Year: ${vehicle.year}</p>
        <p class="price">${vehicle.price}</p>
        <button>View Details</button>
    `;

    vehicleList.appendChild(card);
});



