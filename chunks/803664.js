var i = n(477900),
    r = n(582128),
    a = n(855986),
    l = n(192308),
    s = n(477782),
    d = n(49229),
    o = n(327166),
    c = n(994500),
    u = n(287809),
    f = n(792996);
n.d(
    e,
    {},
    {
        A: function (t) {
            let {
                    user: e,
                    location: g = "ContextMenu",
                    onFriendRequestSent: m,
                    onFriendRemove: A,
                    appContext: p,
                    setLoading: b,
                    addFriendLabel: h,
                } = t,
                { id: v, username: x, bot: w } = e,
                C = (0, a.bG)([u.default], () => u.default.getCurrentUser()?.id === v, [v]),
                I = (0, o.D)(v, h),
                [D, F] = (0, a.yK)([c.A], () => [c.A.isFriend(v), c.A.isBlocked(v)], [v]),
                [T, k] = r.useState(!1);
            return w || C
                ? null
                : D
                  ? (0, i.jsx)(s.Dr, {
                        id: "remove-friend",
                        label: f.intl.string(f.t.cvSt1J),
                        action: function () {
                            (0, l.mM)(
                                async () => {
                                    let { ConfirmModal: t } = await Promise.all([
                                        n.e(454048),
                                        n.e(288688),
                                        n.e(304823),
                                        n.e(223976),
                                        n.e(977260),
                                    ]).then(n.bind(n, 397927));
                                    return (e) =>
                                        (0, i.jsx)(t, {
                                            title: f.intl.formatToPlainString(f.t.fPLvZd, { name: x }),
                                            subtitle: f.intl.format(f.t.l5FFq6, { name: x }),
                                            confirmText: f.intl.string(f.t.cvSt1J),
                                            cancelText: f.intl.string(f.t["ETE/oC"]),
                                            onConfirm: () => {
                                                (d.A.removeFriend(v, { location: g }), k(!1), A?.());
                                            },
                                            ...e,
                                        });
                                },
                                { contextKey: null != p ? (0, l.TI)(p) : void 0 },
                            );
                        },
                    })
                  : (0, i.jsx)(s.Dr, {
                        id: "add-friend",
                        label: T ? f.intl.string(f.t.xMH6vD) : I,
                        action: async () => {
                            T ||
                                (b?.(!0),
                                await d.A.addRelationship({ userId: v, context: { location: g } }),
                                k(!0),
                                m?.(),
                                b?.(!1));
                        },
                        disabled: F || (T && !D),
                    });
        },
    },
);
