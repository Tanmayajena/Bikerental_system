let selectedBike = "";
let pricePerDay = 0;

function selectBike(bike, price) {
    selectedBike = bike;
    pricePerDay = price;

    document.getElementById("bookingForm").style.display = "block";
    document.getElementById("bikeName").innerText = bike;
    document.getElementById("bikePrice").innerText = price;

    calculateTotal();
}

function calculateTotal() {
    let days = document.getElementById("days").value;
    let total = days * pricePerDay;
    document.getElementById("totalAmount").innerText = total;
}

function confirmBooking() {
    let name = document.getElementById("userName").value;
    let phone = document.getElementById("phone").value;
    let days = document.getElementById("days").value;
    let total = days * pricePerDay;

    if (name === "" || phone === "") {
        alert("Please fill all details");
        return;
    }

    document.getElementById("confirmation").innerHTML = `
        <h3>Booking Confirmed</h3>
        <p>Name: ${name}</p>
        <p>Phone: ${phone}</p>
        <p>Bike: ${selectedBike}</p>
        <p>Days: ${days}</p>
        <p>Total Amount: ₹${total}</p>
    `;

    document.getElementById("bookingForm").style.display = "none";
}
