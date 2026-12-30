var e = n(477900),
    i = n(582128),
    a = n(404938),
    r = n(331322),
    u = n(834730),
    c = n(192308),
    o = n(233470),
    s = n(733791),
    d = n(936508),
    f = n(199267),
    g = n(706935),
    p = n(215380),
    A = n(146587);
function m(t) {
    let { project: l, target: n, ...c } = t,
        [d, f] = i.useState(!1),
        [m, v] = i.useState(null),
        y = (0, s.fI)(n),
        b = (0, s.Mi)(n);
    return (0, e.jsx)(a.a, {
        ...c,
        role: "alertdialog",
        title: A.intl.formatToPlainString(p.default.CJBhb2, { name: n.projectName }),
        subtitle: (0, s.J)(n),
        notice: null == m ? void 0 : { message: m, type: "critical", role: "alert" },
        actions: [
            { text: A.intl.string(A.t["ETE/oC"]), variant: "secondary", onClick: c.onClose },
            {
                text: A.intl.string(p.default.aC42bN),
                variant: "critical-primary",
                loading: d,
                disabled: d,
                onClick: () => {
                    (async function () {
                        (f(!0), v(null));
                        let t = await (0, o.xx)(l.id).catch(() => null);
                        (f(!1), t?.ok !== !0) ? v(A.intl.string(p.default["0XDHob"])) : c.onClose();
                    })().catch(() => {});
                },
            },
        ],
        children: (0, e.jsxs)(r.B, {
            gap: 12,
            children: [
                (0, e.jsx)(g.Ay, { items: y }),
                null != b ? (0, e.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: b }) : null,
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
            if ("delete" === i) return void (0, c.qf)((t) => (0, e.jsx)(m, { ...t, project: l, target: n }));
            let a = (0, d.hJ)(l, n);
            (0, c.qf)((t) => (0, e.jsx)(f.A, { ...t, target: a }));
        },
    },
);
