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
    A = n(834730),
    f = n(7807),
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
    P = n(453997),
    M = n(260533),
    U = n(368309),
    w = n(439096),
    G = n(980504),
    x = n(652215),
    k = n(682901),
    F = n(792996),
    B = n(454992);
let V = (0, i.jsx)(u.h, { color: "nitro-pink", offsetBottom: -9, className: B.D7, "aria-hidden": !0 }),
    H = (0, i.jsx)(u.h, { color: "nitro-pink", offsetBottom: -2.125, className: B.D7, "aria-hidden": !0 }),
    j = r.memo(function (e) {
        let { analyticsLocations: t, voiceGuildId: n } = e,
            { theme: a } = (0, _.wR)(),
            l = (0, S.A)({ location: "soundboard_quick_access_cta", fallback: F.intl.string(F.t.pj0XBN) }),
            { analyticsLocations: d } = (0, m.Ay)(p.A.PREMIUM_UPSELL),
            c = r.useCallback(() => {
                (0, U.p)(t);
            }, [t]);
        (0, o.Ay)(() => {
            L.default.track(x.HAw.PREMIUM_UPSELL_VIEWED, {
                type: k.e.SOUNDBOARD_QUICK_ACCESS_PICKER_UPSELL,
                location_stack: d,
                sku_id: b.Ay.getSkuIdForPremiumType(k.PremiumTypes.TIER_2),
                voice_guild_id: n,
            });
        });
        let u = r.useMemo(
                () => F.intl.format(F.t["tw/SSq"], { nitroTierName: (0, b.Dd)(k.PremiumTypes.TIER_2), onClick: c }),
                [c],
            ),
            f = (0, i.jsx)(T.A, {
                size: "sm",
                variantOverride: (0, E.q)(a) ? "primary" : void 0,
                subscriptionTier: k.pe.TIER_2,
                buttonTextOverride: l,
                premiumModalAnalyticsLocation: {
                    section: x.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    object: x.ZSU.BUTTON_CTA,
                },
            });
        return (0, i.jsxs)("div", {
            className: s()(B.Sp, (0, E.q)(a) && B.BB),
            children: [
                (0, E.q)(a) ? H : V,
                (0, i.jsx)(A.E, { variant: "body-sm/medium", color: "text-default", children: u }),
                (0, E.q)(a) ? (0, i.jsx)("div", { className: B.xF, children: f }) : f,
            ],
        });
    });
function W() {
    return (0, i.jsx)("ul", {
        className: B.G2,
        children: Array.from({ length: 6 }).map((e, t) => (0, i.jsx)("li", { className: B.bP }, t)),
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
                { sounds: L, hasLockedSound: b, isFetching: U } = (0, P.A)({ channel: a, currentGuildId: o }),
                x = (0, d.bG)([O.A], () => O.A.getMediaSessionId()),
                k = (0, d.bG)([v.A], () => v.A.getFavorites().size),
                V =
                    ((t = (0, d.bG)([R.default], () => R.default.getCurrentUser())),
                    (n = (0, d.bG)([y.A], () => y.A.getVoiceState(o, t?.id ?? ""))),
                    n?.selfDeaf !== !0 && n?.mute !== !0 && n?.suppress !== !0),
                H = null != T,
                Y = b && !H,
                K = H || Y;
            return (
                (0, g.A)({
                    type: l.ImpressionTypes.POPOUT,
                    name: l.ImpressionNames.SOUNDBOARD_POPOUT,
                    properties: {
                        source: u,
                        guild_id: o,
                        media_session_id: x,
                        favorite_sounds_count: k,
                        type: G.c4.QUICK_ACCESS,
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
                                className: s()(B.kL, K && B.Dx),
                                children: [
                                    E && null != o ? (0, i.jsx)(C.A, { guildId: o, channelId: a.id }) : null,
                                    (0, i.jsxs)("div", {
                                        className: B.N1,
                                        children: [
                                            (0, i.jsxs)("div", {
                                                className: B.TK,
                                                children: [
                                                    (0, i.jsx)(f.SoundboardIcon, {
                                                        size: "xs",
                                                        color: h.A.colors.ICON_DEFAULT,
                                                    }),
                                                    (0, i.jsx)(A.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        children: F.intl.string(F.t["1a/hIV"]),
                                                    }),
                                                ],
                                            }),
                                            (0, i.jsx)(I.Q, {
                                                text: F.intl.string(F.t.hmBVph),
                                                onClick: _,
                                                size: "sm",
                                                variant: "primary",
                                                textVariant: "body-sm/medium",
                                            }),
                                        ],
                                    }),
                                    U
                                        ? (0, i.jsx)(W, {})
                                        : (0, i.jsx)(w.A, {
                                              sounds: L,
                                              channel: a,
                                              isInteractive: V,
                                              analyticsLocations: S,
                                          }),
                                ],
                            }),
                            null != T &&
                                (0, i.jsx)(M.A, {
                                    channel: a,
                                    isInteractive: V,
                                    analyticsLocations: S,
                                    onViewClick: T,
                                }),
                            Y && (0, i.jsx)(j, { analyticsLocations: S, voiceGuildId: o }),
                        ],
                    }),
                })
            );
        },
    },
);
