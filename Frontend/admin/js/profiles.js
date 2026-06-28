// =====================================
// PROFILE.JS
// =====================================

// =====================================
// EDIT PROFILE
// =====================================

function editProfile(
    id,
    nama,
    profesi,
    bio,
    email,
    telepon
){

    document.getElementById(
        "editProfileCard"
    ).style.display = "block";

    document.getElementById(
        "editProfileForm"
    ).action = "/profiles/edit/" + id;

    document.getElementById(
        "edit_nama"
    ).value = nama;

    document.getElementById(
        "edit_profesi"
    ).value = profesi;

    document.getElementById(
        "edit_bio"
    ).value = bio;

    document.getElementById(
        "edit_email"
    ).value = email;

    document.getElementById(
        "edit_telepon"
    ).value = telepon;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// =====================================
// SAAT HALAMAN DIMUAT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // Animasi tabel
    const rows = document.querySelectorAll("tbody tr");

    rows.forEach((row, index) => {

        row.style.opacity = "0";
        row.style.transform = "translateY(15px)";

        setTimeout(() => {

            row.style.transition = "all .3s ease";
            row.style.opacity = "1";
            row.style.transform = "translateY(0)";

        }, index * 80);

    });


    // Konfirmasi hapus
    const deleteButtons = document.querySelectorAll(".btn-delete");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function(e) {

            if (!confirm("Yakin ingin menghapus profile ini?")) {
                e.preventDefault();
            }

        });

    });


    // Hover tombol
    const buttons = document.querySelectorAll(
        ".btn-edit, .btn-delete, .btn-add"
    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            button.style.transform = "translateY(-2px)";
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "translateY(0)";
        });

    });


    // Total data
    const totalData =
        document.querySelectorAll("tbody tr").length;

    console.log(
        "Total Profile : " + totalData
    );

});