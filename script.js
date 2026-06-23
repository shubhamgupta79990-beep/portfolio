/* ================= MOBILE MENU ================= */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    // Change icon

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    }

    else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});



/* ================= CLOSE MENU ON CLICK ================= */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.innerHTML = `<i class="fa-solid fa-bars"></i>`;

    });

});




/* ================= TYPING EFFECT ================= */

const typingText = document.querySelector(".typing-text");

const roles = [

    "Computer Science Student",

    "Web Developer",

    "Aspiring MBA",

    "Tech Enthusiast"

];

let roleIndex = 0;

let charIndex = 0;

let isDeleting = false;


function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingText.textContent = currentRole.substring(

            0,

            charIndex + 1

        );

        charIndex++;

    }

    else {

        typingText.textContent = currentRole.substring(

            0,

            charIndex - 1

        );

        charIndex--;

    }


    let speed = isDeleting ? 70 : 120;


    if (!isDeleting && charIndex === currentRole.length) {

        speed = 1500;

        isDeleting = true;

    }

    else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        roleIndex++;

        if (roleIndex === roles.length) {

            roleIndex = 0;

        }

    }


    setTimeout(typeEffect, speed);

}


typeEffect();




/* ================= SCROLL PROGRESS ================= */

const progressBar = document.querySelector(".scroll-progress");


window.addEventListener("scroll", () => {


    let scrollTop = document.documentElement.scrollTop;


    let scrollHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;


    let progress =

        (scrollTop / scrollHeight) * 100;


    progressBar.style.width = progress + "%";

});




/* ================= SCROLL REVEAL ================= */

const sections = document.querySelectorAll("section");


function revealSections() {


    const triggerBottom =

        window.innerHeight * 0.85;


    sections.forEach(section => {


        const sectionTop =

            section.getBoundingClientRect().top;


        if (sectionTop < triggerBottom) {

            section.classList.add("show");

        }

    });

}


window.addEventListener(

    "scroll",

    revealSections

);


revealSections();





/* ================= ACTIVE NAV LINK ================= */

const navLinks = document.querySelectorAll(".navbar a");


window.addEventListener("scroll", () => {


    let current = "";


    sections.forEach(section => {


        const sectionTop = section.offsetTop - 150;


        const sectionHeight = section.offsetHeight;


        if (

            pageYOffset >= sectionTop &&

            pageYOffset < sectionTop + sectionHeight

        ) {

            current = section.getAttribute("id");

        }

    });



    navLinks.forEach(link => {


        link.classList.remove("active");


        if (

            link.getAttribute("href") ===

            "#" + current

        ) {

            link.classList.add("active");

        }

    });

});





/* ================= CONTACT FORM ================= */

const form = document.getElementById("contactForm");

const successMsg = document.querySelector(".success-msg");


form.addEventListener("submit", (e) => {


    e.preventDefault();


    const name =

        document.getElementById("name").value.trim();


    const email =

        document.getElementById("email").value.trim();


    const subject =

        document.getElementById("subject").value.trim();


    const message =

        document.getElementById("message").value.trim();



    if (

        name === "" ||

        email === "" ||

        subject === "" ||

        message === ""

    ) {

        successMsg.style.color = "#ef4444";

        successMsg.textContent =

            "Please fill all fields.";

        return;

    }



    const emailPattern =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {


        successMsg.style.color = "#ef4444";


        successMsg.textContent =

            "Please enter a valid email.";

        return;

    }



    successMsg.style.color = "#22c55e";


    successMsg.textContent =

        "Message sent successfully!";


    form.reset();


});





/* ================= IMAGE GLOW EFFECT ================= */

const profileImage =

document.querySelector(".home-img img");


profileImage.addEventListener(

    "mousemove",

    (e) => {


        profileImage.style.boxShadow =

        `0 0 60px rgba(124,58,237,.8)`;


    }

);


profileImage.addEventListener(

    "mouseleave",

    () => {


        profileImage.style.boxShadow =

        "0 0 40px rgba(124,58,237,.6)";


    }

);





/* ================= BUTTON HOVER SCALE ================= */

const buttons =

document.querySelectorAll(".btn");


buttons.forEach(btn => {


    btn.addEventListener(

        "mouseenter",

        () => {


            btn.style.transform =

            "scale(1.05)";

        }

    );



    btn.addEventListener(

        "mouseleave",

        () => {


            btn.style.transform =

            "scale(1)";

        }

    );


});





/* ================= CONSOLE MESSAGE ================= */

console.log(

"%cWelcome to Shubham Gupta Portfolio",

"color:#06b6d4;font-size:18px;font-weight:bold"

);

console.log(

"%cMade with HTML, CSS and JavaScript",

"color:#7c3aed;font-size:14px"

);