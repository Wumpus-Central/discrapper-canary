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
                    snapping: c,
                    fitControls: u = !1,
                    toolbarElementRef: _,
                } = e,
                E = r.useRef(null),
                A = _ ?? E;
            return (
                r.useLayoutEffect(() => {
                    let e = A.current,
                        t = e?.parentElement,
                        n = e?.ownerDocument.defaultView;
                    if (!u || null == e || null == t || null == n) return;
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
                                c = `${d}px`;
                            e.style.getPropertyValue("--custom-pip-toolbar-offset") !== c &&
                                e.style.setProperty("--custom-pip-toolbar-offset", c);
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
                }, [A, u]),
                (0, i.jsx)("div", {
                    ref: A,
                    className: o.$Q,
                    "data-fit-controls": u,
                    children: (0, i.jsxs)("div", {
                        className: s()(o.KE, a),
                        "data-shown": d,
                        "data-snapping": c,
                        children: [t, (0, i.jsx)("div", { className: o.Uo, children: n })],
                    }),
                })
            );
        },
    },
);
