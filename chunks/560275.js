var n = r(477900),
    l = r(582128),
    a = r(19641);
function i() {
    return (0, n.jsx)("div", { className: a.iM });
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t } = e,
                r = l.useMemo(
                    () =>
                        l.Children.map(t, (e) =>
                            (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)("div", { className: a.jf, children: e }), (0, n.jsx)(i, {})],
                            }),
                        ),
                    [t],
                );
            return (0, n.jsx)("div", {
                className: a.qV,
                children: (0, n.jsx)("div", { className: a.Y_, children: r }),
            });
        },
    },
);
