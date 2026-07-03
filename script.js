// ================= BOOKING FORM =================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const booking = {
            ticketNo: "TK" + Date.now(),
            name: document.getElementById("name").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            mobile: document.getElementById("mobile").value,
            bookingType: document.getElementById("bookingType").value,
            visitDate: document.getElementById("visitDate").value,
            timeSlot: document.getElementById("timeSlot").value,
            persons: document.getElementById("persons").value
        };

        // Save latest booking
        localStorage.setItem("booking", JSON.stringify(booking));

        // Save all bookings (ADMIN)
        let allBookings = JSON.parse(localStorage.getItem("allBookings")) || [];
        allBookings.push(booking);
        localStorage.setItem("allBookings", JSON.stringify(allBookings));

        // Go to ticket page
        window.location.href = "ticket.html";

    });

}


// ================= IMAGE SLIDER =================

const slider = document.getElementById("slider");

if (slider) {

    const images = [
        "images/banner1.jpg",
        "images/banner2.jpg",
        "images/banner3.jpg",
        "images/banner4.jpg"
    ];

    let current = 0;

    setInterval(() => {

        current = (current + 1) % images.length;
        slider.src = images[current];

    }, 3000);

}


// ================= MOBILE MENU =================

function toggleMenu() {

    const menu = document.getElementById("mobileMenu");

    if (menu) {
        menu.classList.toggle("show");
    }

}
function toggleMenu() {
    document.getElementById("mobileMenu").classList.toggle("show");
}