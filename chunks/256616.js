var e = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(404938),
    u = n(858899),
    c = n(192308),
    o = n(587895),
    s = n(664619),
    d = n(258576),
    f = n(792996);
function g(t) {
    let { project: l, ...n } = t,
        [c, g] = i.useState(!1),
        [p, m] = i.useState(null),
        v = (0, a.bG)([o.A], () => o.A.getApplication(l.application_id)?.name ?? l.name, [l.application_id, l.name]),
        A = f.intl.formatToPlainString(d.default.m8KWic, { app: v });
    return (0, e.jsx)(r.a, {
        ...n,
        role: "alertdialog",
        title: A,
        subtitle: f.intl.string("guild" === l.install_scope ? d.default["6upWvS"] : d.default.wve4kB),
        "aria-label": A,
        notice: null == p ? void 0 : { message: p, type: "critical", role: "alert" },
        actions: [
            { text: f.intl.string(f.t["ETE/oC"]), variant: "secondary", onClick: n.onClose },
            {
                text: f.intl.string(d.default.GqcQyH),
                variant: "critical-primary",
                loading: c,
                disabled: c,
                onClick: () => {
                    (async function () {
                        (g(!0), m(null));
                        let t = await (0, s.qt)(l);
                        (g(!1), t)
                            ? ((0, u.P0)({
                                  text: f.intl.formatToPlainString(d.default.b8LN7N, { app: v }),
                                  variant: "success",
                              }),
                              n.onClose())
                            : m(f.intl.string(d.default["rE/0SD"]));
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
            (0, c.qf)((l) => (0, e.jsx)(g, { ...l, ...t }));
        },
    },
);
