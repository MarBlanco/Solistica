/* ========================= */
/* LUCIDE ICONS */
/* ========================= */

lucide.createIcons();

/* ========================= */
/* HEADER SCROLL EFFECT */
/* ========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(20,16,14,.75)";
        header.style.backdropFilter = "blur(16px)";
        header.style.padding = "18px 0";

    } else {

        header.style.background = "rgba(20,16,14,.18)";
        header.style.backdropFilter = "blur(14px)";
        header.style.padding = "22px 0";

    }

});

/* ========================= */
/* FADE IN ON SCROLL */
/* ========================= */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15,
    }

);

/* ========================= */
/* ELEMENTS TO ANIMATE */
/* ========================= */

const hiddenElements = document.querySelectorAll(
    ".service-card, .testimonial-card, .benefit-item, .about-image, .about-content, .experience-content, .cta-content"
);

hiddenElements.forEach((el) => {

    el.classList.add("hidden");
    observer.observe(el);

});

/* ========================= */
/* FLOATING HERO CARD */
/* ========================= */

const floatingCard = document.querySelector(".floating-card");

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    floatingCard.style.transform =
        `translateX(${x}px) translateY(${y}px)`;

});

/* ========================= */
/* TESTIMONIALS AUTO SLIDE */
/* ========================= */

const testimonials = document.querySelector(".testimonials-grid");

let autoScroll = 0;

function moveTestimonials() {

    if (window.innerWidth <= 768) return;

    autoScroll += 1;

    testimonials.scrollTo({
        left: autoScroll,
        behavior: "smooth",
    });

    if (
        autoScroll >=
        testimonials.scrollWidth - testimonials.clientWidth
    ) {
        autoScroll = 0;
    }

}

setInterval(moveTestimonials, 60);

/* ========================= */
/* PARALLAX HERO */
/* ========================= */

const heroVideo = document.querySelector(".hero-video");

window.addEventListener("scroll", () => {

    const scroll = window.pageYOffset;

    heroVideo.style.transform =
        `translateY(${scroll * 0.2}px) scale(1.1)`;

});

/* ========================= */
/* BUTTON HOVER GLOW */
/* ========================= */

const buttons = document.querySelectorAll(
    ".btn-primary, .btn-nav"
);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow =
            "0 15px 40px rgba(198,167,123,.45)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});

/* ========================= */
/* SMOOTH APPEAR HERO */
/* ========================= */

window.addEventListener("load", () => {

    const heroText = document.querySelector(".hero-text");
    const floating = document.querySelector(".hero-floating-card");

    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(40px)";

    floating.style.opacity = "0";
    floating.style.transform = "translateY(40px)";

    setTimeout(() => {

        heroText.style.transition = "all 1.2s ease";
        heroText.style.opacity = "1";
        heroText.style.transform = "translateY(0)";

    }, 200);

    setTimeout(() => {

        floating.style.transition = "all 1.4s ease";
        floating.style.opacity = "1";
        floating.style.transform = "translateY(0)";

    }, 500);

});

/* ========================= */
/* SCROLL REVEAL */
/* ========================= */

const style = document.createElement("style");

style.innerHTML = `

.hidden{

  opacity:0;
  transform:translateY(60px);
  transition:all 1.1s ease;

}

.show{

  opacity:1;
  transform:translateY(0);

}

`;

document.head.appendChild(style);

/* ========================= */
/* SERVICE CARD TILT EFFECT */
/* ========================= */

const cards = document.querySelectorAll(".service-card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 18) * -1;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
            `perspective(1000px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

    });

});

/* ========================= */
/* TEXT PARALLAX EFFECT */
/* ========================= */

const heroTitle = document.querySelector(".hero h1");

window.addEventListener("scroll", () => {

    let scrollY = window.scrollY;

    heroTitle.style.transform =
        `translateY(${scrollY * 0.15}px)`;

});

/* ========================= */
/* CUSTOM CURSOR LIGHT */
/* ========================= */

const cursor = document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

const cursorStyle = document.createElement("style");

cursorStyle.innerHTML = `

.custom-cursor{

  position:fixed;
  width:25px;
  height:25px;

  border-radius:50%;

  background:rgba(198,167,123,.18);

  pointer-events:none;

  transform:translate(-50%, -50%);

  z-index:9999;

  backdrop-filter:blur(4px);

  transition:
  width .2s ease,
  height .2s ease,
  background .2s ease;

}

`;

document.head.appendChild(cursorStyle);

window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* ========================= */
/* CURSOR HOVER EFFECT */
/* ========================= */

const hoverElements = document.querySelectorAll(
    "a, button, .service-card"
);

hoverElements.forEach((el) => {

    el.addEventListener("mouseenter", () => {

        cursor.style.width = "55px";
        cursor.style.height = "55px";

        cursor.style.background =
            "rgba(198,167,123,.28)";

    });

    el.addEventListener("mouseleave", () => {

        cursor.style.width = "25px";
        cursor.style.height = "25px";

        cursor.style.background =
            "rgba(198,167,123,.18)";

    });

});

/* ========================= */
/* PRELOADER */
/* ========================= */

const preloader = document.createElement("div");

preloader.classList.add("preloader");

preloader.innerHTML = `
  <div class="loader-circle"></div>
`;

document.body.appendChild(preloader);

const preloaderStyle = document.createElement("style");

preloaderStyle.innerHTML = `

.preloader{

  position:fixed;
  inset:0;

  background:#f6f1eb;

  display:flex;
  align-items:center;
  justify-content:center;

  z-index:10000;

  transition:opacity .8s ease;

}

.loader-circle{

  width:70px;
  height:70px;

  border-radius:50%;

  border:2px solid rgba(198,167,123,.2);
  border-top:2px solid #c6a77b;

  animation:spin 1s linear infinite;

}

@keyframes spin{

  100%{
    transform:rotate(360deg);
  }

}

`;

document.head.appendChild(preloaderStyle);

window.addEventListener("load", () => {

    setTimeout(() => {

        preloader.style.opacity = "0";

        setTimeout(() => {

            preloader.remove();

        }, 800);

    }, 1200);

});

/* ========================= */
/* SCROLL TO TOP */
/* ========================= */

const scrollTopBtn = document.createElement("button");

scrollTopBtn.innerHTML = "↑";

scrollTopBtn.classList.add("scroll-top");

document.body.appendChild(scrollTopBtn);

const topBtnStyle = document.createElement("style");

topBtnStyle.innerHTML = `

.scroll-top{

  position:fixed;

  right:30px;
  bottom:30px;

  width:50px;
  height:50px;

  border:none;

  border-radius:50%;

  background:#c6a77b;
  color:white;

  font-size:1.2rem;

  cursor:pointer;

  opacity:0;
  visibility:hidden;

  transition:all .4s ease;

  z-index:999;

}

.scroll-top.show-top{

  opacity:1;
  visibility:visible;

}

`;

document.head.appendChild(topBtnStyle);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show-top");

    } else {

        scrollTopBtn.classList.remove("show-top");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });

});