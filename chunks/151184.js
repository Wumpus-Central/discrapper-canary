n.d(t, { k: () => d });
var a = n(477900),
    r = n(582128),
    i = n(241326),
    l = n(866665),
    s = n(408278),
    o = n(609174),
    u = n(192308),
    c = n(146587);
function d(e) {
    let { onBeforeDelete: t, onAfterDelete: d, variant: m = "overlay-secondary" } = e,
        p = (0, o.Y_)(),
        f = r.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.preventDefault(),
                    (function (e) {
                        let { clips: t, onBeforeDelete: r, onAfterDelete: i } = e;
                        (0, u.mM)(
                            async () => {
                                let { default: e } = await n.e(913367).then(n.bind(n, 223818));
                                return (n) =>
                                    (0, a.jsx)(e, {
                                        clips: t,
                                        ...n,
                                        onBeforeDelete: r,
                                        onAfterDelete: async () => {
                                            (await n.onClose(), i?.());
                                        },
                                    });
                            },
                            { stackingBehavior: "stack" },
                        );
                    })({ clips: [p], onAfterDelete: d, onBeforeDelete: t }));
            },
            [p, d, t],
        );
    return (0, a.jsx)(l.m, {
        text: c.intl.string(c.t.oyYWHE),
        position: "top",
        children: (0, a.jsx)(s.K, {
            onClick: f,
            icon: i.TrashIcon,
            "aria-label": c.intl.string(c.t.oyYWHE),
            variant: m,
            size: "sm",
        }),
    });
}
