var e = n(477900),
    i = n(582128),
    a = n(404938),
    r = n(331322),
    u = n(834730),
    c = n(192308),
    s = n(233470),
    o = n(733791),
    d = n(936508),
    f = n(199267),
    g = n(706935),
    A = n(258576),
    m = n(792996);
function v(t) {
    let { project: l, target: n, ...c } = t,
        [d, f] = i.useState(!1),
        [v, h] = i.useState(null),
        C = (0, o.fI)(n),
        x = (0, o.Mi)(n);
    return (0, e.jsx)(a.a, {
        ...c,
        role: "alertdialog",
        title: m.intl.formatToPlainString(A.default.CJBhb2, { name: n.projectName }),
        subtitle: (0, o.J)(n),
        notice: null == v ? void 0 : { message: v, type: "critical", role: "alert" },
        actions: [
            { text: m.intl.string(m.t["ETE/oC"]), variant: "secondary", onClick: c.onClose },
            {
                text: m.intl.string(A.default.aC42bN),
                variant: "critical-primary",
                loading: d,
                disabled: d,
                onClick: () => {
                    (async function () {
                        (f(!0), h(null));
                        let t = await (0, s.xx)(l.id).catch(() => null);
                        (f(!1), t?.ok !== !0) ? h(m.intl.string(A.default["0XDHob"])) : c.onClose();
                    })().catch(() => {});
                },
            },
        ],
        children: (0, e.jsxs)(r.B, {
            gap: 12,
            children: [
                (0, e.jsx)(g.Ay, { items: C }),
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
            if ("delete" === i) return void (0, c.qf)((t) => (0, e.jsx)(v, { ...t, project: l, target: n }));
            let a = (0, d.hJ)(l, n);
            (0, c.qf)((t) => (0, e.jsx)(f.A, { ...t, target: a }));
        },
    },
);
