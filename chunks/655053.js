var i = n(477900),
    r = n(582128),
    a = n(683071),
    s = n(592551);
n.d(
    t,
    {},
    {
        i: function (e) {
            let { message: t, type: n, role: l } = e,
                o = null == t || 0 === t.length || null == n,
                [d, u] = r.useState(n ?? "info"),
                [c, _] = r.useState(t ?? ""),
                [E, f] = r.useState(l ?? "status");
            return (
                r.useEffect(() => {
                    (null != n && u(n), null != t && _(t), null != l && f(l));
                }, [n, t, l]),
                (0, i.jsx)("div", {
                    className: o ? s.sectionHidden : s.section,
                    children: (0, i.jsx)(a.w, { type: d, hidden: o, message: c, role: E }),
                })
            );
        },
    },
);
