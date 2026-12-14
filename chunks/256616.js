var e = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(404938),
    u = n(858899),
    o = n(192308),
    c = n(587895),
    s = n(664619),
    d = n(733791),
    f = n(258576),
    g = n(146587);
function p(t) {
    let { project: l, ...n } = t,
        [o, p] = i.useState(!1),
        [m, A] = i.useState(null),
        v = (0, a.bG)([c.A], () => c.A.getApplication(l.application_id)?.name ?? l.name, [l.application_id, l.name]),
        b = g.intl.formatToPlainString(f.default.m8KWic, { app: v });
    return (0, e.jsx)(r.a, {
        ...n,
        role: "alertdialog",
        title: b,
        subtitle: (0, d.G5)(l),
        "aria-label": b,
        notice: null == m ? void 0 : { message: m, type: "critical", role: "alert" },
        actions: [
            { text: g.intl.string(g.t["ETE/oC"]), variant: "secondary", onClick: n.onClose },
            {
                text: g.intl.string(f.default.GqcQyH),
                variant: "critical-primary",
                loading: o,
                disabled: o,
                onClick: () => {
                    (async function () {
                        (p(!0), A(null));
                        let t = await (0, s.qt)(l);
                        (p(!1), t)
                            ? ((0, u.P0)({
                                  text: g.intl.formatToPlainString(f.default.b8LN7N, { app: v }),
                                  variant: "success",
                              }),
                              n.onClose())
                            : A(g.intl.string(f.default["rE/0SD"]));
                    })().catch(() => {});
                },
            },
        ],
    });
}
n.d(
    l,
    {},
    {
        A: function (t) {
            (0, o.qf)((l) => (0, e.jsx)(p, { ...l, ...t }));
        },
    },
);
