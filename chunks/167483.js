var n = e(477900),
    i = e(582128),
    a = e(404938),
    r = e(331322),
    u = e(834730),
    c = e(192308),
    o = e(233470),
    s = e(733791),
    d = e(936508),
    f = e(199267),
    g = e(706935),
    p = e(215380),
    A = e(146587);
function m(t) {
    let { project: l, target: e, ...c } = t,
        [d, f] = i.useState(!1),
        [m, v] = i.useState(null),
        y = (0, s.fI)(e),
        b = (0, s.Mi)(e);
    return (0, n.jsx)(a.a, {
        ...c,
        role: "alertdialog",
        title: A.intl.formatToPlainString(p.default.CJBhb2, { name: e.projectName }),
        subtitle: (0, s.J)(e),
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
        children: (0, n.jsxs)(r.B, {
            gap: 12,
            children: [
                (0, n.jsx)(g.Ay, { items: y }),
                null != b ? (0, n.jsx)(u.E, { variant: "body-sm/normal", color: "text-muted", children: b }) : null,
            ],
        }),
    });
}
e.d(
    l,
    {},
    {
        A: function (t) {
            let { project: l, target: e, action: i } = t;
            if ("delete" === i) return void (0, c.qf)((t) => (0, n.jsx)(m, { ...t, project: l, target: e }));
            let a = (0, d.hJ)(l, e);
            (0, c.qf)((t) => (0, n.jsx)(f.A, { ...t, target: a }));
        },
    },
);
