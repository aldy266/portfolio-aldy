// =====================================
// PROJECTS.JS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // Animasi tabel saat halaman dibuka
    // =====================================

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach((row, index) => {

        row.style.opacity = "0";
        row.style.transform = "translateY(20px)";

        setTimeout(() => {

            row.style.transition = "all .4s ease";
            row.style.opacity = "1";
            row.style.transform = "translateY(0)";

        }, index * 100);

    });


    // =====================================
    // Konfirmasi hapus project
    // =====================================

    const deleteButtons = document.querySelectorAll(".btn-delete");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            const konfirmasi = confirm(
                "Yakin ingin menghapus project ini?"
            );

            if (!konfirmasi) {
                e.preventDefault();
            }

        });

    });


    // =====================================
    // Efek hover tombol
    // =====================================

    const buttons = document.querySelectorAll(
        ".btn-edit, .btn-delete, .btn-add, .btn-view"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-3px)";

        });

        button.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    });


    // =====================================
    // Validasi URL Project
    // Untuk form tambah/edit
    // =====================================

    const linkInput = document.querySelector(
        'input[name="link"]'
    );

    if (linkInput) {

        linkInput.addEventListener("blur", function () {

            const url = this.value.trim();

            if (url !== "") {

                const pola =
                    /^(https?:\/\/)/i;

                if (!pola.test(url)) {

                    alert(
                        "Link project harus diawali dengan http:// atau https://"
                    );

                    this.focus();
                }

            }

        });

    }


    // =====================================
    // Membuka link project di tab baru
    // =====================================

    const viewButtons = document.querySelectorAll(".btn-view");

    viewButtons.forEach(button => {

        button.setAttribute("target", "_blank");

    });


    // =====================================
    // Pesan Console
    // =====================================

    console.log("Halaman Projects berhasil dimuat.");

});