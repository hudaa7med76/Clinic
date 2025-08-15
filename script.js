let queue = [];
window.addEventListener("DOMContentLoaded", function () {
  document.getElementById("styleform").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const phone = document.getElementById("phone").value;
    const location = document.getElementById("location").value;
    const type = document.getElementById("type").value;
    const patient = { name, age, phone, location, type };
    queue.push(patient);
    const position = queue.length - 1;
    let message = `Hi ${name}, there are ${position} patients ahead of you.`;
    if (position === 1) {
      message += " Your turn is coming soon!";
    } else if (position === 0) {
      message = `Hi ${name}, it's your turn now! Please proceed.`;
    }
    alert(message);
    document.getElementById("styleform").reset();
  });
  getLocationAndFill();
});
function getLocationAndFill() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const locationInput = document.getElementById("location");
        locationInput.value = `Lat: ${lat}, Lon: ${lon}`;
      },
      function (error) {
        alert("Unable to get location. Please enter it manually.");
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
}
function showmessage() {
  alert("You'll be contacted soon.");
}
