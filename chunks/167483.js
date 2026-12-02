var e = n(477900),
    i = n(582128),
    a = n(189213),
    u = n(331322),
    r = n(834730),
    c = n(192308),
    s = n(233470),
    o = n(733791),
    d = n(936508),
    f = n(199267),
    g = n(706935),
    v = n(258576),
    p = n(792996);
function A(t) {
    let { project: l, target: n, otherTargets: c, ...d } = t,
        [f, A] = i.useState(!1),
        [h, m] = i.useState(null),
        C = (0, o.fI)(n, c),
        x = (0, o.Mi)(n);
    return (0, e.jsx)(a.a, {
        ...d,
        role: "alertdialog",
        title: p.intl.formatToPlainString(v.default.CJBhb2, { name: n.projectName }),
        subtitle: (0, o.J)(n, c),
        notice: null == h ? void 0 : { message: h, type: "critical", role: "alert" },
        actions: [
            { text: p.intl.string(p.t["ETE/oC"]), variant: "secondary", onClick: d.onClose },
            {
                text: p.intl.string(v.default.aC42bN),
                variant: "critical-primary",
                loading: f,
                disabled: f,
                onClick: () => {
                    (async function () {
                        (A(!0), m(null));
                        let t = await (0, s.xx)(l.id).catch(() => null);
                        (A(!1), t?.ok !== !0) ? m(p.intl.string(v.default["0XDHob"])) : d.onClose();
                    })().catch(() => {});
                },
            },
        ],
        children: (0, e.jsxs)(u.B, {
            gap: 12,
            children: [
                (0, e.jsx)(g.Ay, { items: C }),
                null != x ? (0, e.jsx)(r.E, { variant: "body-sm/normal", color: "text-muted", children: x }) : null,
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
            if ("delete" === i) {
                let t = (0, o.zu)(l);
                (0, c.qf)((i) => (0, e.jsx)(A, { ...i, project: l, target: n, otherTargets: t }));
                return;
            }
            let a = (0, d.hJ)(l, n);
            (0, c.qf)((t) => (0, e.jsx)(f.A, { ...t, target: a }));
        },
    },
);
