// =====================================
// PROJECTS.JS
// =====================================


// =====================================
// EDIT PROJECT
// =====================================

function editProject(
    id,
    nama_project,
    deskripsi,
    link_project
){

    document.getElementById("editProjectCard").style.display="block";

    document.getElementById("edit_nama_project").value=nama_project;

    document.getElementById("edit_deskripsi").value=deskripsi;

    document.getElementById("edit_link_project").value=link_project;

    document.getElementById("editProjectForm").action=
        "/projects/edit/"+id;

    document.getElementById("editProjectCard")
        .scrollIntoView({
            behavior:"smooth"
        });

}



// =====================================
// HALAMAN DIMUAT
// =====================================

document.addEventListener("DOMContentLoaded",()=>{


    // ==========================
    // Animasi tabel
    // ==========================

    const rows=document.querySelectorAll("tbody tr");

    rows.forEach((row,index)=>{

        row.style.opacity="0";
        row.style.transform="translateY(15px)";

        setTimeout(()=>{

            row.style.transition="all .3s ease";
            row.style.opacity="1";
            row.style.transform="translateY(0)";

        },index*80);

    });



    // ==========================
    // Konfirmasi hapus
    // ==========================

    document
    .querySelectorAll(".btn-delete")
    .forEach(btn=>{

        btn.addEventListener("click",function(e){

            if(!confirm("Yakin ingin menghapus project ini?")){

                e.preventDefault();

            }

        });

    });



    // ==========================
    // Hover Button
    // ==========================

    document
    .querySelectorAll(".btn-add,.btn-edit,.btn-delete,.btn-view")
    .forEach(btn=>{

        btn.addEventListener("mouseenter",()=>{

            btn.style.transform="translateY(-2px)";

        });

        btn.addEventListener("mouseleave",()=>{

            btn.style.transform="translateY(0)";

        });

    });



    // ==========================
    // Console
    // ==========================

    console.log("Projects Loaded");

});