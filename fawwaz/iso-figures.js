(() => {
    "use strict";

    const SVG_NS = "http://www.w3.org/2000/svg";
    const COS30 = 0.8660254;
    const SIN30 = 0.5;
    const MAX_ARCHIVE_FOLDERS = 8;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileTopoQuery = window.matchMedia("(max-width: 640px)");

    // =========================================================================
    // 1. ISOMETRIC PROJECTION & SVG GEOMETRY HELPERS
    // =========================================================================
    function iso(x, y, z, ox = 0, oy = 0, scale = 1) {
        return {
            x: ox + (x - y) * COS30 * scale,
            y: oy + (x + y) * SIN30 * scale - z * scale
        };
    }

    function polyPath(points, close = true) {
        let d = "";
        for (let i = 0; i < points.length; i++) {
            d += (i === 0 ? "M" : "L") + points[i].x.toFixed(1) + " " + points[i].y.toFixed(1);
        }
        return close ? d + "Z" : d;
    }

    function svgEl(tag, attrs = {}) {
        const el = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, String(v));
        }
        return el;
    }

    function createSpring(initial = 0) {
        return { v: initial, vel: 0, target: initial };
    }

    function stepSpring(s, dt, stiffness = 210, damping = 22) {
        const force = (s.target - s.v) * stiffness;
        const accel = force - s.vel * damping;
        s.vel += accel * dt;
        s.v += s.vel * dt;
        if (Math.abs(s.target - s.v) < 0.002 && Math.abs(s.vel) < 0.002) {
            s.v = s.target;
            s.vel = 0;
            return false;
        }
        return true;
    }

    function snapSpring(s) {
        s.v = s.target;
        s.vel = 0;
    }

    // =========================================================================
    // 2. SHARED REQUESTANIMATIONFRAME LOOP FOR BOTH FIGURES
    // =========================================================================
    const controllers = [];
    let rafId = 0;
    let lastTime = 0;

    function wakeLoop() {
        if (rafId) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
        rafId = 0;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        let anyActive = false;
        for (let i = 0; i < controllers.length; i++) {
            const ctrl = controllers[i];
            if (!ctrl.visible) continue;
            if (ctrl.update(dt, now)) {
                anyActive = true;
            }
        }

        if (anyActive) {
            rafId = requestAnimationFrame(tick);
        }
    }

    // =========================================================================
    // 3. FIGUR 2: INFRA TOPOLOGY (#iso-topology in #stack)
    // =========================================================================
    const TOPO_NODES = [
        { id: "developer", label: "Developer", filter: "Web", capKey: "topo.cap.developer" },
        { id: "git", label: "Git", filter: "Web", capKey: "topo.cap.git" },
        { id: "cicd", label: "CI/CD", filter: "CI/CD", capKey: "topo.cap.cicd" },
        { id: "container", label: "Container", filter: "DevOps", capKey: "topo.cap.container" },
        { id: "cloud", label: "Cloud", filter: "Cloud", capKey: "topo.cap.cloud" },
        { id: "monitoring", label: "Monitoring", filter: "Monitoring", capKey: "topo.cap.monitoring" }
    ];

    function buildNodeIcon(id, ox, oy, z) {
        const g = svgEl("g", { class: "iso-detail", "aria-hidden": "true" });
        const p = (x, y) => iso(x, y, z, ox, oy);
        if (id === "developer") {
            g.append(
                svgEl("path", { d: polyPath([p(-4, -5), p(-9, 0), p(-4, 5)], false) }),
                svgEl("path", { d: polyPath([p(4, -5), p(9, 0), p(4, 5)], false) }),
                svgEl("path", { d: polyPath([p(1.5, -6), p(-1.5, 6)], false) })
            );
        } else if (id === "git") {
            g.append(
                svgEl("path", { d: polyPath([p(-6, -6), p(-6, 6)], false) }),
                svgEl("path", { d: polyPath([p(-6, 1), p(5, -5)], false) }),
                svgEl("circle", { cx: p(-6, -6).x.toFixed(1), cy: p(-6, -6).y.toFixed(1), r: "2.1", class: "iso-plate" }),
                svgEl("circle", { cx: p(-6, 6).x.toFixed(1), cy: p(-6, 6).y.toFixed(1), r: "2.1", class: "iso-plate" }),
                svgEl("circle", { cx: p(5, -5).x.toFixed(1), cy: p(5, -5).y.toFixed(1), r: "2.1", class: "iso-plate" })
            );
        } else if (id === "cicd") {
            g.append(
                svgEl("path", { d: polyPath([p(-7, -3), p(0, -8), p(7, -3)], false) }),
                svgEl("path", { d: polyPath([p(7, 3), p(0, 8), p(-7, 3)], false) }),
                svgEl("path", { d: polyPath([p(4, -5), p(7, -3), p(5, 0)], false) }),
                svgEl("path", { d: polyPath([p(-4, 5), p(-7, 3), p(-5, 0)], false) })
            );
        } else if (id === "container") {
            g.append(
                svgEl("path", { d: polyPath([p(-7, -5), p(7, -5), p(7, 5), p(-7, 5)], true) }),
                svgEl("path", { d: polyPath([p(-2.5, -5), p(-2.5, 5)], false) }),
                svgEl("path", { d: polyPath([p(2.5, -5), p(2.5, 5)], false) })
            );
        } else if (id === "cloud") {
            g.append(
                svgEl("path", {
                    d: polyPath([p(-7, 4), p(7, 4), p(8, 0), p(4, -4), p(-1, -5), p(-6, -2), p(-8, 1)], true)
                })
            );
        } else if (id === "monitoring") {
            g.append(
                svgEl("path", {
                    d: polyPath([p(-9, 1), p(-4, 1), p(-1, -7), p(2, 6), p(5, -2), p(9, -2)], false)
                })
            );
        }
        return g;
    }

    function initInfraTopology(api) {
        const host = document.getElementById("iso-topology");
        const captionEl = document.getElementById("iso-topo-caption");
        if (!host) return null;

        let mounted = false;
        let isCompact = mobileTopoQuery.matches;
        let activeIdx = -1; // User hovered/focused node index
        let playIdx = 0;
        let lastPlayAdvance = performance.now();
        let resumePlayAt = 0;

        const liftSprings = TOPO_NODES.map(() => createSpring(0));
        const wireSprings = Array.from({ length: TOPO_NODES.length - 1 }, () => createSpring(0));

        let svg = null;
        let nodeEls = [];
        let nodeBodyEls = [];
        let wireActiveEls = [];
        let wireLengths = [];

        const ctrl = {
            visible: false,
            update(dt, now) {
                if (!mounted) return false;
                const reduced = reducedMotionQuery.matches;
                const userInteracting = activeIdx >= 0;

                if (!userInteracting && !reduced) {
                    if (now >= resumePlayAt && now - lastPlayAdvance >= 1350) {
                        playIdx = (playIdx + 1) % TOPO_NODES.length;
                        lastPlayAdvance = now;
                        updateCaption(playIdx);
                    }
                }

                const targetIdx = userInteracting ? activeIdx : (reduced ? -1 : playIdx);

                for (let i = 0; i < TOPO_NODES.length; i++) {
                    liftSprings[i].target = i === targetIdx ? 1 : 0;
                }

                for (let i = 0; i < wireSprings.length; i++) {
                    // Hop-by-hop stagger: each wire waits for previous wire to cross 0.45
                    const prevReady = i === 0 || wireSprings[i - 1].v >= 0.45 || reduced;
                    wireSprings[i].target = i < targetIdx && prevReady ? 1 : 0;
                }

                let moving = false;
                for (let i = 0; i < liftSprings.length; i++) {
                    if (reduced) {
                        snapSpring(liftSprings[i]);
                    } else if (stepSpring(liftSprings[i], dt, 220, 20)) {
                        moving = true;
                    }
                }

                for (let i = 0; i < wireSprings.length; i++) {
                    if (reduced) {
                        snapSpring(wireSprings[i]);
                    } else if (stepSpring(wireSprings[i], dt, 165, 22)) {
                        moving = true;
                    }
                }

                applyVisuals(targetIdx);

                // Keep loop alive if auto-play is active
                return moving || (!userInteracting && !reduced);
            }
        };

        function updateCaption(idx) {
            if (!captionEl) return;
            if (idx >= 0 && TOPO_NODES[idx]) {
                captionEl.textContent = api.t(TOPO_NODES[idx].capKey);
            } else {
                captionEl.textContent = api.t("topo.idle");
            }
        }

        function applyVisuals(targetIdx) {
            for (let i = 0; i < nodeEls.length; i++) {
                const liftPx = liftSprings[i].v * 11;
                if (nodeBodyEls[i]) {
                    nodeBodyEls[i].setAttribute("transform", `translate(0, ${(-liftPx).toFixed(2)})`);
                }
                const isLit = targetIdx >= 0 && i <= targetIdx;
                const isActive = i === targetIdx;
                nodeEls[i].classList.toggle("is-lit", isLit);
                nodeEls[i].classList.toggle("is-active", isActive);
            }

            for (let i = 0; i < wireActiveEls.length; i++) {
                const len = wireLengths[i] || 100;
                const p = Math.max(0, Math.min(1, wireSprings[i].v));
                wireActiveEls[i].setAttribute("stroke-dasharray", len.toFixed(1));
                wireActiveEls[i].setAttribute("stroke-dashoffset", (len * (1 - p)).toFixed(1));
                wireActiveEls[i].style.opacity = p > 0.01 ? "1" : "0";
            }
        }

        function getPositions(compact) {
            if (compact) {
                // 2-row snake layout (3x2) for comfortable tap targets on mobile
                return [
                    { x: 70, y: 74 },
                    { x: 190, y: 74 },
                    { x: 310, y: 74 },
                    { x: 310, y: 204 },
                    { x: 190, y: 204 },
                    { x: 70, y: 204 }
                ];
            }
            // Horizontal 6-node pipeline on tablet & desktop
            const xs = [72, 207, 342, 477, 612, 747];
            return xs.map((x) => ({ x, y: 120 }));
        }

        function buildSvg() {
            host.replaceChildren();
            isCompact = mobileTopoQuery.matches;
            const vbW = isCompact ? 380 : 820;
            const vbH = isCompact ? 276 : 210;
            const positions = getPositions(isCompact);

            svg = svgEl("svg", {
                viewBox: `0 0 ${vbW} ${vbH}`,
                class: "iso-svg",
                role: "presentation"
            });

            const wireLayer = svgEl("g", { class: "iso-wires" });
            const nodeLayer = svgEl("g", { class: "iso-nodes" });

            wireActiveEls = [];
            wireLengths = [];

            for (let i = 0; i < TOPO_NODES.length - 1; i++) {
                const a = positions[i];
                const b = positions[i + 1];
                let d;
                if (isCompact && i === 2) {
                    // Turn down from below CI/CD label (row 1 right) to Container (row 2 right)
                    d = `M ${a.x} ${a.y + 52} L ${b.x} ${b.y - 34}`;
                } else {
                    const dir = b.x >= a.x ? 1 : -1;
                    const pad = isCompact ? 34 : 38;
                    d = `M ${a.x + dir * pad} ${a.y} L ${b.x - dir * pad} ${b.y}`;
                }

                const baseWire = svgEl("path", { d, class: "iso-wire-base" });
                const activeWire = svgEl("path", { d, class: "iso-wire-active" });
                wireLayer.append(baseWire, activeWire);
                wireActiveEls.push(activeWire);
            }

            nodeEls = [];
            nodeBodyEls = [];

            const half = isCompact ? 20 : 23;
            const h = isCompact ? 13 : 15;

            TOPO_NODES.forEach((node, idx) => {
                const pos = positions[idx];
                const g = svgEl("g", {
                    class: "iso-node",
                    role: "button",
                    tabindex: "0",
                    "data-node-id": node.id,
                    "data-filter": node.filter,
                    "aria-label": `${api.t("topo.filterPrefix")}: ${node.label}`
                });

                // Subtle ground shadow ring
                const shadowPts = [
                    iso(-half, -half, 0, pos.x, pos.y + 8),
                    iso(half, -half, 0, pos.x, pos.y + 8),
                    iso(half, half, 0, pos.x, pos.y + 8),
                    iso(-half, half, 0, pos.x, pos.y + 8)
                ];
                g.append(svgEl("path", { d: polyPath(shadowPts), class: "iso-detail", opacity: "0.55" }));

                // Focus ring around footprint
                const focusHalf = half + 6;
                const focusPts = [
                    iso(-focusHalf, -focusHalf, 0, pos.x, pos.y + 4),
                    iso(focusHalf, -focusHalf, 0, pos.x, pos.y + 4),
                    iso(focusHalf, focusHalf, 0, pos.x, pos.y + 4),
                    iso(-focusHalf, focusHalf, 0, pos.x, pos.y + 4)
                ];
                g.append(svgEl("path", { d: polyPath(focusPts), class: "iso-node-focus" }));

                // Movable isometric cube body
                const body = svgEl("g");
                const leftFace = [
                    iso(-half, half, 0, pos.x, pos.y),
                    iso(half, half, 0, pos.x, pos.y),
                    iso(half, half, h, pos.x, pos.y),
                    iso(-half, half, h, pos.x, pos.y)
                ];
                const rightFace = [
                    iso(half, -half, 0, pos.x, pos.y),
                    iso(half, half, 0, pos.x, pos.y),
                    iso(half, half, h, pos.x, pos.y),
                    iso(half, -half, h, pos.x, pos.y)
                ];
                const topFace = [
                    iso(-half, -half, h, pos.x, pos.y),
                    iso(half, -half, h, pos.x, pos.y),
                    iso(half, half, h, pos.x, pos.y),
                    iso(-half, half, h, pos.x, pos.y)
                ];

                body.append(
                    svgEl("path", { d: polyPath(leftFace), class: "iso-plate iso-silhouette" }),
                    svgEl("path", { d: polyPath(rightFace), class: "iso-plate iso-silhouette" }),
                    svgEl("path", { d: polyPath(topFace), class: "iso-plate iso-silhouette" }),
                    buildNodeIcon(node.id, pos.x, pos.y, h)
                );

                // Label below node
                const label = svgEl("text", {
                    x: pos.x,
                    y: pos.y + (isCompact ? 42 : 46),
                    class: "iso-node-label"
                });
                label.textContent = node.label;

                // Generous transparent hit area (>= 44px on mobile)
                const hit = svgEl("rect", {
                    x: pos.x - 44,
                    y: pos.y - 44,
                    width: 88,
                    height: 92,
                    rx: 10,
                    class: "iso-hit"
                });

                g.append(body, label, hit);

                const enterNode = () => {
                    activeIdx = idx;
                    updateCaption(idx);
                    wakeLoop();
                };

                const leaveNode = () => {
                    if (activeIdx === idx) {
                        activeIdx = -1;
                        resumePlayAt = performance.now() + 900;
                        lastPlayAdvance = performance.now();
                        if (reducedMotionQuery.matches) {
                            updateCaption(-1);
                        }
                        wakeLoop();
                    }
                };

                const activateNode = () => {
                    api.filterAndScrollToProjects(node.filter);
                };

                g.addEventListener("pointerenter", (e) => {
                    if (e.pointerType !== "touch") enterNode();
                });
                g.addEventListener("pointerleave", (e) => {
                    if (e.pointerType !== "touch") leaveNode();
                });
                g.addEventListener("focus", enterNode);
                g.addEventListener("blur", leaveNode);
                g.addEventListener("click", () => {
                    enterNode();
                    activateNode();
                });
                g.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        activateNode();
                    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        e.preventDefault();
                        nodeEls[(idx + 1) % nodeEls.length].focus();
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        e.preventDefault();
                        nodeEls[(idx - 1 + nodeEls.length) % nodeEls.length].focus();
                    } else if (e.key === "Home") {
                        e.preventDefault();
                        nodeEls[0].focus();
                    } else if (e.key === "End") {
                        e.preventDefault();
                        nodeEls[nodeEls.length - 1].focus();
                    } else if (e.key === "Escape") {
                        e.preventDefault();
                        g.blur();
                    }
                });

                nodeLayer.append(g);
                nodeEls.push(g);
                nodeBodyEls.push(body);
            });

            svg.append(wireLayer, nodeLayer);
            host.append(svg);

            wireLengths = wireActiveEls.map((el) => {
                try {
                    return el.getTotalLength();
                } catch {
                    return 100;
                }
            });

            applyVisuals(reducedMotionQuery.matches ? -1 : playIdx);
            updateCaption(reducedMotionQuery.matches ? -1 : playIdx);
        }

        function refreshLabels() {
            nodeEls.forEach((el, idx) => {
                el.setAttribute("aria-label", `${api.t("topo.filterPrefix")}: ${TOPO_NODES[idx].label}`);
            });
            const current = activeIdx >= 0 ? activeIdx : (reducedMotionQuery.matches ? -1 : playIdx);
            updateCaption(current);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    ctrl.visible = entry.isIntersecting;
                    if (entry.isIntersecting) {
                        if (!mounted) {
                            mounted = true;
                            buildSvg();
                        }
                        lastPlayAdvance = performance.now();
                        wakeLoop();
                    }
                });
            },
            { rootMargin: "160px 0px", threshold: 0.01 }
        );
        observer.observe(host);

        mobileTopoQuery.addEventListener("change", () => {
            if (mounted) {
                buildSvg();
                wakeLoop();
            }
        });

        reducedMotionQuery.addEventListener("change", () => {
            if (mounted) {
                if (reducedMotionQuery.matches && activeIdx < 0) {
                    updateCaption(-1);
                }
                wakeLoop();
            }
        });

        window.addEventListener("portfolio:langchange", () => {
            if (mounted) refreshLabels();
        });

        controllers.push(ctrl);
        return ctrl;
    }

    // =========================================================================
    // 4. FIGUR 1: PROJECT ARCHIVE (#iso-archive in #projects)
    // =========================================================================
    function initProjectArchive(api) {
        const host = document.getElementById("iso-archive");
        const countEl = document.getElementById("iso-archive-count");
        const previewEl = document.getElementById("iso-archive-preview");
        if (!host) return null;

        let mounted = false;
        let visibleProjects = [];
        let shownProjects = [];
        let activeIdx = -1;
        let touchSelectedIdx = -1;
        let lastPointerType = "mouse";

        let liftSprings = [];
        let openSprings = [];
        let spreadSprings = [];

        let folderEls = [];
        let folderBodyEls = [];
        let folderFlapEls = [];

        const ctrl = {
            visible: false,
            update(dt) {
                if (!mounted || shownProjects.length === 0) return false;
                const reduced = reducedMotionQuery.matches;

                for (let i = 0; i < shownProjects.length; i++) {
                    const isActive = i === activeIdx;
                    liftSprings[i].target = isActive ? 1 : 0;
                    openSprings[i].target = isActive ? 1 : 0;
                    if (activeIdx < 0 || isActive) {
                        spreadSprings[i].target = 0;
                    } else {
                        const dist = Math.abs(i - activeIdx);
                        const push = dist === 1 ? 1 : dist === 2 ? 0.45 : 0.15;
                        spreadSprings[i].target = i < activeIdx ? -push : push;
                    }
                }

                let moving = false;
                for (let i = 0; i < shownProjects.length; i++) {
                    if (reduced) {
                        snapSpring(liftSprings[i]);
                        snapSpring(openSprings[i]);
                        snapSpring(spreadSprings[i]);
                    } else {
                        if (stepSpring(liftSprings[i], dt, 220, 21)) moving = true;
                        if (stepSpring(openSprings[i], dt, 200, 20)) moving = true;
                        if (stepSpring(spreadSprings[i], dt, 180, 22)) moving = true;
                    }
                }

                applyFolderTransforms();
                return moving;
            }
        };

        function applyFolderTransforms() {
            for (let i = 0; i < folderEls.length; i++) {
                const lift = liftSprings[i].v * 14;
                const open = openSprings[i].v * 6;
                const spread = spreadSprings[i].v * 12;

                // Spread along isometric tray axis (x axis in iso space: dx = cos30, dy = sin30)
                const sx = spread * COS30;
                const sy = spread * SIN30 - lift;

                if (folderBodyEls[i]) {
                    folderBodyEls[i].setAttribute("transform", `translate(${sx.toFixed(2)}, ${sy.toFixed(2)})`);
                }
                if (folderFlapEls[i]) {
                    const fx = open * COS30;
                    const fy = open * SIN30 + open * 0.25;
                    folderFlapEls[i].setAttribute("transform", `translate(${fx.toFixed(2)}, ${fy.toFixed(2)})`);
                }
                folderEls[i].classList.toggle("is-active", i === activeIdx);
            }
        }

        function applyFilterHighlight() {
            const filter = api.getCurrentFilter();
            folderEls.forEach((el, idx) => {
                const proj = shownProjects[idx];
                const dimmed = filter !== "all" && !proj.tags.includes(filter);
                el.classList.toggle("is-dimmed", dimmed);
            });
        }

        function renderPreview() {
            if (!previewEl) return;
            previewEl.replaceChildren();

            if (activeIdx < 0 || !shownProjects[activeIdx]) {
                const idle = document.createElement("div");
                idle.className = "iso-preview-idle mono";
                idle.textContent = api.t("archive.idle");
                previewEl.append(idle);
                return;
            }

            const project = shownProjects[activeIdx];
            const lang = api.getCurrentLang();

            const card = document.createElement("div");
            card.className = "iso-mini-card";

            const main = document.createElement("div");
            main.className = "iso-mini-main";

            const head = document.createElement("div");
            head.className = "iso-mini-head";

            const title = document.createElement("span");
            title.className = "iso-mini-title";
            title.textContent = project.title[lang];

            const badge = document.createElement("span");
            badge.className = `badge-pill ${api.getStatusBadgeClass(project.status)} mono`;
            badge.textContent = api.t(`status.${project.status}`);

            head.append(title, badge);

            const tags = document.createElement("ul");
            tags.className = "iso-mini-tags";
            project.techStack.slice(0, 3).forEach((tech) => {
                const li = document.createElement("li");
                li.className = "iso-mini-tag";
                li.textContent = tech;
                tags.append(li);
            });

            main.append(head, tags);

            let openEl;
            if (project.caseStudyUrl) {
                openEl = document.createElement("a");
                openEl.href = project.caseStudyUrl;
                openEl.target = "_blank";
                openEl.rel = "noopener noreferrer";
            } else {
                openEl = document.createElement("button");
                openEl.type = "button";
                openEl.addEventListener("click", () => {
                    api.openProjectModal(project.id, openEl);
                });
            }
            openEl.className = "btn btn-sm btn-primary iso-mini-open";
            openEl.textContent = project.caseStudyUrl ? `${api.t("archive.openBtn")} ↗` : api.t("archive.openBtn");
            openEl.setAttribute("aria-label", `${api.t("archive.openPrefix")}: ${project.title[lang]}`);

            card.append(main, openEl);
            previewEl.append(card);
        }

        function updateCountBadge() {
            if (!countEl) return;
            const total = visibleProjects.length;
            const overflow = Math.max(0, total - MAX_ARCHIVE_FOLDERS);
            countEl.textContent = overflow > 0
                ? `${shownProjects.length} / ${total} (+${overflow} ${api.t("archive.moreSuffix")})`
                : `${total} ${api.t("archive.countSuffix")}`;
        }

        function buildSvg() {
            host.replaceChildren();
            visibleProjects = api.getVisibleProjects();
            shownProjects = visibleProjects.slice(0, MAX_ARCHIVE_FOLDERS);
            const overflow = Math.max(0, visibleProjects.length - MAX_ARCHIVE_FOLDERS);

            liftSprings = shownProjects.map(() => createSpring(0));
            openSprings = shownProjects.map(() => createSpring(0));
            spreadSprings = shownProjects.map(() => createSpring(0));
            folderEls = [];
            folderBodyEls = [];
            folderFlapEls = [];

            const vbW = 460;
            const vbH = 200;
            const ox = 212;
            const oy = 112;

            const svg = svgEl("svg", {
                viewBox: `0 0 ${vbW} ${vbH}`,
                class: "iso-svg",
                role: "presentation"
            });

            // Isometric tray dimensions dynamically scale slightly with folder count
            const count = Math.max(1, shownProjects.length);
            const spacing = count <= 3 ? 34 : count <= 5 ? 28 : 22;
            const halfSpan = Math.max(58, ((count - 1) * spacing) / 2 + 34);
            const trayDepth = 46;
            const trayH = 22;

            // Back tray wall & base bed (behind folders)
            const trayBack = svgEl("g", { "aria-hidden": "true" });
            const bed = [
                iso(-halfSpan, -trayDepth, 0, ox, oy),
                iso(halfSpan, -trayDepth, 0, ox, oy),
                iso(halfSpan, trayDepth, 0, ox, oy),
                iso(-halfSpan, trayDepth, 0, ox, oy)
            ];
            const backWall = [
                iso(-halfSpan, -trayDepth, 0, ox, oy),
                iso(halfSpan, -trayDepth, 0, ox, oy),
                iso(halfSpan, -trayDepth, trayH + 14, ox, oy),
                iso(-halfSpan, -trayDepth, trayH + 14, ox, oy)
            ];
            const leftWall = [
                iso(-halfSpan, -trayDepth, 0, ox, oy),
                iso(-halfSpan, trayDepth, 0, ox, oy),
                iso(-halfSpan, trayDepth, trayH, ox, oy),
                iso(-halfSpan, -trayDepth, trayH + 14, ox, oy)
            ];
            trayBack.append(
                svgEl("path", { d: polyPath(bed), class: "iso-plate iso-silhouette" }),
                svgEl("path", { d: polyPath(backWall), class: "iso-plate iso-silhouette" }),
                svgEl("path", { d: polyPath(leftWall), class: "iso-plate iso-silhouette" })
            );
            svg.append(trayBack);

            // Folders layer (painter's order: back-left to front-right)
            const foldersLayer = svgEl("g", { class: "iso-folders" });
            const fThick = 7;
            const fDepth = 36;
            const fHeight = 56;
            const lang = api.getCurrentLang();

            shownProjects.forEach((project, idx) => {
                const cx = (idx - (count - 1) / 2) * spacing;
                const g = svgEl("g", {
                    class: "iso-folder",
                    role: "button",
                    tabindex: "0",
                    "data-project-id": project.id,
                    "aria-label": `${api.t("archive.openPrefix")}: ${project.title[lang]}`
                });

                const body = svgEl("g");

                // Focus outline around folder
                const focusPts = [
                    iso(cx - 8, -fDepth - 4, fHeight + 12, ox, oy),
                    iso(cx + fThick + 8, -fDepth - 4, fHeight + 12, ox, oy),
                    iso(cx + fThick + 8, fDepth + 4, -4, ox, oy),
                    iso(cx - 8, fDepth + 4, -4, ox, oy)
                ];
                body.append(svgEl("path", { d: polyPath(focusPts), class: "iso-folder-focus" }));

                // Back folder plate with index tab
                const tabStart = -fDepth + (idx % 3) * 18;
                const tabEnd = tabStart + 22;
                const backPlate = [
                    iso(cx, -fDepth, 4, ox, oy),
                    iso(cx, fDepth, 4, ox, oy),
                    iso(cx, fDepth, fHeight, ox, oy),
                    iso(cx, tabEnd, fHeight, ox, oy),
                    iso(cx, tabEnd - 3, fHeight + 9, ox, oy),
                    iso(cx, tabStart + 3, fHeight + 9, ox, oy),
                    iso(cx, tabStart, fHeight, ox, oy),
                    iso(cx, -fDepth, fHeight, ox, oy)
                ];
                body.append(svgEl("path", { d: polyPath(backPlate), class: "iso-plate iso-silhouette" }));

                // Inner sheet peeking out
                const sheet = [
                    iso(cx + 3, -fDepth + 6, 8, ox, oy),
                    iso(cx + 3, fDepth - 6, 8, ox, oy),
                    iso(cx + 3, fDepth - 6, fHeight - 4, ox, oy),
                    iso(cx + 3, -fDepth + 6, fHeight - 4, ox, oy)
                ];
                body.append(svgEl("path", { d: polyPath(sheet), class: "iso-plate iso-detail" }));

                // Front cover flap (animates open on hover/focus)
                const flap = svgEl("g");
                const frontPlate = [
                    iso(cx + fThick, -fDepth, 4, ox, oy),
                    iso(cx + fThick, fDepth, 4, ox, oy),
                    iso(cx + fThick, fDepth, fHeight - 6, ox, oy),
                    iso(cx + fThick, -fDepth, fHeight - 6, ox, oy)
                ];
                const spineTop = [
                    iso(cx, -fDepth, fHeight, ox, oy),
                    iso(cx + fThick, -fDepth, fHeight - 6, ox, oy)
                ];
                // Subtle architectural label lines on front cover
                const line1 = [
                    iso(cx + fThick, -fDepth + 10, fHeight - 18, ox, oy),
                    iso(cx + fThick, fDepth - 14, fHeight - 18, ox, oy)
                ];
                const line2 = [
                    iso(cx + fThick, -fDepth + 10, fHeight - 26, ox, oy),
                    iso(cx + fThick, fDepth - 24, fHeight - 26, ox, oy)
                ];

                flap.append(
                    svgEl("path", { d: polyPath(frontPlate), class: "iso-plate iso-silhouette" }),
                    svgEl("path", { d: polyPath(spineTop, false), class: "iso-detail" }),
                    svgEl("path", { d: polyPath(line1, false), class: "iso-detail" }),
                    svgEl("path", { d: polyPath(line2, false), class: "iso-detail" })
                );

                // Tab number label (01, 02...)
                const tabCenter = iso(cx, (tabStart + tabEnd) / 2, fHeight + 4, ox, oy);
                const tabText = svgEl("text", {
                    x: tabCenter.x.toFixed(1),
                    y: tabCenter.y.toFixed(1),
                    class: "iso-folder-tab-text",
                    "text-anchor": "middle"
                });
                tabText.textContent = String(idx + 1).padStart(2, "0");

                body.append(flap, tabText);

                // Generous hit area (>= 44px on mobile)
                const centerPt = iso(cx + fThick / 2, 0, fHeight / 2, ox, oy);
                const hitW = count <= 4 ? 68 : 54;
                const hit = svgEl("rect", {
                    x: (centerPt.x - hitW / 2).toFixed(1),
                    y: (centerPt.y - 46).toFixed(1),
                    width: String(hitW),
                    height: "92",
                    rx: "8",
                    class: "iso-hit"
                });

                g.append(body, hit);

                g.addEventListener("pointerdown", (e) => {
                    lastPointerType = e.pointerType || "mouse";
                });

                g.addEventListener("pointerenter", (e) => {
                    if (e.pointerType === "touch") return;
                    activeIdx = idx;
                    renderPreview();
                    wakeLoop();
                });

                g.addEventListener("focus", () => {
                    activeIdx = idx;
                    renderPreview();
                    wakeLoop();
                });

                const triggerProject = () => {
                    if (project.caseStudyUrl) {
                        window.open(project.caseStudyUrl, "_blank", "noopener,noreferrer");
                    } else {
                        api.openProjectModal(project.id, g);
                    }
                };

                g.addEventListener("click", () => {
                    if (lastPointerType === "touch") {
                        if (touchSelectedIdx !== idx) {
                            touchSelectedIdx = idx;
                            activeIdx = idx;
                            renderPreview();
                            wakeLoop();
                            return;
                        }
                        touchSelectedIdx = -1;
                    }
                    triggerProject();
                });

                g.addEventListener("keydown", (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        triggerProject();
                    } else if (e.key === "ArrowRight") {
                        e.preventDefault();
                        folderEls[(idx + 1) % folderEls.length].focus();
                    } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        folderEls[(idx - 1 + folderEls.length) % folderEls.length].focus();
                    } else if (e.key === "Home") {
                        e.preventDefault();
                        folderEls[0].focus();
                    } else if (e.key === "End") {
                        e.preventDefault();
                        folderEls[folderEls.length - 1].focus();
                    } else if (e.key === "Escape") {
                        e.preventDefault();
                        activeIdx = -1;
                        touchSelectedIdx = -1;
                        renderPreview();
                        wakeLoop();
                        g.blur();
                    }
                });

                foldersLayer.append(g);
                folderEls.push(g);
                folderBodyEls.push(body);
                folderFlapEls.push(flap);
            });

            svg.append(foldersLayer);

            // Front tray lip (in front of folders for realistic depth occlusion)
            const trayFront = svgEl("g", { "aria-hidden": "true", "pointer-events": "none" });
            const frontLip = [
                iso(-halfSpan, trayDepth, 0, ox, oy),
                iso(halfSpan, trayDepth, 0, ox, oy),
                iso(halfSpan, trayDepth, trayH - 4, ox, oy),
                iso(-halfSpan, trayDepth, trayH - 4, ox, oy)
            ];
            const rightLip = [
                iso(halfSpan, -trayDepth, 0, ox, oy),
                iso(halfSpan, trayDepth, 0, ox, oy),
                iso(halfSpan, trayDepth, trayH - 4, ox, oy),
                iso(halfSpan, -trayDepth, trayH + 14, ox, oy)
            ];
            trayFront.append(
                svgEl("path", { d: polyPath(frontLip), class: "iso-plate iso-silhouette" }),
                svgEl("path", { d: polyPath(rightLip), class: "iso-plate iso-silhouette" })
            );

            if (overflow > 0) {
                const badgePt = iso(halfSpan + 24, 0, 18, ox, oy);
                const pill = svgEl("rect", {
                    x: (badgePt.x - 20).toFixed(1),
                    y: (badgePt.y - 12).toFixed(1),
                    width: "40",
                    height: "22",
                    rx: "11",
                    class: "iso-plate iso-silhouette"
                });
                const txt = svgEl("text", {
                    x: badgePt.x.toFixed(1),
                    y: (badgePt.y + 3).toFixed(1),
                    class: "iso-overflow-badge"
                });
                txt.textContent = `+${overflow}`;
                trayFront.append(pill, txt);
            }

            svg.append(trayFront);
            host.append(svg);

            host.addEventListener("pointerleave", (e) => {
                if (e.pointerType === "touch") return;
                if (!host.contains(document.activeElement)) {
                    activeIdx = -1;
                    renderPreview();
                    wakeLoop();
                }
            });

            host.addEventListener("focusout", (e) => {
                const next = e.relatedTarget;
                if (next && (host.contains(next) || (previewEl && previewEl.contains(next)))) return;
                if (touchSelectedIdx < 0) {
                    activeIdx = -1;
                    renderPreview();
                    wakeLoop();
                }
            });

            updateCountBadge();
            applyFilterHighlight();
            renderPreview();
        }

        function refreshLanguage() {
            const lang = api.getCurrentLang();
            folderEls.forEach((el, idx) => {
                const proj = shownProjects[idx];
                if (proj) {
                    el.setAttribute("aria-label", `${api.t("archive.openPrefix")}: ${proj.title[lang]}`);
                }
            });
            updateCountBadge();
            renderPreview();
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    ctrl.visible = entry.isIntersecting;
                    if (entry.isIntersecting) {
                        if (!mounted) {
                            mounted = true;
                            buildSvg();
                        }
                        wakeLoop();
                    }
                });
            },
            { rootMargin: "160px 0px", threshold: 0.01 }
        );
        observer.observe(host);

        window.addEventListener("portfolio:langchange", () => {
            if (mounted) refreshLanguage();
        });

        window.addEventListener("portfolio:filterchange", () => {
            if (mounted) applyFilterHighlight();
        });

        reducedMotionQuery.addEventListener("change", () => {
            if (mounted) wakeLoop();
        });

        controllers.push(ctrl);
        return ctrl;
    }

    // =========================================================================
    // 5. BOOTSTRAP
    // =========================================================================
    document.addEventListener("DOMContentLoaded", () => {
        const api = window.__PORTFOLIO_API__;
        if (!api) return;
        initInfraTopology(api);
        initProjectArchive(api);
    });
})();
