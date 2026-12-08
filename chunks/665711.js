var n = l(477900),
    a = l(582128),
    r = l(486020),
    i = l(264837);
l.d(
    t,
    {},
    {
        W: function (e) {
            let { application: t, iconSize: l = 20 } = e,
                s = a.useMemo(() => r.Ay.getApplicationIconURL({ id: t.id, icon: t.icon, size: l }), [t, l]);
            return (0, n.jsx)("img", { className: i.I, src: s, alt: "", height: l, width: l });
        },
    },
);
