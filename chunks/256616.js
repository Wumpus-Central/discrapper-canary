var e = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(404938),
    u = n(858899),
    c = n(192308),
    o = n(587895),
    s = n(664619),
    d = n(733791),
    f = n(215380),
    g = n(146587);
function p(t) {
    let { project: l, ...n } = t,
        [c, p] = i.useState(!1),
        [A, m] = i.useState(null),
        v = (0, a.bG)([o.A], () => o.A.getApplication(l.application_id)?.name ?? l.name, [l.application_id, l.name]),
        y = g.intl.formatToPlainString(f.default.m8KWic, { app: v });
    return (0, e.jsx)(r.a, {
        ...n,
        role: "alertdialog",
        title: y,
        subtitle: (0, d.G5)(l),
        "aria-label": y,
        notice: null == A ? void 0 : { message: A, type: "critical", role: "alert" },
        actions: [
            { text: g.intl.string(g.t["ETE/oC"]), variant: "secondary", onClick: n.onClose },
            {
                text: g.intl.string(f.default.GqcQyH),
                variant: "critical-primary",
                loading: c,
                disabled: c,
                onClick: () => {
                    (async function () {
                        (p(!0), m(null));
                        let t = await (0, s.qt)(l);
                        (p(!1), t)
                            ? ((0, u.P0)({
                                  text: g.intl.formatToPlainString(f.default.b8LN7N, { app: v }),
                                  variant: "success",
                              }),
                              n.onClose())
                            : m(g.intl.string(f.default["rE/0SD"]));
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
            (0, c.qf)((l) => (0, e.jsx)(p, { ...l, ...t }));
        },
    },
);
