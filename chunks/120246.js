(n.d(t, { A: () => eC }), n(321073));
var l,
    i = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    o = n(575675),
    u = n(855986),
    c = n(778712),
    d = n(97808),
    h = n(954040),
    f = n(866665),
    m = n(939249),
    p = n(834730),
    g = n(866323),
    x = n(565645),
    S = n(114166),
    E = n(793574),
    y = n(688810),
    A = n(209932),
    C = n(316747),
    I = n(73153),
    b = n(734057),
    N = n(927813),
    v = n(714736);
n(980504);
let T = 7.5 * N.A.Millis.SECOND,
    k = new Map(),
    _ = new Map(),
    j = new Map();
class R extends u.Ay.Store {
    initialize() {
        this.waitFor(b.A);
    }
    static displayName = "SoundboardEchoStore";
    getActiveSoundboardEchoes() {
        return k;
    }
    getExpiredSoundboardEchoes() {
        return _;
    }
    getSoundboardEcho(e) {
        return k.get(e);
    }
    isSoundboardEchoFresh(e) {
        let t = k.get(e);
        return null != t && Date.now() - t.lastPlayedAt < T;
    }
}
let O = new R(I.h, {
    VOICE_CHANNEL_EFFECT_SEND: function (e) {
        let {
            soundId: t,
            channelId: n,
            userId: l,
            authorId: i,
            sourceGuildId: r,
            soundName: s,
            emoji: a,
            soundVolume: o,
            isEcho: u,
        } = e;
        if (null == t || null == s) return !1;
        let c = b.A.getChannel(n)?.getGuildId();
        if (null == c) return !1;
        let { enabled: d } = (0, v.j)(c, "handleSoundPlayStart");
        if (!d) return !1;
        let h = {
            soundId: t,
            name: s,
            guildId: r ?? "0",
            emojiId: a?.id ?? void 0,
            emojiName: a?.name,
            emojiAnimated: a?.animated ?? void 0,
            available: !0,
            userId: l,
            volume: o ?? 1,
        };
        !(function (e) {
            let t,
                n,
                { soundId: l, sound: i, authorId: r, playedByUserId: s, isEcho: a } = e,
                o = k.get(l),
                u = Date.now(),
                c = new Map(k);
            if (null == o) {
                if (
                    (c.set(l, {
                        sound: i,
                        count: 1,
                        authorId: r,
                        playedByUserIds: new Set([s]),
                        mostRecentPlayedByUserId: a ? s : null,
                        lastPlayedAt: u,
                        startedAt: u,
                    }),
                    _.has(l))
                ) {
                    let e = new Map(_);
                    (e.delete(l), (_ = e));
                }
            } else
                c.set(l, {
                    ...o,
                    count: o.count + 1,
                    playedByUserIds: o.playedByUserIds.add(s),
                    mostRecentPlayedByUserId: s === r ? o.mostRecentPlayedByUserId : s,
                    lastPlayedAt: u,
                });
            ((k = c),
                null != (t = j.get(l)) && clearTimeout(t),
                (n = setTimeout(() => {
                    I.h.dispatch({ type: "SOUNDBOARD_ECHO_EXPIRED", soundId: l });
                }, T)),
                j.set(l, n));
        })({ soundId: t, sound: h, authorId: i ?? l, playedByUserId: l, isEcho: u });
    },
    VOICE_CHANNEL_SELECT: function (e) {
        let { currentVoiceChannelId: t, channelId: n } = e;
        if (t === n) return !1;
        (j.forEach(clearTimeout), j.clear(), (_ = new Map()), (k = new Map()));
    },
    SOUNDBOARD_ECHO_EXPIRED: function (e) {
        let { soundId: t } = e,
            n = k.get(t);
        if (null == n) return !1;
        (j.delete(t), (_ = new Map(_).set(t, n)));
        let l = new Map(k);
        (l.delete(t), (k = l));
    },
});
var P = n(173660),
    L = n(24898),
    w = n(994500),
    D = n(287809),
    M = n(977997),
    U = n(562153),
    V = n(427262),
    F = n(435558),
    W = n.n(F),
    B = n(111159),
    G = n(952270),
    K = n(320448),
    H = n(964486),
    z = n(624793),
    q = n(682163),
    Q = n(465794),
    $ = n(796774),
    Z = n(71393),
    X = n(449054),
    Y = n(927578),
    J = n(495867),
    ee = n(129230),
    et = n(652215),
    en = n(682901),
    el = (((l = {}).HOVER = "hover"), (l.SEE_MORE_DETAILS = "see_more_details"), l);
let ei = new Set();
function er(e, t) {
    let { sound: n, startedAt: l } = t,
        i = `${e}:${n.soundId}:${l}`;
    return !ei.has(i) && (ei.add(i), !0);
}
function es(e) {
    let { action: t, guildId: n, channelId: l, echo: i, sourceGuildState: r, analyticsLocations: s } = e;
    if (!er(`${et.HAw.SOUNDBOARD_ECHO_SOUND_DETAILS_VIEWED}:${t}`, i)) return;
    let { sound: a } = i;
    ee.default.track(et.HAw.SOUNDBOARD_ECHO_SOUND_DETAILS_VIEWED, {
        action: t,
        voice_guild_id: n,
        channel_id: l,
        sound_id: a.soundId,
        source_guild_id: a.guildId,
        source_guild_state: r,
        location_stack: s,
    });
}
var ea = n(146587),
    eo = n(858981);
function eu(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: eo.wt,
        children: [
            t,
            (0, i.jsxs)("div", {
                className: eo.FS,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/medium", children: n }),
                    (0, i.jsx)(p.E, { variant: "body-xs/medium", color: "text-muted", children: l }),
                ],
            }),
        ],
    });
}
function ec(e) {
    let { sourceGuildName: t, isExternal: n } = e,
        { analyticsLocations: l } = (0, y.Ay)(E.A.SOUNDBOARD_ECHO, E.A.PREMIUM_UPSELL);
    return (
        (0, H.Ay)(() => {
            !(function (e) {
                let { isExternal: t, analyticsLocations: n } = e;
                ee.default.track(et.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: en.e.SOUNDBOARD_ECHO_SOUND_DETAILS_UPSELL,
                    is_external: t,
                    location_stack: n,
                    sku_id: Y.Ay.getSkuIdForPremiumType(en.PremiumTypes.TIER_2),
                    voice_guild_id: J.A.getGuildId() ?? null,
                });
            })({ isExternal: n, analyticsLocations: l });
        }),
        (0, i.jsx)(y.f5, {
            value: l,
            children: (0, i.jsxs)("div", {
                className: eo.Kt,
                children: [
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: ea.intl.format(ea.t["/ZJIuo"], { guildName: t }),
                    }),
                    (0, i.jsx)(Q.A, {
                        size: "sm",
                        fullWidth: !0,
                        subscriptionTier: en.pe.TIER_2,
                        buttonTextOverride: ea.intl.string(ea.t.pj0XBN),
                    }),
                ],
            }),
        })
    );
}
function ed(e) {
    let { sourceGuild: t } = e,
        n = r.useCallback(() => {
            (0, X.Z2)(t.id, {});
        }, [t.id]);
    return (0, i.jsxs)("div", {
        className: eo.Ae,
        children: [
            (0, i.jsx)(m.D, {
                onClick: n,
                className: eo.vk,
                children: (0, i.jsx)(p.E, { variant: "body-sm/medium", children: ea.intl.string(ea.t.BETi5Z) }),
            }),
            (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: ea.intl.string(ea.t.QzKwEQ) }),
        ],
    });
}
function eh(e) {
    let { guildId: t, channelId: n, sound: l, startedAt: s } = e,
        a = (function (e) {
            let { guildId: t, soundId: n } = e,
                l = "0" === t,
                i = (0, u.bG)([Z.A], () => Z.A.getGuild(t)),
                [s, a] = r.useState(),
                o = !l && null == i;
            return (
                r.useEffect(() => {
                    o &&
                        (0, $.nh)(n, t)
                            .catch(() => null)
                            .then(a);
                }, [o, n, t]),
                r.useMemo(
                    () =>
                        l
                            ? { state: "DEFAULT_SOUND" }
                            : null != i
                              ? { state: "MEMBER", sourceGuild: z.GO.createFromGuildRecord(i) }
                              : void 0 === s
                                ? { state: "LOADING" }
                                : null == s
                                  ? { state: "UNAVAILABLE" }
                                  : { state: "DISCOVERABLE", sourceGuild: z.GO.createFromDiscoverableGuild(s) },
                    [l, i, s],
                )
            );
        })(l),
        o = (0, u.bG)([D.default], () => Y.Ay.canUseSoundboardEverywhere(D.default.getCurrentUser())),
        { analyticsLocations: c } = (0, y.Ay)();
    switch (
        (r.useEffect(() => {
            "LOADING" !== a.state &&
                es({
                    action: el.SEE_MORE_DETAILS,
                    guildId: t,
                    channelId: n,
                    echo: { sound: l, startedAt: s },
                    sourceGuildState: a.state.toLowerCase(),
                    analyticsLocations: c,
                });
        }, [c, n, t, l, a.state, s]),
        a.state)
    ) {
        case "LOADING":
            return (0, i.jsxs)("div", {
                className: eo.wt,
                children: [(0, i.jsx)("div", { className: eo.EQ }), (0, i.jsx)("div", { className: eo.jC })],
            });
        case "DEFAULT_SOUND":
            return (0, i.jsx)(eu, {
                icon: (0, i.jsx)("div", {
                    className: eo.EQ,
                    children: (0, i.jsx)(B.ClydeIcon, { size: "refresh_sm" }),
                }),
                title: ea.intl.string(ea.t.rWPrJC),
                description: ea.intl.string(ea.t.ixMwGl),
            });
        case "UNAVAILABLE":
            return (0, i.jsx)(eu, {
                icon: (0, i.jsx)("div", {
                    className: eo.EQ,
                    children: (0, i.jsx)(G.EyeSlashIcon, { size: "refresh_sm" }),
                }),
                title: ea.intl.string(ea.t.T7AWtb),
                description: ea.intl.string(ea.t.Z4UD3R),
            });
        case "MEMBER":
            let { sourceGuild: d } = a;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(eu, {
                        icon: (0, i.jsx)(q.Ay, { size: q.Ay.Sizes.MEDIUM, guild: d, active: !0 }),
                        title: d.name,
                        description: ea.intl.string(ea.t.l3QzyC),
                    }),
                    !o && (0, i.jsx)(ec, { sourceGuildName: d.name, isExternal: d.id !== t }),
                ],
            });
        case "DISCOVERABLE": {
            let { sourceGuild: e } = a;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(eu, {
                        icon: (0, i.jsx)(q.Ay, { size: q.Ay.Sizes.MEDIUM, guild: e, active: !0 }),
                        title: e.name,
                        description: ea.intl.string(ea.t.s5No7R),
                    }),
                    (0, i.jsx)(ed, { sourceGuild: e }),
                ],
            });
        }
    }
}
function ef(e) {
    let { guildId: t, channelId: n, sound: l, playedByUserIds: s, startedAt: a } = e,
        { emojiId: o, emojiName: c, emojiAnimated: d, name: h } = l,
        f = (function (e) {
            let { playedByUserIds: t, guildId: n, channelId: l } = e,
                i = t.size,
                r = (0, u.yK)([D.default, w.A], () =>
                    W()(Array.from(t))
                        .reject((e) => w.A.isBlockedOrIgnored(e))
                        .take(3)
                        .map((e) => {
                            let t = D.default.getUser(e);
                            return U.Ay.getName(n, l, t);
                        })
                        .value(),
                ),
                s = i - r.length;
            if (1 === r.length)
                if (s > 0) return ea.intl.formatToPlainString(ea.t.EXaquk, { a: r[0], n: s });
                else return ea.intl.formatToPlainString(ea.t["DU+Rd+"], { a: r[0] });
            if (2 === r.length)
                if (s > 0) return ea.intl.formatToPlainString(ea.t.EO8JM8, { a: r[0], b: r[1], n: s });
                else return ea.intl.formatToPlainString(ea.t.qr8Cg3, { a: r[0], b: r[1] });
            return 3 !== r.length
                ? ea.intl.formatToPlainString(ea.t.P5JeeM, { n: s })
                : s > 0
                  ? ea.intl.formatToPlainString(ea.t["+z+JUw"], { a: r[0], b: r[1], c: r[2], n: s })
                  : ea.intl.formatToPlainString(ea.t["3Zq6FM"], { a: r[0], b: r[1], c: r[2] });
        })({ playedByUserIds: s, guildId: t, channelId: n }),
        [g, S] = r.useState(!1),
        E = r.useCallback((e) => e?.focus(), []),
        { analyticsLocations: A } = (0, y.Ay)();
    return (
        (0, H.Ay)(() => {
            es({ action: el.HOVER, guildId: t, channelId: n, echo: { sound: l, startedAt: a }, analyticsLocations: A });
        }),
        (0, i.jsxs)("div", {
            className: eo.kL,
            children: [
                (0, i.jsx)("div", {
                    className: eo.r,
                    children: (0, i.jsx)(eu, {
                        icon:
                            null != c || null != o
                                ? (0, i.jsx)(x.A, { className: eo.Zg, emojiId: o, emojiName: c, animated: d })
                                : null,
                        title: h,
                        description: f,
                    }),
                }),
                g
                    ? (0, i.jsx)("div", {
                          ref: E,
                          tabIndex: -1,
                          className: eo.bT,
                          children: (0, i.jsx)(eh, { guildId: t, channelId: n, sound: l, startedAt: a }, l.soundId),
                      })
                    : (0, i.jsx)("div", {
                          className: eo.x_,
                          children: (0, i.jsxs)(m.D, {
                              onClick: () => S(!0),
                              className: eo.vk,
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/medium",
                                      children: ea.intl.string(ea.t["UQT3/h"]),
                                  }),
                                  (0, i.jsx)(K.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                              ],
                          }),
                      }),
            ],
        })
    );
}
var em = n(559949),
    ep = n(73392),
    eg = n(889053);
let ex = [100, 200, 366, 513, 789, 1e3, 5e3, 1e4, 1e5, 1 / 0];
function eS(e) {
    let { guildId: t, channelId: n, echo: l } = e,
        { count: s, sound: u, startedAt: c } = l,
        [d, h] = r.useState(!1),
        [f, m] = r.useState(null),
        [p, x] = r.useState({}),
        S = r.useRef(null),
        A = r.useRef(null),
        { analyticsLocations: C } = (0, y.Ay)(E.A.SOUNDBOARD_ECHO),
        I = (0, g.p)(d, {
            from: { scale: 0, opacity: 0 },
            enter: { scale: 1, opacity: 1 },
            leave: { scale: 1, opacity: 0 },
            config: o.config.stiff,
        });
    (r.useEffect(() => {
        let e = ex.findIndex((e) => s < e) - 1;
        if (null != A.current && null != e && e > A.current) {
            let l, i;
            (null != S.current && clearTimeout(S.current),
                m(ex[e]),
                h(!0),
                x(
                    ((l = Math.floor(200 * Math.random()) + -100),
                    (i = 5 * e + 40),
                    {
                        transform: `rotate(${Math.floor(25 * Math.random()) - 12.5}deg)`,
                        top: -(Math.floor(80 * Math.random()) + 20),
                        left: `calc(50% - 300px + ${l}px)`,
                        fontSize: `${i}px`,
                        lineHeight: `${i}px`,
                    }),
                ),
                (A.current = e),
                (function (e) {
                    let { guildId: t, channelId: n, echo: l, combo: i, analyticsLocations: r } = e;
                    if (!er(`${et.HAw.SOUNDBOARD_ECHO_COMBO_VIEWED}:${i}`, l)) return;
                    let { sound: s } = l;
                    ee.default.track(et.HAw.SOUNDBOARD_ECHO_COMBO_VIEWED, {
                        voice_guild_id: t,
                        channel_id: n,
                        sound_id: s.soundId,
                        source_guild_id: s.guildId,
                        combo: i,
                        location_stack: r,
                    });
                })({ guildId: t, channelId: n, echo: { sound: u, startedAt: c }, combo: ex[e], analyticsLocations: C }),
                (S.current = setTimeout(() => {
                    h(!1);
                }, 1500)));
        }
        A.current = e;
    }, [C, n, s, t, u, c]),
        r.useEffect(
            () => () => {
                null != S.current && clearTimeout(S.current);
            },
            [],
        ));
    let { className: b } = (0, ep.p)(em.x.PIXELIFY);
    return I((e, t) =>
        t
            ? (0, i.jsx)(o.animated.div, {
                  className: eg.G,
                  style: { "--custom-echo-text-width": "600px", ...p, ...e },
                  children: (0, i.jsx)("div", {
                      className: a()(eg._, b),
                      children: (function (e) {
                          switch (e) {
                              case 100:
                                  return ea.intl.string(ea.t["ZctfZ/"]);
                              case 200:
                                  return ea.intl.string(ea.t.LKiPeX);
                              case 366:
                                  return ea.intl.string(ea.t.KiYrRC);
                              case 513:
                                  return ea.intl.string(ea.t.Ec5lqb);
                              case 789:
                                  return ea.intl.string(ea.t["24Kzud"]);
                              case 1e3:
                                  return ea.intl.string(ea.t["5/WCf/"]);
                              case 5e3:
                                  return ea.intl.string(ea.t["5ifydJ"]);
                              case 1e4:
                                  return ea.intl.string(ea.t.N8tPFd);
                              case 1e5:
                                  return ea.intl.string(ea.t["6hvboB"]);
                              default:
                                  return "";
                          }
                      })(f),
                  }),
              })
            : null,
    );
}
var eE = n(998812);
function ey(e) {
    let { guildId: t, channelId: n, authorUser: l, mostRecentPlayedUser: s } = e,
        o = r.useMemo(() => l?.getAvatarURL(t, (0, c.FT)(c._3.SIZE_32)), [l, t]),
        u = r.useMemo(() => U.Ay.getNickname(t, n, l) ?? V.Ay.getName(l), [l, t, n]),
        h = r.useMemo(() => s?.getAvatarURL(t, (0, c.FT)(c._3.SIZE_32)), [s, t]),
        f = r.useMemo(() => (null != s ? (U.Ay.getNickname(t, n, s) ?? V.Ay.getName(s)) : null), [s, t, n]);
    return (0, i.jsxs)("div", {
        className: eE.yA,
        children: [
            (0, i.jsx)("div", {
                className: eE.R3,
                children: (0, i.jsx)(d.eu, { className: eE.Du, src: o, size: c._3.SIZE_32, "aria-label": u }),
            }),
            null != s &&
                (0, i.jsx)("div", {
                    className: a()(eE.R3, eE.aR),
                    children: (0, i.jsx)("div", {
                        className: eE.HY,
                        children: (0, i.jsx)(d.eu, { className: eE.mf, src: h, size: c._3.SIZE_32, "aria-label": f }),
                    }),
                }),
        ],
    });
}
function eA(e) {
    let {
            guildId: t,
            channelId: n,
            sound: l,
            authorId: s,
            mostRecentPlayedByUserId: o,
            count: c,
            disabledState: d,
            playedByUserIds: g,
            startedAt: I,
            showDetails: b,
            onDetailsMouseEnter: N,
            onDetailsMouseLeave: v,
        } = e,
        { authorUser: T, mostRecentPlayedUser: k } = (0, u.cf)([D.default, w.A], () => {
            let e = w.A.isBlockedOrIgnored(o ?? void 0);
            return {
                authorUser: D.default.getUser(s),
                mostRecentPlayedUser: e || s === o ? null : D.default.getUser(o),
            };
        }),
        _ = r.useRef(null),
        { analyticsLocations: j } = (0, y.Ay)(E.A.SOUNDBOARD_ECHO),
        R = null != d,
        P = d?.isExpired ?? !1;
    r.useEffect(() => {
        null == t ||
            null == T ||
            P ||
            (function (e) {
                let { guildId: t, channelId: n, echo: l, analyticsLocations: i } = e;
                if (!er(et.HAw.SOUNDBOARD_ECHO_VIEWED, l)) return;
                let { sound: r, authorId: s } = l;
                ee.default.track(et.HAw.SOUNDBOARD_ECHO_VIEWED, {
                    voice_guild_id: t,
                    channel_id: n,
                    sound_id: r.soundId,
                    source_guild_id: r.guildId,
                    author_id: s,
                    is_author: s === D.default.getCurrentUser()?.id,
                    location_stack: i,
                });
            })({ guildId: t, channelId: n, echo: { sound: l, authorId: s, startedAt: I }, analyticsLocations: j });
    }, [j, s, T, n, P, t, l, I]);
    let L = r.useCallback(() => {
            N(l.soundId);
        }, [N, l.soundId]),
        U = r.useCallback(() => {
            O.isSoundboardEchoFresh(l.soundId) && null != M.A.getVoiceStateForChannel(n) && (0, C.CZ)(l, n, j);
        }, [j, n, l]),
        V = (0, u.bG)([A.A], () => A.A.isPlayingSound(l.soundId), [l]),
        F = r.useRef(null),
        W = r.useRef(null),
        [B, G] = r.useState(0);
    if (
        (r.useLayoutEffect(() => {
            let e = F.current;
            if (null == e) return;
            let t = e.offsetWidth;
            (null == W.current && (W.current = t), G(W.current - t));
        }, [c, T]),
        null == t || null == T)
    )
        return null;
    let { emojiId: K, emojiName: H, emojiAnimated: z, name: q } = l;
    return (0, i.jsxs)("div", {
        className: a()(eE.Iv, { [eE.E$]: R }),
        style: { height: 36 },
        children: [
            (0, i.jsx)(h.Y, {
                targetElementRef: _,
                shouldShow: b,
                renderPopout: (e) => {
                    let { setPopoutRef: r } = e;
                    return (0, i.jsx)("div", {
                        ref: r,
                        onMouseEnter: L,
                        onMouseLeave: v,
                        children: (0, i.jsx)(ef, {
                            guildId: t,
                            channelId: n,
                            sound: l,
                            playedByUserIds: g,
                            startedAt: I,
                        }),
                    });
                },
                position: "top",
                align: "center",
                children: () =>
                    (0, i.jsx)("div", {
                        ref: _,
                        onMouseEnter: L,
                        onMouseLeave: v,
                        children: (0, i.jsx)(ey, { authorUser: T, mostRecentPlayedUser: k, guildId: t, channelId: n }),
                    }),
            }),
            (0, i.jsx)(f.m, {
                text: d?.reason ?? null,
                children: (0, i.jsxs)(m.D, {
                    innerRef: F,
                    style: { marginInlineEnd: B },
                    className: a()(eE.nG, { [eE.Tz]: V, [eE.Jx]: R }),
                    onClick: R ? void 0 : U,
                    "aria-disabled": R,
                    "aria-label": ea.intl.formatToPlainString(ea.t.VOmeSq, { name: q }),
                    children: [
                        (null != H || null != K) &&
                            (0, i.jsx)(x.A, {
                                size: "reaction",
                                className: eE.FA,
                                emojiId: K,
                                emojiName: H,
                                animated: z,
                            }),
                        (0, i.jsx)(p.E, { variant: "body-md/medium", children: q }),
                        (0, i.jsx)("div", { className: eE.SU }),
                        (0, i.jsxs)(p.E, {
                            variant: "body-md/medium",
                            className: eE.Zi,
                            tabularNumbers: !0,
                            children: ["x", (0, i.jsx)(S.A, { className: eE.Zi, value: c, digitWidth: 8 })],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function eC(e) {
    let { guildId: t, channelId: n } = e,
        { channel: l, isDeaf: s } = (0, u.cf)(
            [b.A, L.Ay],
            () => ({ channel: b.A.getChannel(n), isDeaf: L.Ay.isDeaf() }),
            [n],
        ),
        { mute: a, suppress: c } = (0, P.A)(l),
        d = null;
    a
        ? (d = ea.intl.string(ea.t["Ox4/zU"]))
        : c
          ? (d = ea.intl.string(ea.t["+YBKYI"]))
          : s && (d = ea.intl.string(ea.t.X1lQli));
    let { activeEchoes: h, expiredEchoes: f } = (0, u.cf)([O], () => ({
            activeEchoes: O.getActiveSoundboardEchoes(),
            expiredEchoes: O.getExpiredSoundboardEchoes(),
        })),
        [m, p] = r.useState(new Map()),
        [x, S] = r.useState(!1),
        E = r.useCallback(() => {
            (p(h), S(!0));
        }, [h]),
        y = r.useCallback(() => {
            S(!1);
        }, []),
        A = r.useMemo(() => {
            if (!x) return Array.from(h.values()).slice(-3).reverse();
            let e = [];
            for (let t of m.keys()) {
                let n = h.get(t),
                    l = f.get(t);
                null != n ? e.push(n) : null != l && e.push({ ...l, expired: !0 });
            }
            return e.slice(-3).reverse();
        }, [m, h, f, x]),
        C = r.useMemo(() => A.map((e, t) => ({ echo: e, y: 42 * t })), [A]),
        I = (0, g.p)(C, {
            keys: (e) => e.echo.sound.soundId,
            from: () => ({ opacity: 0 }),
            enter: (e) => {
                let { y: t } = e;
                return { opacity: 1, translateY: -t };
            },
            update: (e) => {
                let { y: t } = e;
                return { translateY: -t };
            },
            leave: (e) => {
                let { y: t } = e;
                return { opacity: 0, translateY: -t - 36, pointerEvents: "none" };
            },
            config: o.config.gentle,
        }),
        [N, v] = r.useState(null),
        T = r.useRef(null);
    (r.useEffect(() => () => clearTimeout(T.current), []),
        null == N || A.some((e) => e.sound.soundId === N) || v(null));
    let k = r.useCallback((e) => {
            (clearTimeout(T.current), v(e));
        }, []),
        _ = r.useCallback(() => {
            (clearTimeout(T.current), (T.current = setTimeout(() => v(null), 200)));
        }, []);
    return (0, i.jsx)("div", {
        className: eE.ei,
        style: { height: 42 * A.length },
        onMouseEnter: E,
        onMouseLeave: y,
        children: I((e, l) => {
            let {
                echo: { expired: r, ...s },
            } = l;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(o.animated.div, {
                        className: eE.Ob,
                        style: e,
                        children: (0, i.jsx)(eA, {
                            guildId: t,
                            channelId: n,
                            ...s,
                            disabledState:
                                !0 === r
                                    ? { reason: ea.intl.string(ea.t.VqNHoS), isExpired: !0 }
                                    : null != d
                                      ? { reason: d, isExpired: !1 }
                                      : null,
                            onDetailsMouseEnter: k,
                            onDetailsMouseLeave: _,
                            showDetails: N === s.sound.soundId,
                        }),
                    }),
                    (0, i.jsx)(eS, { guildId: t, channelId: n, echo: s }),
                ],
            });
        }),
    });
}
