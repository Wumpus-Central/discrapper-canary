var n = e(477900),
    i = e(582128),
    a = e(189213),
    r = e(331322),
    u = e(834730),
    c = e(192308),
    s = e(233470),
    o = e(733791),
    d = e(936508),
    f = e(199267),
    g = e(706935),
    A = e(258576),
    h = e(792996);
function m(t) {
    let { project: l, target: e, otherTargets: c, ...d } = t,
        [f, m] = i.useState(!1),
        [v, C] = i.useState(null),
        x = (0, o.fI)(e, c),
        b = (0, o.Mi)(e);
    return (0, n.jsx)(a.a, {
        ...d,
        role: "alertdialog",
        title: h.intl.formatToPlainString(A.default.CJBhb2, { name: e.projectName }),
        subtitle: (0, o.J)(e, c),
        notice: null == v ? void 0 : { message: v, type: "critical", role: "alert" },
        actions: [
            { text: h.intl.string(h.t["ETE/oC"]), variant: "secondary", onClick: d.onClose },
            {
                text: h.intl.string(A.default.aC42bN),
                variant: "critical-primary",
                loading: f,
                disabled: f,
                onClick: () => {
                    (async function () {
                        (m(!0), C(null));
                        let t = await (0, s.xx)(l.id).catch(() => null);
                        (m(!1), t?.ok !== !0) ? C(h.intl.string(A.default["0XDHob"])) : d.onClose();
                    })().catch(() => {});
                },
            },
        ],
        children: (0, n.jsxs)(r.B, {
            gap: 12,
            children: [
                (0, n.jsx)(g.Ay, { items: x }),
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
            if ("delete" === i) {
                let t = (0, o.zu)(l);
                (0, c.qf)((i) => (0, n.jsx)(m, { ...i, project: l, target: e, otherTargets: t }));
                return;
            }
            let a = (0, d.hJ)(l, e);
            (0, c.qf)((t) => (0, n.jsx)(f.A, { ...t, target: a }));
        },
    },
);
