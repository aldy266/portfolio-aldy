// =========================
// REVEAL SECTION
// =========================

const sections = document.querySelectorAll("section");

function revealSections() {

    const trigger =
        window.innerHeight - 120;

    sections.forEach(section => {

        const top =
            section.getBoundingClientRect().top;

        if (top < trigger) {

            section.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();


// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar =
    document.querySelector(".navbar");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            navbar.style.padding =
                "15px 8%";

            navbar.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.08)";

        } else {

            navbar.style.padding =
                "20px 8%";

            navbar.style.boxShadow =
                "none";

        }

    }
);


// =========================
// SMOOTH SCROLL
// =========================

document
.querySelectorAll('.nav-links a')
.forEach(link => {

    link.addEventListener(
        'click',
        function(e){

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            target.scrollIntoView({
                behavior:"smooth"
            });

        }
    );

});


// =========================
// ACTIVE MENU
// =========================

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const top =
                section.offsetTop - 150;

            const height =
                section.offsetHeight;

            if (
                pageYOffset >= top
                &&
                pageYOffset < top + height
            ) {

                current =
                    section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute("href")
                === "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


// =========================
// COUNTER STATS
// =========================

const counters =
    document.querySelectorAll(
        ".stat-card h2"
    );

let counterStarted = false;

function startCounter() {

    if(counterStarted) return;

    const stats =
        document.querySelector(".stats");

    if(!stats) return;

    const top =
        stats.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

        counterStarted = true;

        counters.forEach(counter => {

            const target =
                Number(counter.innerText);

            let count = 0;

            const speed =
                Math.max(
                    1,
                    Math.ceil(target / 40)
                );

            const update = () => {

                count += speed;

                if(count >= target){

                    counter.innerText =
                        target;

                }else{

                    counter.innerText =
                        count;

                    requestAnimationFrame(
                        update
                    );

                }

            };

            update();

        });

    }

}

window.addEventListener(
    "scroll",
    startCounter
);

startCounter();


// =========================
// CARD HOVER EFFECT
// =========================

const cards =
document.querySelectorAll(
    ".project-card, .skill-card, .stat-card"
);

cards.forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-10px)";

        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0)";

        }
    );

});


// =========================
// SCROLL TO TOP BUTTON
// =========================

const topBtn =
document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.classList.add(
    "scroll-top"
);

document.body.appendChild(
    topBtn
);

window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 500){

            topBtn.classList.add(
                "show-top"
            );

        }else{

            topBtn.classList.remove(
                "show-top"
            );

        }

    }
);

topBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }
);

// =========================
// HAMBURGER MENU
// =========================

const hamburger =
document.querySelector(".hamburger");

const menu =
document.querySelector(".nav-links");

if(hamburger){

    hamburger.addEventListener("click",()=>{

        menu.classList.toggle("show");

    });

}