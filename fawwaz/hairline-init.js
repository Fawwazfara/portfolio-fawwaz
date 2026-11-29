import { cabinet, drawer } from "./vendor/hairline/index.js";

const LABELS = {
    cabinet: {
        id: "Ilustrasi interaktif rak server berisi 12 blade yang tertarik mengikuti kursor",
        en: "Interactive server rack illustration with 12 blades that slide out toward the pointer"
    },
    drawer: {
        id: "Ilustrasi interaktif laci arsip proyek",
        en: "Interactive project archive filing drawer illustration"
    }
};

function getLang() {
    return document.documentElement.lang === "en" ? "en" : "id";
}

function formatCabinetCaption(raw) {
    if (!raw || raw === "rest") {
        return "rack standby · 12 blades";
    }
    const match = /^blade\s+(\d+)$/i.exec(raw.trim());
    if (match) {
        const num = match[1].padStart(2, "0");
        return `blade ${num} · online`;
    }
    return `${raw} · online`;
}

function initHairlineFigures() {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cabinetEl = document.getElementById("hairline-cabinet");
    const cabinetCaptionEl = document.getElementById("hairline-cabinet-caption");
    const drawerEl = document.getElementById("hairline-drawer");

    const instances = new Map();

    const mountFigure = (key, el) => {
        if (!el || instances.has(key)) return;
        const lang = getLang();

        if (key === "cabinet") {
            const fig = cabinet(el, {
                theme: "auto",
                intensity: 0.6,
                play: !reducedMotionQuery.matches,
                label: LABELS.cabinet[lang],
                onRead: (text) => {
                    if (cabinetCaptionEl) {
                        cabinetCaptionEl.textContent = formatCabinetCaption(text);
                    }
                }
            });
            instances.set(key, fig);
        } else if (key === "drawer") {
            const fig = drawer(el, {
                theme: "auto",
                intensity: 0.55,
                play: false,
                label: LABELS.drawer[lang]
            });
            instances.set(key, fig);
        }
    };

    const unmountFigure = (key) => {
        const fig = instances.get(key);
        if (!fig) return;
        fig.destroy();
        instances.delete(key);
    };

    const targets = [
        { key: "cabinet", el: cabinetEl },
        { key: "drawer", el: drawerEl }
    ].filter((item) => item.el);

    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const key = entry.target.getAttribute("data-hairline-key");
                    if (!key) return;
                    if (entry.isIntersecting) {
                        mountFigure(key, entry.target);
                    } else {
                        unmountFigure(key);
                    }
                });
            },
            { rootMargin: "160px 0px", threshold: 0.01 }
        );

        targets.forEach(({ key, el }) => {
            el.setAttribute("data-hairline-key", key);
            io.observe(el);
        });
    } else {
        targets.forEach(({ key, el }) => mountFigure(key, el));
    }

    // Sync accessible label when language switches (ID / EN)
    const langObserver = new MutationObserver(() => {
        const lang = getLang();
        instances.forEach((fig, key) => {
            if (LABELS[key] && LABELS[key][lang]) {
                fig.update({ label: LABELS[key][lang] });
            }
        });
    });
    langObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

    // Respect live changes to prefers-reduced-motion
    const onMotionChange = () => {
        const cab = instances.get("cabinet");
        if (cab) {
            cab.update({ play: !reducedMotionQuery.matches });
        }
    };
    if (typeof reducedMotionQuery.addEventListener === "function") {
        reducedMotionQuery.addEventListener("change", onMotionChange);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHairlineFigures);
} else {
    initHairlineFigures();
}

