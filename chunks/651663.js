var a = n(477900),
    r = n(582128),
    s = n(575593),
    i = n(855986),
    l = n(778712),
    d = n(534514),
    u = n(834730),
    o = n(43990),
    c = n(631670),
    m = n(162232),
    g = n(674658),
    h = n(435911),
    A = n(84540),
    f = n(836602),
    p = n(287809),
    v = n(856383),
    x = n(449010),
    C = n(506988),
    j = n(859799),
    k = n(760914),
    R = n(417404),
    w = n(280249),
    E = n(670092),
    D = n(577090),
    S = n(792996),
    _ = n(928213);
function I(e) {
    let { quest: t, avatarDeco: n, onUseNow: r, user: s, mode: i } = e,
        c = (0, k.tW)(t, k.fY.REWARD).url,
        g = (0, j.FA)(t.config),
        h = s.avatarDecoration?.skuId != null && s.avatarDecoration.skuId === n?.skuId;
    return (0, a.jsxs)("div", {
        className: _.hQ,
        children: [
            (0, a.jsx)("div", {
                className: _.i1,
                children: (0, a.jsx)(m.A, {
                    user: s,
                    guildId: null,
                    avatarDecorationOverride: n,
                    avatarSize: l._3.SIZE_152,
                    questPreviewRewardAssetUrl: c,
                }),
            }),
            (0, a.jsxs)("div", {
                className: _.dD,
                children: [
                    (0, a.jsx)(d.D, {
                        variant: "heading-xl/semibold",
                        color: "text-strong",
                        className: _.R_,
                        children: S.intl.string(S.t["0/Yz+Y"]),
                    }),
                    (0, a.jsx)(u.E, { variant: "body-sm/medium", color: "text-subtle", children: g }),
                ],
            }),
            (0, a.jsx)(o.$, {
                variant: "secondary",
                size: "sm",
                text: h ? S.intl.string(S.t.hjaYYn) : S.intl.string(S.t.MAS7uK),
                loading: "applying" === i,
                disabled: "claimed" !== i || h,
                onClick: r,
                fullWidth: !0,
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    initialQuest: t,
                    questSeriesHero: n,
                    onClose: l,
                    transitionState: d,
                    preview: u,
                    location: o,
                    sourceQuestContent: m,
                } = e,
                k = (0, j.Kf)(t, n),
                S = r.useMemo(() => (0, R.nj)(k.config), [k]),
                _ = (0, i.bG)([p.default], () => p.default.getCurrentUser()),
                [b, y] = (function (e) {
                    let { product: t, isFetching: n } = (0, g.q)(e),
                        a = r.useMemo(
                            () =>
                                null == t || n ? null : (t.items.find((e) => e.type === s.R.AVATAR_DECORATION) ?? null),
                            [t, n],
                        );
                    return [
                        a,
                        async function () {
                            if (null == a)
                                return (
                                    v.A.addBreadcrumb({ message: "Error saving avatar decoration; it is null" }), !1
                                );
                            (0, A.p)({ avatarDecoration: a });
                            let e = f.A.getPendingChanges(),
                                t = (0, h.Sk)(e),
                                n = await (0, c._L)(t);
                            return ((0, c.pZ)(), !!n?.ok);
                        },
                    ];
                })(S?.skuId ?? null),
                L = k.userStatus?.claimedAt != null,
                N = !u && !L,
                [O, Y] = r.useState(N ? "loading" : "claimed");
            r.useEffect(() => {
                N &&
                    "loading" === O &&
                    (0, x.UA)(k.id, C.pY.CROSS_PLATFORM, o, n)
                        .then(() => Y("claimed"))
                        .catch(() => Y("error"));
            }, [k.id, o, N, O, n]);
            let q = !0 === u && null === b && S?.skuId !== "",
                M = null == _,
                T = M || (null == b && !0 !== u) || q || "loading" === O,
                U = "error" === O || null == S;
            return (0, a.jsx)(E.A, {
                questSeriesHero: n,
                onClose: l,
                transitionState: d,
                quest: k,
                sourceQuestContent: m,
                location: D.rE.COLLECTIBLE_REWARD_MODAL,
                isRewardContentLoading: T,
                rewardContentHasError: U,
                rewardContent:
                    U || M
                        ? null
                        : (0, a.jsx)(w.A, {
                              rewardName: S.messages.name,
                              children: (0, a.jsx)(I, {
                                  quest: k,
                                  avatarDeco: b,
                                  user: _,
                                  mode: O,
                                  onUseNow: async function () {
                                      (Y("applying"), Y((await y()) ? "applied" : "claimed"));
                                  },
                              }),
                          }),
            });
        },
    },
);
