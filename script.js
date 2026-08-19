document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       LOADER
    ========================= */

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hidden");
        }, 900);
    });


    /* =========================
       MOBILE MENU
    ========================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-menu a");

    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
        document.body.classList.toggle("menu-open");
    });

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            document.body.classList.remove("menu-open");
        });
    });


    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =========================
       ACTIVE NAVIGATION
    ========================= */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-menu a");

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {
                        link.classList.remove("active");
                    });

                    const activeLink = document.querySelector(
                        `.nav-menu a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.classList.add("active");
                    }

                }

            });

        },
        {
            threshold: 0.35
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* =========================
       PROJECTS
    ========================= */

    const projectsContainer =
        document.getElementById("projectsContainer");

    fetch("projects.json")
        .then(response => {

            if (!response.ok) {
                throw new Error("Projects file not found");
            }

            return response.json();

        })
        .then(projects => {

            projectsContainer.innerHTML = "";

            projects.forEach((project, index) => {

                const card = document.createElement("article");

                card.className = "project-card reveal";

                card.innerHTML = `
                    <div class="project-visual">

                        <span class="project-number">
                            0${index + 1}
                        </span>

                        <span class="project-category">
                            ${project.category}
                        </span>

                    </div>

                    <div class="project-info">

                        <h3>${project.title}</h3>

                        <p>
                            ${project.description}
                        </p>

                        <div class="project-meta">

                            <div class="project-tags">
                                ${project.tags
                                    .map(tag => `<span>${tag}</span>`)
                                    .join("")}
                            </div>

                            <a
                                href="${project.url}"
                                target="_blank"
                                class="project-link"
                            >
                                View ↗
                            </a>

                        </div>

                    </div>
                `;

                projectsContainer.appendChild(card);

                setTimeout(() => {
                    card.classList.add("visible");
                }, index * 120);

            });

        })
        .catch(error => {

            console.error(error);

            projectsContainer.innerHTML = `
                <div style="
                    grid-column: 1 / -1;
                    padding: 40px;
                    border: 1px solid rgba(255,255,255,.1);
                    color: #666;
                ">
                    Project belum dapat dimuat.
                </div>
            `;

        });


    /* =========================
       SMOOTH BUTTON EFFECT
    ========================= */

    document.querySelectorAll("a[href^='#']").forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =========================
       SUBTLE MOUSE PARALLAX
    ========================= */

    const orb1 = document.querySelector(".orb-1");
    const orb2 = document.querySelector(".orb-2");

    document.addEventListener("mousemove", event => {

        const x = (event.clientX / window.innerWidth - 0.5);
        const y = (event.clientY / window.innerHeight - 0.5);

        if (orb1) {
            orb1.style.transform =
                `translate(${x * 25}px, ${y * 25}px)`;
        }

        if (orb2) {
            orb2.style.transform =
                `translate(${x * -20}px, ${y * -20}px)`;
        }

    });

});