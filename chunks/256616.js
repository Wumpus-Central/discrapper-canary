var n = e(477900),
    i = e(582128),
    a = e(855986),
    r = e(404938),
    u = e(858899),
    c = e(192308),
    o = e(587895),
    s = e(664619),
    d = e(733791),
    f = e(215380),
    g = e(146587);
function p(t) {
    let { project: l, ...e } = t,
        [c, p] = i.useState(!1),
        [A, m] = i.useState(null),
        v = (0, a.bG)([o.A], () => o.A.getApplication(l.application_id)?.name ?? l.name, [l.application_id, l.name]),
        y = g.intl.formatToPlainString(f.default.m8KWic, { app: v });
    return (0, n.jsx)(r.a, {
        ...e,
        role: "alertdialog",
        title: y,
        subtitle: (0, d.G5)(l),
        "aria-label": y,
        notice: null == A ? void 0 : { message: A, type: "critical", role: "alert" },
        actions: [
            { text: g.intl.string(g.t["ETE/oC"]), variant: "secondary", onClick: e.onClose },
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
                              e.onClose())
                            : m(g.intl.string(f.default["rE/0SD"]));
                    })().catch(() => {});
                },
            },
        ],
    });
}
e.d(
    l,
    {},
    {
        A: function (t) {
            (0, c.qf)((l) => (0, n.jsx)(p, { ...l, ...t }));
        },
    },
);
