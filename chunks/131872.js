var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(155819),
    o = n(817960);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    children: t,
                    actions: n,
                    className: a,
                    shown: d,
                    snapping: u,
                    fitControls: c = !1,
                    toolbarElementRef: _,
                } = e,
                E = r.useRef(null),
                f = _ ?? E;
            return (
                r.useLayoutEffect(() => {
                    let e = f.current,
                        t = e?.parentElement,
                        n = e?.ownerDocument.defaultView;
                    if (!c || null == e || null == t || null == n) return;
                    let i = null,
                        r = new MutationObserver(() => a()),
                        a = () => {
                            let a = t.closest(`[class~="${l.GE}"]`);
                            a !== i &&
                                (r.disconnect(),
                                null != (i = a) && r.observe(i, { attributes: !0, attributeFilter: ["style"] }));
                            let s = t.getBoundingClientRect(),
                                o = e.getBoundingClientRect().width,
                                d = Math.max(-s.left, Math.min(0, n.innerWidth - s.left - o)),
                                u = `${d}px`;
                            e.style.getPropertyValue("--custom-pip-toolbar-offset") !== u &&
                                e.style.setProperty("--custom-pip-toolbar-offset", u);
                        },
                        s = new ResizeObserver(a);
                    return (
                        s.observe(t),
                        s.observe(e),
                        n.addEventListener("resize", a),
                        a(),
                        () => {
                            (n.removeEventListener("resize", a), s.disconnect(), r.disconnect());
                        }
                    );
                }, [f, c]),
                (0, i.jsx)("div", {
                    ref: f,
                    className: o.$Q,
                    "data-fit-controls": c,
                    children: (0, i.jsxs)("div", {
                        className: s()(o.KE, a),
                        "data-shown": d,
                        "data-snapping": u,
                        children: [t, (0, i.jsx)("div", { className: o.Uo, children: n })],
                    }),
                })
            );
        },
    },
);
