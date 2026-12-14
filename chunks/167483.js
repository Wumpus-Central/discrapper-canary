var e = n(477900),
    i = n(582128),
    a = n(404938),
    r = n(331322),
    u = n(834730),
    o = n(192308),
    c = n(233470),
    s = n(733791),
    d = n(936508),
    f = n(199267),
    g = n(706935),
    p = n(258576),
    m = n(146587);
function A(t) {
    let { project: l, target: n, ...o } = t,
        [d, f] = i.useState(!1),
        [A, v] = i.useState(null),
        b = (0, s.fI)(n),
        x = (0, s.Mi)(n);
    return (0, e.jsx)(a.a, {
        ...o,
        role: "alertdialog",
        title: m.intl.formatToPlainString(p.default.CJBhb2, { name: n.projectName }),
        subtitle: (0, s.J)(n),
        notice: null == A ? void 0 : { message: A, type: "critical", role: "alert" },
        actions: [
            { text: m.intl.string(m.t["ETE/oC"]), variant: "secondary", onClick: o.onClose },
            {
                text: m.intl.string(p.default.aC42bN),
                variant: "critical-primary",
                loading: d,
                disabled: d,
                onClick: () => {
                    (async function () {
                        (f(!0), v(null));
                        let t = await (0, c.xx)(l.id).catch(() => null);
                        (f(!1), t?.ok !== !0) ? v(m.intl.string(p.default["0XDHob"])) : o.onClose();
                    })().catch(() => {});
                },
            },
        ],
        children: (0, e.jsxs)(r.B, {
            gap: 12,
            children: [
                (0, e.jsx)(g.Ay, { items: b }),
                null != x ? (0, e.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: x }) : null,
            ],
        }),
    });
}
n.d(
    l,
    {},
    {
        A: function (t) {
            let { project: l, target: n, action: i } = t;
            if ("delete" === i) return void (0, o.qf)((t) => (0, e.jsx)(A, { ...t, project: l, target: n }));
            let a = (0, d.hJ)(l, n);
            (0, o.qf)((t) => (0, e.jsx)(f.A, { ...t, target: a }));
        },
    },
);
