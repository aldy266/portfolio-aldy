// =====================================
// SKILLS.JS
// =====================================

function editSkill(
    id,
    nama_skill
){

    document.getElementById(
        "editSkillCard"
    ).style.display = "block";

    document.getElementById(
        "editSkillForm"
    ).action = "/skills/edit/" + id;

    document.getElementById(
        "edit_nama_skill"
    ).value = nama_skill;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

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
    // Konfirmasi hapus skill
    // =====================================

    const deleteButtons = document.querySelectorAll(".btn-delete");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            const konfirmasi = confirm(
                "Yakin ingin menghapus skill ini?"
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
        ".btn-edit, .btn-delete, .btn-add"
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
    // Validasi Level Skill (0 - 100)
    // Untuk form tambah/edit
    // =====================================

    const levelInput = document.querySelector(
        'input[name="level"]'
    );

    if (levelInput) {

        levelInput.addEventListener("input", function () {

            let nilai = parseInt(this.value);

            if (nilai > 100) {

                alert("Level skill maksimal 100%");
                this.value = 100;

            }

            if (nilai < 0) {

                this.value = 0;

            }

        });

    }


    // =====================================
    // Pesan di console
    // =====================================

    console.log("Halaman Skills berhasil dimuat.");

});
