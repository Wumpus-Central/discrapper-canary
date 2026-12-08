var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(613412),
    o = n(837381),
    d = n(935399),
    c = n(855986),
    u = n(113325),
    _ = n(315629),
    E = n(38021),
    A = n(366010),
    f = n(834730),
    h = n(7807),
    I = n(646514),
    p = n(123292),
    m = n(260762),
    g = n(793574),
    T = n(688810),
    S = n(139286),
    N = n(915089),
    C = n(465794),
    O = n(326616),
    R = n(594061),
    L = n(120246),
    y = n(495867),
    b = n(287809),
    D = n(977997),
    v = n(129230),
    P = n(927578),
    M = n(796774),
    U = n(209932),
    w = n(453997),
    G = n(368309),
    x = n(782618),
    k = n(980504),
    F = n(652215),
    B = n(682901),
    V = n(792996),
    H = n(454992);
let j = (0, i.jsx)(_.h, { color: "nitro-pink", offsetBottom: -9, className: H.D7, "aria-hidden": !0 }),
    W = (0, i.jsx)(_.h, { color: "nitro-pink", offsetBottom: -2.125, className: H.D7, "aria-hidden": !0 }),
    Y = r.memo(function (e) {
        let { analyticsLocations: t, voiceGuildId: n } = e,
            { theme: a } = (0, E.wR)(),
            l = (0, O.A)({ location: "soundboard_quick_access_cta", fallback: V.intl.string(V.t.pj0XBN) }),
            { analyticsLocations: o } = (0, T.Ay)(g.A.PREMIUM_UPSELL),
            c = r.useCallback(() => {
                (0, G.p)(t);
            }, [t]);
        (0, d.Ay)(() => {
            v.default.track(F.HAw.PREMIUM_UPSELL_VIEWED, {
                type: B.e.SOUNDBOARD_QUICK_ACCESS_PICKER_UPSELL,
                location_stack: o,
                sku_id: P.Ay.getSkuIdForPremiumType(B.PremiumTypes.TIER_2),
                voice_guild_id: n,
            });
        });
        let u = r.useMemo(
                () => V.intl.format(V.t["tw/SSq"], { nitroTierName: (0, P.Dd)(B.PremiumTypes.TIER_2), onClick: c }),
                [c],
            ),
            _ = (0, i.jsx)(C.A, {
                size: "sm",
                variantOverride: (0, A.q)(a) ? "primary" : void 0,
                subscriptionTier: B.pe.TIER_2,
                buttonTextOverride: l,
                premiumModalAnalyticsLocation: {
                    section: F.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    object: F.ZSU.BUTTON_CTA,
                },
            });
        return (0, i.jsxs)("div", {
            className: s()(H.Sp, (0, A.q)(a) && H.BB),
            children: [
                (0, A.q)(a) ? W : j,
                (0, i.jsx)(f.E, { variant: "body-sm/medium", color: "text-default", children: u }),
                (0, A.q)(a) ? (0, i.jsx)("div", { className: H.xF, children: _ }) : _,
            ],
        });
    });
function K() {
    return (0, i.jsx)("ul", {
        className: H.G2,
        children: Array.from({ length: 6 }).map((e, t) => (0, i.jsx)("li", { className: H.bP }, t)),
    });
}
function $(e) {
    let { channel: t, guildId: n, analyticsLocations: r, sounds: a } = e,
        s = (0, N.GV)(),
        l = (0, m.A)(s),
        d = (0, c.bG)([b.default], () => b.default.getCurrentUser()),
        u = (0, c.bG)([D.A], () => D.A.getVoiceState(n, d?.id ?? "")),
        _ = u?.selfDeaf || u?.mute || u?.suppress;
    return (0, i.jsx)(o.hD, {
        navigator: l,
        children: (0, i.jsx)(o.PR, {
            children: (e) => {
                let { ref: n, ...s } = e;
                return (0, i.jsx)("ul", {
                    ...s,
                    ref: n,
                    className: H.G2,
                    children: a.map((e) =>
                        (0, i.jsx)(
                            x.A,
                            {
                                channel: t,
                                interactive: !_,
                                analyticsLocations: [...r, e.analyticsLocationSection],
                                sound: e,
                                openUpsellForSound: () => (0, G.p)(r),
                            },
                            e.soundId,
                        ),
                    ),
                });
            },
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, guildId: n, analyticsSource: a, openFullPicker: o, showEchoes: d = !1 } = e,
                { analyticsLocations: _ } = (0, T.Ay)(g.A.SOUNDBOARD_QUICK_ACCESS_POPOUT),
                { sounds: E, hasLockedSound: A, isFetching: m } = (0, w.A)({ channel: t, currentGuildId: n }),
                N = (0, c.bG)([y.A], () => y.A.getMediaSessionId()),
                C = (0, c.bG)([U.A], () => U.A.getFavorites().size);
            return (
                (0, S.A)({
                    type: l.ImpressionTypes.POPOUT,
                    name: l.ImpressionNames.SOUNDBOARD_POPOUT,
                    properties: {
                        source: a,
                        guild_id: n,
                        media_session_id: N,
                        favorite_sounds_count: C,
                        type: k.c4.QUICK_ACCESS,
                    },
                }),
                r.useEffect(() => {
                    (M.E7(), R.bW.loadIfNecessary());
                }, []),
                (0, i.jsx)(T.f5, {
                    value: _,
                    children: (0, i.jsxs)(u.lG, {
                        children: [
                            (0, i.jsxs)("div", {
                                className: s()(H.kL, A && H.Dx),
                                children: [
                                    d && null != n ? (0, i.jsx)(L.A, { guildId: n, channelId: t.id }) : null,
                                    (0, i.jsxs)("div", {
                                        className: H.N1,
                                        children: [
                                            (0, i.jsxs)("div", {
                                                className: H.TK,
                                                children: [
                                                    (0, i.jsx)(h.SoundboardIcon, {
                                                        size: "xs",
                                                        color: I.A.colors.ICON_DEFAULT,
                                                    }),
                                                    (0, i.jsx)(f.E, {
                                                        variant: "body-sm/medium",
                                                        color: "text-default",
                                                        children: V.intl.string(V.t["1a/hIV"]),
                                                    }),
                                                ],
                                            }),
                                            (0, i.jsx)(p.Q, {
                                                text: V.intl.string(V.t.hmBVph),
                                                onClick: o,
                                                size: "sm",
                                                variant: "primary",
                                                textVariant: "body-sm/medium",
                                            }),
                                        ],
                                    }),
                                    m
                                        ? (0, i.jsx)(K, {})
                                        : (0, i.jsx)($, { sounds: E, channel: t, guildId: n, analyticsLocations: _ }),
                                ],
                            }),
                            A && (0, i.jsx)(Y, { analyticsLocations: _, voiceGuildId: n }),
                        ],
                    }),
                })
            );
        },
    },
);
