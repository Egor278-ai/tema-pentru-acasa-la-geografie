
// BUTON PENTRU REVENIREA LA ÎNCEPUT

const topButton = document.createElement("button");

topButton.className = "back-to-top";
topButton.type = "button";
topButton.setAttribute("aria-label", "Revino la început");
topButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topButton);

// AFIȘAREA BUTONULUI LA DERULARE

window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }
});

// REVENIRE SUS

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ANIMAȚII LA APARIȚIA SECȚIUNILOR

const elements = document.querySelectorAll(
    ".country-card, .comparison, .sector-card, .urban-layout, .tourism-card, .conclusion"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("shown");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

elements.forEach(element => {
    element.classList.add("appear");
    observer.observe(element);
});

// STILURILE ANIMAȚIILOR

const animationStyle = document.createElement("style");

animationStyle.textContent = `
    .appear {
        opacity: 0;
        transform: translateY(18px);
        transition: opacity .6s ease, transform .6s ease;
    }

    .appear.shown {
        opacity: 1;
        transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .appear,
        .appear.shown {
            opacity: 1;
            transform: none;
            transition: none;
        }
    }
`;

document.head.appendChild(animationStyle);
