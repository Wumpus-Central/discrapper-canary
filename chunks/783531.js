var n = t(477900),
    r = t(582128),
    s = t(516521),
    a = t(748430),
    i = t(88065);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { onScroll: l, children: t, ref: c } = e,
                o = r.useRef(null);
            return (
                r.useImperativeHandle(c, () => o.current, []),
                (0, a.A)(o),
                (0, n.jsx)(s.Ch, { onScroll: l, className: i.X, ref: o, children: t })
            );
        },
    },
);
