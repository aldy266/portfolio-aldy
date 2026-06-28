// =============================
// DASHBOARD ADMIN
// =============================

document.addEventListener("DOMContentLoaded", function () {

    // =============================
    // Animasi Card Saat Halaman Dibuka
    // =============================

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 150);

    });


    // =============================
    // Efek Hover Card
    // =============================

    cards.forEach(card => {

        card.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-10px) scale(1.02)";
        });

        card.addEventListener("mouseleave", function () {
            this.style.transform = "translateY(0) scale(1)";
        });

    });


    // =============================
    // Menampilkan Waktu Sekarang
    // =============================

    const topbar = document.querySelector(".topbar");

    if (topbar) {

        const waktu = document.createElement("p");

        waktu.style.marginTop = "10px";
        waktu.style.fontSize = "14px";
        waktu.style.color = "#64748b";

        topbar.appendChild(waktu);

        function updateWaktu() {

            const sekarang = new Date();

            const opsi = {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            };

            waktu.textContent =
                "🕒 " +
                sekarang.toLocaleDateString("id-ID", opsi);

        }

        updateWaktu();

        setInterval(updateWaktu, 1000);

    }


    // =============================
    // Efek Klik Tombol Kelola
    // =============================

    const buttons = document.querySelectorAll(".card a");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            this.innerHTML = "Membuka...";

        });

    });

});