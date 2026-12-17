var n = r(477900),
    l = r(582128),
    a = r(503698),
    i = r.n(a),
    c = r(713517),
    s = r(715591);
function u(e) {
    let { position: t, children: r } = e;
    return (0, n.jsx)("div", { className: i()(s.child, s[t]), children: r });
}
r.d(
    t,
    {},
    {
        A: (e) => {
            let { children: t, paused: r = !1, slideDuration: a = 5e3 } = e,
                [i, o] = l.useState(0),
                d = l.useRef(null),
                h = (0, c.M)(d),
                m = l.useRef(void 0),
                f = l.useMemo(
                    () =>
                        l.Children.map(t, (e) =>
                            l.isValidElement(e)
                                ? null != e && "object" == typeof e && e.$$typeof === Symbol.for("react.portal")
                                    ? e
                                    : l.cloneElement(e, { tabIndex: -1 })
                                : e,
                        ),
                    [t],
                );
            l.useEffect(() => {
                Array.isArray(f) ? o(i >= f?.length ? Math.max(f?.length - 1, 0) : i) : o(0);
            }, [f, i]);
            let p = r || h;
            return (l.useEffect(() => {
                if (p) {
                    null != m.current && (window.clearTimeout(m.current), (m.current = void 0));
                    return;
                }
                (window.clearTimeout(m.current),
                    (m.current = window.setTimeout(function e() {
                        (o((e) => {
                            let t = e + 1;
                            return t >= (f?.length ?? 1) ? 0 : t;
                        }),
                            (m.current = window.setTimeout(e, a)));
                    }, a)));
            }, [p, a, f]),
            l.useEffect(
                () => () => {
                    window.clearTimeout(m.current);
                },
                [],
            ),
            null == f)
                ? null
                : Array.isArray(f)
                  ? (0, n.jsx)("div", {
                        ref: d,
                        className: s.carousel,
                        children: (0, n.jsx)("div", {
                            className: s.children,
                            children: f?.map((e, t) => {
                                var r, l, a;
                                let c =
                                    ((r = t),
                                    (l = i),
                                    (a = f.length),
                                    r === l
                                        ? "center"
                                        : r < l
                                          ? l === a - 1 && 0 === r
                                              ? "right"
                                              : "left"
                                          : 0 === l && r === a - 1
                                            ? "left"
                                            : "right");
                                return (0, n.jsx)(u, { position: c, children: e }, t);
                            }),
                        }),
                    })
                  : (0, n.jsx)("div", {
                        ref: d,
                        className: s.carousel,
                        children: (0, n.jsx)("div", {
                            className: s.children,
                            children: (0, n.jsx)(u, { position: "center", children: t }),
                        }),
                    });
        },
    },
);
