function handleDemoSubmit(event) {
  event.preventDefault();
  alert(
    "Ini hanya demo form untuk presentasi.\n\n" +
      "Di versi produksi, data order akan dikirim ke WhatsApp atau sistem backend NGADADAK Laundry."
  );
}

function scrollToOrder() {
  var section = document.getElementById("order");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Set tahun otomatis di footer
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


