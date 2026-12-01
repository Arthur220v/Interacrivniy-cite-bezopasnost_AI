
/* =========================================================
   AI SECURITY
   Основная логика сайта
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ================= 1. ОСНОВНЫЕ ЭЛЕМЕНТЫ ================= */

    const header = document.getElementById("siteHeader");

    const progress = document.getElementById("scrollProgress");

    const menuButton = document.getElementById("mobileMenuButton");

    const navigation = document.getElementById("mainNavigation");

    const yearElement = document.getElementById("currentYear");


    /* ================= 2. ТЕКУЩИЙ ГОД ================= */

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ================= 3. МОБИЛЬНОЕ МЕНЮ ================= */

    function closeMenu() {

        if (!menuButton || !navigation) return;

        menuButton.classList.remove("active");

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute("aria-label", "Открыть меню");

    }


    function toggleMenu() {

        if (!menuButton || !navigation) return;

        const isOpen = navigation.classList.toggle("open");

        menuButton.classList.toggle("active", isOpen);

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Закрыть меню" : "Открыть меню"
        );

    }


    if (menuButton && navigation) {

        menuButton.addEventListener("click", toggleMenu);


        // Закрытие меню после перехода по ссылке

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Закрытие меню клавишей Escape

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Закрытие при нажатии за пределами меню

        document.addEventListener("click", event => {

            const clickedInsideMenu = navigation.contains(event.target);

            const clickedMenuButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {
                closeMenu();
            }

        });

    }


    /* ================= 4. ПРОКРУТКА СТРАНИЦЫ ================= */

    function updateScroll() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;


        // Изменение шапки

        if (header) {

            header.classList.toggle("scrolled", scrollTop > 20);

        }


        // Индикатор прокрутки

        if (progress) {

            const percentage = documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

            progress.style.width = `${percentage}%`;

        }

    }


    window.addEventListener("scroll", updateScroll, {
        passive: true
    });


    updateScroll();


    /* ================= 5. АНИМАЦИЯ ПОЯВЛЕНИЯ ================= */

    const revealElements = document.querySelectorAll("[data-reveal]");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        // Показываем элементы без анимации,
        // если браузер не поддерживает наблюдение
        // или пользователь отключил анимации.

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    /* ================= 6. АКТИВНЫЙ ПУНКТ МЕНЮ ================= */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".main-navigation .nav-link"
    );


    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navLinks.forEach(link => {

                        const isCurrent =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isCurrent);

                    });

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px",
                threshold: 0
            }
        );


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    /* ================= 7. ЗАЩИТА ПЕРЕХОДОВ ================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            // Пропускаем пустые ссылки.

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

            // Обновляем адрес страницы без перезагрузки.

            if (window.location.hash !== targetId) {

                history.pushState(null, "", targetId);

            }

        });

    });


    /* ================= 8. ГОТОВО ================= */

    console.log(
        "AI SECURITY: сайт успешно загружен."
    );

});
