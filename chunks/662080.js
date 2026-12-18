var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(613412),
    o = n(935399),
    d = n(855986),
    c = n(113325),
    u = n(315629),
    _ = n(38021),
    E = n(366010),
    f = n(834730),
    A = n(7807),
    h = n(646514),
    I = n(123292),
    p = n(793574),
    m = n(688810),
    g = n(139286),
    T = n(465794),
    S = n(326616),
    N = n(594061),
    C = n(120246),
    O = n(495867),
    R = n(287809),
    y = n(977997),
    L = n(129230),
    b = n(927578),
    D = n(796774),
    v = n(209932),
    P = n(895220),
    M = n(453997),
    U = n(260533),
    w = n(368309),
    G = n(439096),
    x = n(980504),
    k = n(652215),
    F = n(682901),
    B = n(146587),
    V = n(454992);
let H = (0, i.jsx)(u.h, { color: "nitro-pink", offsetBottom: -9, className: V.D7, "aria-hidden": !0 }),
    j = (0, i.jsx)(u.h, { color: "nitro-pink", offsetBottom: -2.125, className: V.D7, "aria-hidden": !0 }),
    W = r.memo(function (e) {
        let { analyticsLocations: t, voiceGuildId: n } = e,
            { theme: a } = (0, _.wR)(),
            l = (0, S.A)({ location: "soundboard_quick_access_cta", fallback: B.intl.string(B.t.pj0XBN) }),
            { analyticsLocations: d } = (0, m.Ay)(p.A.PREMIUM_UPSELL),
            c = r.useCallback(() => {
                (0, w.p)(t);
            }, [t]);
        (0, o.Ay)(() => {
            L.default.track(k.HAw.PREMIUM_UPSELL_VIEWED, {
                type: F.e.SOUNDBOARD_QUICK_ACCESS_PICKER_UPSELL,
                location_stack: d,
                sku_id: b.Ay.getSkuIdForPremiumType(F.PremiumTypes.TIER_2),
                voice_guild_id: n,
            });
        });
        let u = r.useMemo(
                () => B.intl.format(B.t["tw/SSq"], { nitroTierName: (0, b.Dd)(F.PremiumTypes.TIER_2), onClick: c }),
                [c],
            ),
            A = (0, i.jsx)(T.A, {
                size: "sm",
                variantOverride: (0, E.q)(a) ? "primary" : void 0,
                subscriptionTier: F.pe.TIER_2,
                buttonTextOverride: l,
                premiumModalAnalyticsLocation: {
                    section: k.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    object: k.ZSU.BUTTON_CTA,
                },
            });
        return (0, i.jsxs)("div", {
            className: s()(V.Sp, (0, E.q)(a) && V.BB),
            children: [
                (0, E.q)(a) ? j : H,
                (0, i.jsx)(f.E, { variant: "body-sm/medium", color: "text-default", children: u }),
                (0, E.q)(a) ? (0, i.jsx)("div", { className: V.xF, children: A }) : A,
            ],
        });
    });
function Y() {
    return (0, i.jsx)("ul", {
        className: V.G2,
        children: Array.from({ length: 6 }).map((e, t) => (0, i.jsx)("li", { className: V.bP }, t)),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                n,
                {
                    channel: a,
                    guildId: o,
                    analyticsSource: u,
                    openFullPicker: _,
                    showEchoes: E = !1,
                    onNitroSoundsTakeoverViewClick: T,
                } = e,
                { analyticsLocations: S } = (0, m.Ay)(p.A.SOUNDBOARD_QUICK_ACCESS_POPOUT),
                { sounds: L, hasLockedSound: b, isFetching: w } = (0, M.A)({ channel: a, currentGuildId: o }),
                k = (0, d.bG)([O.A], () => O.A.getMediaSessionId()),
                F = (0, d.bG)([v.A], () => v.A.getFavorites().size),
                H =
                    ((t = (0, d.bG)([R.default], () => R.default.getCurrentUser())),
                    (n = (0, d.bG)([y.A], () => y.A.getVoiceState(o, t?.id ?? ""))),
                    n?.selfDeaf !== !0 && n?.mute !== !0 && n?.suppress !== !0),
                j = null != T,
                K = b && !j,
                $ = j || K,
                z = (0, P.A)(x._T);
            return (
                (0, g.A)({
                    type: l.ImpressionTypes.POPOUT,
                    name: l.ImpressionNames.SOUNDBOARD_POPOUT,
                    properties: {
                        source: u,
                        guild_id: o,
                        media_session_id: k,
                        favorite_sounds_count: F,
                        type: x.c4.QUICK_ACCESS,
                        premium_default_sounds_shown: j && z.length > 0,
                    },
                }),
                r.useEffect(() => {
                    (D.E7(), N.bW.loadIfNecessary());
                }, []),
                (0, i.jsx)(m.f5, {
                    value: S,
                    children: (0, i.jsxs)(c.lG, {
                        children: [
                            (0, i.jsxs)("div", {
                                className: s()(V.kL, $ && V.Dx),
                                children: [
                                    E && null != o ? (0, i.jsx)(C.A, { guildId: o, channelId: a.id }) : null,
                                    (0, i.jsxs)("div", {
                                        className: V.N1,
                                        children: [
                                            (0, i.jsxs)("div", {
                                                className: V.TK,
                                                children: [
                                                    (0, i.jsx)(A.SoundboardIcon, {
                                                        size: "xs",
                                                        color: h.A.colors.ICON_DEFAULT,
                                                    }),
                                                    (0, i.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        children: B.intl.string(B.t["1a/hIV"]),
                                                    }),
                                                ],
                                            }),
                                            (0, i.jsx)(I.Q, {
                                                text: B.intl.string(B.t.hmBVph),
                                                onClick: _,
                                                size: "sm",
                                                variant: "primary",
                                                textVariant: "body-sm/medium",
                                            }),
                                        ],
                                    }),
                                    w
                                        ? (0, i.jsx)(Y, {})
                                        : (0, i.jsx)(G.A, {
                                              sounds: L,
                                              channel: a,
                                              isInteractive: H,
                                              analyticsLocations: S,
                                          }),
                                ],
                            }),
                            null != T &&
                                (0, i.jsx)(U.A, {
                                    channel: a,
                                    isInteractive: H,
                                    analyticsLocations: S,
                                    onViewClick: T,
                                }),
                            K && (0, i.jsx)(W, { analyticsLocations: S, voiceGuildId: o }),
                        ],
                    }),
                })
            );
        },
    },
);
