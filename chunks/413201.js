var n = i(477900),
    s = i(582128),
    r = i(858899),
    l = i(962378),
    a = i(253932),
    c = i(365258),
    d = i(929120),
    o = i(481045),
    u = i(146587);
i.d(
    e,
    {},
    {
        default: function (t) {
            let {
                    direction: e,
                    affectedGuildIds: i,
                    settingName: h,
                    mappedActivityValue: f,
                    onClose: j,
                    transitionState: v,
                } = t,
                g = e === c.AI.RESTRICTING,
                { title: x, subtitle: C, confirmText: p, toastContent: m } = (0, c.vz)(g, h),
                I = (0, s.useMemo)(
                    () => () => {
                        (a._Z.updateSetting(f), (0, c.gF)(e, i), (0, r.P0)({ text: m, variant: "success" }));
                    },
                    [f, e, i, m],
                ),
                k = (0, s.useCallback)(() => {
                    (j(), (0, o.L7)());
                }, [j]);
            return (0, n.jsx)(l.u, {
                title: x,
                subtitle: C,
                confirmText: p,
                cancelText: u.intl.string(u.t.X1rGEm),
                variant: "primary",
                onConfirm: I,
                onClose: j,
                transitionState: v,
                children: (0, n.jsx)(d.n, { guildIds: i, direction: e, onClick: k }),
            });
        },
    },
);
