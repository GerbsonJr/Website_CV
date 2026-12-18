// Interações simples do site (sem bibliotecas além do Bootstrap).

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const progressBar = $("#scroll-progress");
const backToTopButton = $("#back-to-top");

// Barra de progresso e botão "voltar ao topo".
function updateScrollElements() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    const scrollPosition = window.scrollY;

    if (progressBar && scrollableHeight > 0) {
        progressBar.style.width = `${(scrollPosition / scrollableHeight) * 100}%`;
    }

    if (backToTopButton) {
        backToTopButton.classList.toggle("show", scrollPosition > 300);
    }
}

if (backToTopButton) {
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

window.addEventListener("scroll", updateScrollElements, { passive: true });
window.addEventListener("resize", updateScrollElements);
updateScrollElements();

// Elementos que aparecem suavemente quando entram no ecrã.
$$(".tag-list").forEach(function (list) {
    [...list.children].forEach(function (tag, index) {
        tag.style.setProperty("--i", index);
    });
});

const revealItems = $$(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add("in");
    });
}

// Números que sobem até ao valor final.
function countUp(element) {
    const target = Number(element.dataset.count);
    const duration = 1200;
    const start = performance.now();

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased);
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

const counters = $$("[data-count]");

if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    countUp(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.6 }
    );
    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });
} else {
    counters.forEach(function (counter) {
        counter.textContent = counter.dataset.count;
    });
}

// Hero: luz que segue o rato e palavras que se acendem uma a uma.
const hero = $(".hero");

if (hero) {
    hero.addEventListener("mousemove", function (event) {
        const box = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", `${event.clientX - box.left}px`);
        hero.style.setProperty("--my", `${event.clientY - box.top}px`);
    });

    const words = $$(".hero-title .word");
    let current = 0;
    let paused = false;

    words.forEach(function (word) {
        word.addEventListener("mouseenter", function () {
            paused = true;
            words.forEach(function (w) { w.classList.remove("is-active"); });
        });
        word.addEventListener("mouseleave", function () {
            paused = false;
        });
    });

    function cycleWords() {
        if (paused || !words.length) return;
        words.forEach(function (w) { w.classList.remove("is-active"); });
        words[current].classList.add("is-active");
        current = (current + 1) % words.length;
    }

    setTimeout(cycleWords, 1400);
    setInterval(cycleWords, 2200);
}

// Link ativo no menu conforme a secção visível.
const navLinks = $$(".site-nav .nav-link[href^='#']");
const sections = navLinks
    .map(function (link) { return $(link.getAttribute("href")); })
    .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}

// Fecha o menu no telemóvel depois de clicar num link.
$$(".navbar-nav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        const menu = $(".navbar-collapse.show");
        if (menu && window.bootstrap) {
            window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// Botões "Copiar" nos contactos.
$$(".copy-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const text = button.dataset.copy;
        const done = function () {
            const original = button.textContent;
            button.textContent = "Copiado ✓";
            button.classList.add("done");
            setTimeout(function () {
                button.textContent = original;
                button.classList.remove("done");
            }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done);
        } else {
            const field = document.createElement("textarea");
            field.value = text;
            document.body.appendChild(field);
            field.select();
            document.execCommand("copy");
            field.remove();
            done();
        }
    });
});
