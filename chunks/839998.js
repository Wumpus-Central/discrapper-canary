var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    o = n(495642);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onDone: t } = e,
                n = null != t,
                a = l.useRef(t);
            return (
                l.useLayoutEffect(() => {
                    a.current = t;
                }),
                l.useEffect(() => {
                    if (!n) return;
                    let e = setTimeout(() => a.current?.(), 2400);
                    return () => clearTimeout(e);
                }, [n]),
                (0, r.jsx)("span", { className: i()(o.hN, { [o.Oo]: n }), "aria-hidden": !0 })
            );
        },
    },
);
