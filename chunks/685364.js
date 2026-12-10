var n = i(582128),
    r = i(775602),
    a = i(178630);
let l = "data-conjure-frame-resize",
    u = "conjure-canvas-frame-resize",
    o = "[data-conjure-full-bleed-canvas]",
    s = `${o} [data-conjure-preview-full-bleed]`,
    d = null,
    c = null,
    f = null;
function h() {
    let e = c;
    return ((c = null), e ?? void 0);
}
function m(e) {
    let t = d;
    if (((d = null), null == t)) return null;
    let i = null == p(e) ? void 0 : h();
    return null == i ? t : { ...t, chrome: i };
}
function p(e) {
    if (!e.classList.contains(a.Gt) || null == e.closest(o)) return;
    let t = getComputedStyle(e);
    return { borderColor: t.borderTopColor, borderRadius: t.borderTopLeftRadius, boxShadow: t.boxShadow };
}
function g(e) {
    let t = { width: e.offsetWidth, height: e.offsetHeight };
    if (0 === t.width || 0 === t.height) return;
    d = t;
    let i = p(e);
    (null != i && (c = i),
        null != f && cancelAnimationFrame(f),
        (f = requestAnimationFrame(() => {
            ((d = null), (c = null), (f = null));
        })));
}
function w(e, t) {
    let i = p(e);
    null != i &&
        (t.borderColor !== i.borderColor || t.borderRadius !== i.borderRadius || t.boxShadow !== i.boxShadow) &&
        e.animate([{ ...t, offset: 0 }], { id: u, duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
}
function b(e) {
    let t = Number.parseFloat(e);
    return Number.isFinite(t) ? (e.trim().endsWith("ms") ? t : 1e3 * t) : 0;
}
function v(e) {
    let t = getComputedStyle(e);
    return { width: Number.parseFloat(t.width), height: Number.parseFloat(t.height) };
}
function x(e, t, i) {
    if (r.Ay.useReducedMotion) return;
    let n = [...e.children].filter((e) => e.classList.contains(a.hv)),
        o = [e, ...n];
    for (let e of o.flatMap((e) => e.getAnimations())) e.id === u && e.cancel();
    if (
        (null != t.chrome && w(e, t.chrome),
        1 > Math.abs(t.width - e.offsetWidth) && 1 > Math.abs(t.height - e.offsetHeight))
    )
        return;
    let s = getComputedStyle(e),
        d = v(e),
        c = {
            width: `${Math.max(0, t.width - (e.offsetWidth - d.width))}px`,
            height: `${Math.max(0, t.height - (e.offsetHeight - d.height))}px`,
        },
        f = {
            id: u,
            duration: b(s.getPropertyValue("--custom-conjure-canvas-frame-resize")),
            easing: s.getPropertyValue("--custom-conjure-canvas-frame-ease").trim(),
        },
        h = n.map(v);
    for (let e of o.flatMap((e) => e.getAnimations())) e instanceof CSSAnimation && e.cancel();
    let m = {
        id: u,
        duration: b(s.getPropertyValue("--custom-conjure-canvas-frame-content-in")),
        delay: f.duration,
        fill: "backwards",
    };
    if (
        (n.forEach((e, t) => {
            e.animate([{ opacity: 0, offset: 0 }], m);
            let { width: i, height: n } = h[t];
            if (!Number.isFinite(i) || !Number.isFinite(n)) return;
            let r = { minWidth: `${i}px`, maxWidth: `${i}px`, minHeight: `${n}px`, maxHeight: `${n}px` };
            e.animate([r, r], { id: u, duration: f.duration });
        }),
        !i)
    )
        return void e.animate([{ ...c, offset: 0 }], f);
    e.setAttribute(l, "");
    let p = e.animate([c, { width: `${d.width}px`, height: `${d.height}px` }], f);
    function g() {
        e.getAnimations().some((e) => e.id === u) || e.removeAttribute(l);
    }
    (p.addEventListener("finish", g), p.addEventListener("cancel", g));
}
i.d(
    t,
    {},
    {
        Ay: function (e) {
            n.useLayoutEffect(() => {
                let t = e.current;
                if (null == t) return;
                let i = m(t);
                return (null != i && x(t, i, !t.matches(s)), () => g(t));
            }, [e]);
        },
        JR: x,
        Tf: function (e) {
            n.useLayoutEffect(() => {
                let t = e.current;
                if (null == t) return;
                let i = h();
                return (
                    null == i || r.Ay.useReducedMotion || w(t, i),
                    () => {
                        null != p(t) && g(t);
                    }
                );
            }, [e]);
        },
        Tr: m,
        eh: p,
        jp: g,
    },
);
