// Tracking pengunjung virtual
let visitorCount = localStorage.getItem("sabuVisitors") || 0;
visitorCount++;
localStorage.setItem("sabuVisitors", visitorCount);
document.getElementById("visitor-count").textContent = `👥 Kamu adalah pengunjung ke-${visitorCount}`;

// Ambil data wisata dari JSON
fetch('wisata.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("wisata-list");
    data.forEach(wisata => {
      const card = document.createElement("div");
      card.className = "wisata-card";
      card.innerHTML = `
        <h3>${wisata.nama}</h3>
        <img src="${wisata.gambar}" alt="${wisata.nama}" width="300">
        <p>${wisata.deskripsi}</p>
        <button onclick="mainkan('${wisata.id}')">Mainkan</button>
      `;
      container.appendChild(card);
    });
  });

// Fungsi tombol mainkan
function mainkan(id) {
  alert("Kamu memilih: " + id + ". Petualangan dimulai!");
}

// Kuis budaya
function answer(choice) {
  const feedback = document.getElementById("feedback");
  if (choice === 1) {
    feedback.textContent = "✅ Benar! Tari Dho adalah tarian khas Sabu.";
  } else {
    feedback.textContent = "❌ Salah. Coba lagi!";
  }
}