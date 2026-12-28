var r = n(582128),
    o = n(703403),
    a = n(583114);
let i = new Map();
n.d(
    t,
    {},
    {
        d: function (e, t) {
            let { signature: n, compact: l, collapsed: s, treatment: _, density: c } = t,
                d = r.useRef(null);
            return (
                r.useLayoutEffect(() => {
                    let t = d.current,
                        r = e.current;
                    if (null == t || null == r) return;
                    let u = `${n}:${l}:${s}:${_}:${c}:${document.dir}`,
                        p = i.get(u),
                        m = null == p;
                    function g(e) {
                        (t?.style.setProperty("--custom-cap-followup-parent-center", `${e.center}px`),
                            t?.style.setProperty("--custom-cap-followup-shift", `${e.shift}px`),
                            null != e.unread &&
                                t?.style.setProperty("--custom-cap-followup-unread-offset", `${e.unread}px`));
                    }
                    function h() {
                        if (null == t || null == r) return;
                        let e = t.getBoundingClientRect(),
                            n = r.getBoundingClientRect(),
                            l = n.left + n.width / 2 - e.left,
                            s = Number.parseFloat(getComputedStyle(t).getPropertyValue("--channels-spine-offset-left")),
                            _ = t.querySelector(`.${CSS.escape(a.eh)}`),
                            c = null == _ ? 0 : Number.parseFloat(getComputedStyle(_).width),
                            d = t.querySelector(`.${CSS.escape(o.jf)} > div`),
                            p = null == d ? null : t.closest("nav")?.getBoundingClientRect(),
                            m = {
                                center: l,
                                shift: l - s - c / 2,
                                unread: null == d || null == p ? void 0 : p.left + 1 - d.getBoundingClientRect().left,
                            };
                        (i.set(u, m), i.size > 1024 && i.delete(i.keys().next().value), g(m));
                    }
                    null == p ? h() : g(p);
                    let x = new ResizeObserver(() => {
                        m && h();
                    });
                    (x.observe(t), x.observe(r.closest("li") ?? r), window.addEventListener("resize", h));
                    let f = requestAnimationFrame(() => {
                        f = requestAnimationFrame(() => {
                            ((m = !0), h());
                        });
                    });
                    return () => {
                        (x.disconnect(), window.removeEventListener("resize", h), cancelAnimationFrame(f));
                    };
                }, [e, n, l, s, _, c]),
                d
            );
        },
    },
);
