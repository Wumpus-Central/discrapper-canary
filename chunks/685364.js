var n = i(582128),
    a = i(775602),
    r = i(178630);
let l = "data-conjure-frame-resize",
    u = "conjure-canvas-frame-resize",
    o = null,
    s = null;
function d() {
    let e = o;
    return ((o = null), e);
}
function c(e) {
    let t = { width: e.offsetWidth, height: e.offsetHeight };
    0 !== t.width &&
        0 !== t.height &&
        ((o = t),
        null != s && cancelAnimationFrame(s),
        (s = requestAnimationFrame(() => {
            ((o = null), (s = null));
        })));
}
function f(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? (e.trim().endsWith("ms") ? t : 1e3 * t) : 0;
}
function h(e) {
    let t = getComputedStyle(e);
    return { width: Number.parseFloat(t.width), height: Number.parseFloat(t.height) };
}
function m(e, t, i) {
    if (a.Ay.useReducedMotion) return;
    let n = [...e.children].filter((e) => e.classList.contains(r.hv)),
        o = [e, ...n];
    for (let e of o.flatMap((e) => e.getAnimations())) e.id === u && e.cancel();
    if (1 > Math.abs(t.width - e.offsetWidth) && 1 > Math.abs(t.height - e.offsetHeight)) return;
    let s = getComputedStyle(e),
        d = h(e),
        c = {
            width: `${Math.max(0, t.width - (e.offsetWidth - d.width))}px`,
            height: `${Math.max(0, t.height - (e.offsetHeight - d.height))}px`,
        },
        m = {
            id: u,
            duration: f(s.getPropertyValue("--custom-conjure-canvas-frame-resize")),
            easing: s.getPropertyValue("--custom-conjure-canvas-frame-ease").trim(),
        },
        p = n.map(h);
    for (let e of o.flatMap((e) => e.getAnimations())) e instanceof CSSAnimation && e.cancel();
    let g = {
        id: u,
        duration: f(s.getPropertyValue("--custom-conjure-canvas-frame-content-in")),
        delay: m.duration,
        fill: "backwards",
    };
    if (
        (n.forEach((e, t) => {
            e.animate([{ opacity: 0, offset: 0 }], g);
            let { width: i, height: n } = p[t];
            if (!Number.isFinite(i) || !Number.isFinite(n)) return;
            let a = { minWidth: `${i}px`, maxWidth: `${i}px`, minHeight: `${n}px`, maxHeight: `${n}px` };
            e.animate([a, a], { id: u, duration: m.duration });
        }),
        !i)
    )
        return void e.animate([{ ...c, offset: 0 }], m);
    e.setAttribute(l, "");
    let w = e.animate([c, { width: `${d.width}px`, height: `${d.height}px` }], m);
    function A() {
        e.getAnimations().some((e) => e.id === u) || e.removeAttribute(l);
    }
    (w.addEventListener("finish", A), w.addEventListener("cancel", A));
}
i.d(
    t,
    {},
    {
        Ay: function (e) {
            n.useLayoutEffect(() => {
                let t = e.current;
                if (null == t) return;
                let i = d();
                return (null != i && m(t, i, !0), () => c(t));
            }, [e]);
        },
        JR: m,
        Tr: d,
        jp: c,
    },
);
