//Select QR Type
function selectQR(type) {
  localStorage.setItem("qrType", type);
  window.location.href = "qr-page.html";
}

let qrCode;

window.onload = function () {
  const page = window.location.pathname.split("/").pop();
  if (page === "qr-page.html") setupQRPage();
};

//Setup QR Page UI
function setupQRPage() {
  const type = localStorage.getItem("qrType");
  const title = document.getElementById("qrTitle");
  const extra = document.getElementById("extraOption");

  const typeTitles = {
    normal: "Normal QR Code",
    animated: "Animated QR Code",
    image: "QR Code with Logo",
    moving: "Floating QR Code"
  };

  title.innerText = typeTitles[type] || "Generate Your QR";

  if (type === "normal") {
    extra.innerHTML = `<label>Pick Color:</label> 
      <input type="color" id="colorPicker" value="#0d6efd">`;
  } else if (type === "image") {
    extra.innerHTML = `<label>Upload Image:</label> 
      <input type="file" id="imageUpload" accept="image/*">`;
  } else {
    extra.innerHTML = "";
  }
}

//Generate QR
function generateQR() {
  const link = document.getElementById("qrInput").value.trim();
  const type = localStorage.getItem("qrType");
  const container = document.getElementById("qrContainer");
  const actions = document.getElementById("qrActions");

  if (!link) return alert("Please enter a link first!");
  container.innerHTML = "";

  //Base QR options
  const options = {
    width: 230,
    height: 230,
    data: link,
    dotsOptions: { color: "#0d6efd", type: "rounded" },
    backgroundOptions: { color: "#fff" },
  };

  //Type-specific customization
  if (type === "normal") {
    const color = document.getElementById("colorPicker")?.value || "#0d6efd";
    options.dotsOptions.color = color;

  } else if (type === "animated") {
    options.dotsOptions.color = "#0d6efd";
    container.classList.add("animated-qr");

  } else if (type === "image") {
    const imgFile = document.getElementById("imageUpload")?.files[0];
    if (imgFile) options.image = URL.createObjectURL(imgFile);

  } else if (type === "moving") {
    container.classList.add("moving-qr");
  }

  //Create & show QR
  qrCode = new QRCodeStyling(options);
  qrCode.append(container);

  actions.classList.remove("d-none");
}

//Download-QR
function downloadQR() {
  qrCode.download({ name: "MyQR", extension: "png" });
}

//Share-QR
function shareQR() {
  qrCode.getRawData("png").then((blob) => {
    const file = new File([blob], "qr.png", { type: "image/png" });
    if (navigator.share) {
      navigator.share({
        files: [file],
        title: "My QR Code",
        text: "Check out my generated QR code!",
      });
    } else {
      alert("Sharing not supported on this browser.");
    }
  });
}
