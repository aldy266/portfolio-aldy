// =====================================
// EXPERIENCES.JS
// =====================================

function editExperience(
    id,
    posisi,
    perusahaan,
    durasi,
    deskripsi
){

    document.getElementById("edit-form").style.display = "block";

    document.getElementById("edit_posisi").value = posisi;
    document.getElementById("edit_perusahaan").value = perusahaan;
    document.getElementById("edit_durasi").value = durasi;
    document.getElementById("edit_deskripsi").value = deskripsi;

    document.getElementById("formEdit").action =
        "/experiences/edit/" + id;

    document.getElementById("edit-form")
        .scrollIntoView({
            behavior: "smooth"
        });
}

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // Animasi tabel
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
    // Konfirmasi hapus
    // =====================================

    const deleteButtons = document.querySelectorAll(".btn-delete");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function(e){

            const konfirmasi = confirm(
                "Yakin ingin menghapus data experience ini?"
            );

            if(!konfirmasi){
                e.preventDefault();
            }

        });

    });


    // =====================================
    // Validasi Durasi
    // =====================================

    const durasi = document.querySelector(
        'input[name="durasi"]'
    );

    if(durasi){

        durasi.addEventListener("blur", function(){

            if(this.value.length < 4){

                alert(
                    "Durasi terlalu pendek."
                );

                this.focus();
            }

        });

    }


    // =====================================
    // Efek Form
    // =====================================

    const form = document.querySelector("form");

    if(form){

        form.addEventListener("submit", function(){

            alert("Experience berhasil disimpan.");

        });

    }

    console.log("Experiences page loaded.");

});