(n.d(t, { A: () => eA }), n(321073));
var l,
    i = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    o = n(156150),
    u = n(855986),
    c = n(778712),
    d = n(97808),
    h = n(265872),
    f = n(866665),
    m = n(939249),
    p = n(834730),
    g = n(866323),
    x = n(565645),
    S = n(114166),
    E = n(793574),
    y = n(688810),
    A = n(209932),
    C = n(458976),
    I = n(73153),
    b = n(734057),
    v = n(927813),
    N = n(714736);
n(980504);
let k = 7.5 * v.A.Millis.SECOND,
    T = new Map(),
    j = new Map(),
    _ = new Map();
class R extends u.Ay.Store {
    initialize() {
        this.waitFor(b.A);
    }
    static displayName = "SoundboardEchoStore";
    getActiveSoundboardEchoes() {
        return T;
    }
    getExpiredSoundboardEchoes() {
        return j;
    }
    getSoundboardEcho(e) {
        return T.get(e);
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
        let { enabled: d } = (0, N.j)(c, "handleSoundPlayStart");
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
                o = T.get(l),
                u = Date.now(),
                c = new Map(T);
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
                    j.has(l))
                ) {
                    let e = new Map(j);
                    (e.delete(l), (j = e));
                }
            } else
                c.set(l, {
                    ...o,
                    count: o.count + 1,
                    playedByUserIds: o.playedByUserIds.add(s),
                    mostRecentPlayedByUserId: s === r ? o.mostRecentPlayedByUserId : s,
                    lastPlayedAt: u,
                });
            ((T = c),
                null != (t = _.get(l)) && clearTimeout(t),
                (n = setTimeout(() => {
                    I.h.dispatch({ type: "SOUNDBOARD_ECHO_EXPIRED", soundId: l });
                }, k)),
                _.set(l, n));
        })({ soundId: t, sound: h, authorId: i ?? l, playedByUserId: l, isEcho: u });
    },
    VOICE_CHANNEL_SELECT: function (e) {
        let { currentVoiceChannelId: t, channelId: n } = e;
        if (t === n) return !1;
        (_.forEach(clearTimeout), _.clear(), (j = new Map()), (T = new Map()));
    },
    SOUNDBOARD_ECHO_EXPIRED: function (e) {
        let { soundId: t } = e,
            n = T.get(t);
        if (null == n) return !1;
        (_.delete(t), (j = new Map(j).set(t, n)));
        let l = new Map(T);
        (l.delete(t), (T = l));
    },
});
var P = n(173660),
    w = n(24898),
    L = n(994500),
    D = n(287809),
    M = n(562153),
    U = n(427262),
    V = n(435558),
    F = n.n(V),
    W = n(111159),
    B = n(952270),
    G = n(320448),
    K = n(964486),
    H = n(624793),
    z = n(682163),
    q = n(465794),
    Q = n(796774),
    $ = n(71393),
    Z = n(449054),
    X = n(927578),
    Y = n(495867),
    J = n(129230),
    ee = n(652215),
    et = n(682901),
    en = (((l = {}).HOVER = "hover"), (l.SEE_MORE_DETAILS = "see_more_details"), l);
let el = new Set();
function ei(e, t) {
    let { sound: n, startedAt: l } = t,
        i = `${e}:${n.soundId}:${l}`;
    return !el.has(i) && (el.add(i), !0);
}
function er(e) {
    let { action: t, guildId: n, channelId: l, echo: i, sourceGuildState: r, analyticsLocations: s } = e;
    if (!ei(`${ee.HAw.SOUNDBOARD_ECHO_SOUND_DETAILS_VIEWED}:${t}`, i)) return;
    let { sound: a } = i;
    J.default.track(ee.HAw.SOUNDBOARD_ECHO_SOUND_DETAILS_VIEWED, {
        action: t,
        voice_guild_id: n,
        channel_id: l,
        sound_id: a.soundId,
        source_guild_id: a.guildId,
        source_guild_state: r,
        location_stack: s,
    });
}
var es = n(146587),
    ea = n(858981);
function eo(e) {
    let { icon: t, title: n, description: l } = e;
    return (0, i.jsxs)("div", {
        className: ea.wt,
        children: [
            t,
            (0, i.jsxs)("div", {
                className: ea.FS,
                children: [
                    (0, i.jsx)(p.E, { variant: "body-sm/medium", children: n }),
                    (0, i.jsx)(p.E, { variant: "body-xs/medium", color: "text-muted", children: l }),
                ],
            }),
        ],
    });
}
function eu(e) {
    let { sourceGuildName: t, isExternal: n } = e,
        { analyticsLocations: l } = (0, y.Ay)(E.A.SOUNDBOARD_ECHO, E.A.PREMIUM_UPSELL);
    return (
        (0, K.Ay)(() => {
            !(function (e) {
                let { isExternal: t, analyticsLocations: n } = e;
                J.default.track(ee.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: et.e.SOUNDBOARD_ECHO_SOUND_DETAILS_UPSELL,
                    is_external: t,
                    location_stack: n,
                    sku_id: X.Ay.getSkuIdForPremiumType(et.PremiumTypes.TIER_2),
                    voice_guild_id: Y.A.getGuildId() ?? null,
                });
            })({ isExternal: n, analyticsLocations: l });
        }),
        (0, i.jsx)(y.f5, {
            value: l,
            children: (0, i.jsxs)("div", {
                className: ea.Kt,
                children: [
                    (0, i.jsx)(p.E, {
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: es.intl.format(es.t["/ZJIuo"], { guildName: t }),
                    }),
                    (0, i.jsx)(q.A, {
                        size: "sm",
                        fullWidth: !0,
                        subscriptionTier: et.pe.TIER_2,
                        buttonTextOverride: es.intl.string(es.t.pj0XBN),
                    }),
                ],
            }),
        })
    );
}
function ec(e) {
    let { sourceGuild: t } = e,
        n = r.useCallback(() => {
            (0, Z.Z2)(t.id, {});
        }, [t.id]);
    return (0, i.jsxs)("div", {
        className: ea.Ae,
        children: [
            (0, i.jsx)(m.D, {
                onClick: n,
                className: ea.vk,
                children: (0, i.jsx)(p.E, { variant: "body-sm/medium", children: es.intl.string(es.t.BETi5Z) }),
            }),
            (0, i.jsx)(p.E, { variant: "body-xs/normal", color: "text-muted", children: es.intl.string(es.t.QzKwEQ) }),
        ],
    });
}
function ed(e) {
    let { guildId: t, channelId: n, sound: l, startedAt: s } = e,
        a = (function (e) {
            let { guildId: t, soundId: n } = e,
                l = "0" === t,
                i = (0, u.bG)([$.A], () => $.A.getGuild(t)),
                [s, a] = r.useState(),
                o = !l && null == i;
            return (
                r.useEffect(() => {
                    o &&
                        (0, Q.nh)(n, t)
                            .catch(() => null)
                            .then(a);
                }, [o, n, t]),
                r.useMemo(
                    () =>
                        l
                            ? { state: "DEFAULT_SOUND" }
                            : null != i
                              ? { state: "MEMBER", sourceGuild: H.GO.createFromGuildRecord(i) }
                              : void 0 === s
                                ? { state: "LOADING" }
                                : null == s
                                  ? { state: "UNAVAILABLE" }
                                  : { state: "DISCOVERABLE", sourceGuild: H.GO.createFromDiscoverableGuild(s) },
                    [l, i, s],
                )
            );
        })(l),
        o = (0, u.bG)([D.default], () => X.Ay.canUseSoundboardEverywhere(D.default.getCurrentUser())),
        { analyticsLocations: c } = (0, y.Ay)();
    switch (
        (r.useEffect(() => {
            "LOADING" !== a.state &&
                er({
                    action: en.SEE_MORE_DETAILS,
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
                className: ea.wt,
                children: [(0, i.jsx)("div", { className: ea.EQ }), (0, i.jsx)("div", { className: ea.jC })],
            });
        case "DEFAULT_SOUND":
            return (0, i.jsx)(eo, {
                icon: (0, i.jsx)("div", {
                    className: ea.EQ,
                    children: (0, i.jsx)(W.ClydeIcon, { size: "refresh_sm" }),
                }),
                title: es.intl.string(es.t.rWPrJC),
                description: es.intl.string(es.t.ixMwGl),
            });
        case "UNAVAILABLE":
            return (0, i.jsx)(eo, {
                icon: (0, i.jsx)("div", {
                    className: ea.EQ,
                    children: (0, i.jsx)(B.EyeSlashIcon, { size: "refresh_sm" }),
                }),
                title: es.intl.string(es.t.T7AWtb),
                description: es.intl.string(es.t.Z4UD3R),
            });
        case "MEMBER":
            let { sourceGuild: d } = a;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(eo, {
                        icon: (0, i.jsx)(z.Ay, { size: z.Ay.Sizes.MEDIUM, guild: d, active: !0 }),
                        title: d.name,
                        description: es.intl.string(es.t.l3QzyC),
                    }),
                    !o && (0, i.jsx)(eu, { sourceGuildName: d.name, isExternal: d.id !== t }),
                ],
            });
        case "DISCOVERABLE": {
            let { sourceGuild: e } = a;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(eo, {
                        icon: (0, i.jsx)(z.Ay, { size: z.Ay.Sizes.MEDIUM, guild: e, active: !0 }),
                        title: e.name,
                        description: es.intl.string(es.t.s5No7R),
                    }),
                    (0, i.jsx)(ec, { sourceGuild: e }),
                ],
            });
        }
    }
}
function eh(e) {
    let { guildId: t, channelId: n, sound: l, playedByUserIds: s, startedAt: a } = e,
        { emojiId: o, emojiName: c, emojiAnimated: d, name: h } = l,
        f = (function (e) {
            let { playedByUserIds: t, guildId: n, channelId: l } = e,
                i = t.size,
                r = (0, u.yK)([D.default, L.A], () =>
                    F()(Array.from(t))
                        .reject((e) => L.A.isBlockedOrIgnored(e))
                        .take(3)
                        .map((e) => {
                            let t = D.default.getUser(e);
                            return M.Ay.getName(n, l, t);
                        })
                        .value(),
                ),
                s = i - r.length;
            if (1 === r.length)
                if (s > 0) return es.intl.formatToPlainString(es.t.EXaquk, { a: r[0], n: s });
                else return es.intl.formatToPlainString(es.t["DU+Rd+"], { a: r[0] });
            if (2 === r.length)
                if (s > 0) return es.intl.formatToPlainString(es.t.EO8JM8, { a: r[0], b: r[1], n: s });
                else return es.intl.formatToPlainString(es.t.qr8Cg3, { a: r[0], b: r[1] });
            return 3 !== r.length
                ? es.intl.formatToPlainString(es.t.P5JeeM, { n: s })
                : s > 0
                  ? es.intl.formatToPlainString(es.t["+z+JUw"], { a: r[0], b: r[1], c: r[2], n: s })
                  : es.intl.formatToPlainString(es.t["3Zq6FM"], { a: r[0], b: r[1], c: r[2] });
        })({ playedByUserIds: s, guildId: t, channelId: n }),
        [g, S] = r.useState(!1),
        E = r.useCallback((e) => e?.focus(), []),
        { analyticsLocations: A } = (0, y.Ay)();
    return (
        (0, K.Ay)(() => {
            er({ action: en.HOVER, guildId: t, channelId: n, echo: { sound: l, startedAt: a }, analyticsLocations: A });
        }),
        (0, i.jsxs)("div", {
            className: ea.kL,
            children: [
                (0, i.jsx)("div", {
                    className: ea.r,
                    children: (0, i.jsx)(eo, {
                        icon:
                            null != c || null != o
                                ? (0, i.jsx)(x.A, { className: ea.Zg, emojiId: o, emojiName: c, animated: d })
                                : null,
                        title: h,
                        description: f,
                    }),
                }),
                g
                    ? (0, i.jsx)("div", {
                          ref: E,
                          tabIndex: -1,
                          className: ea.bT,
                          children: (0, i.jsx)(ed, { guildId: t, channelId: n, sound: l, startedAt: a }, l.soundId),
                      })
                    : (0, i.jsx)("div", {
                          className: ea.x_,
                          children: (0, i.jsxs)(m.D, {
                              onClick: () => S(!0),
                              className: ea.vk,
                              children: [
                                  (0, i.jsx)(p.E, {
                                      variant: "body-sm/medium",
                                      children: es.intl.string(es.t["UQT3/h"]),
                                  }),
                                  (0, i.jsx)(G.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                              ],
                          }),
                      }),
            ],
        })
    );
}
var ef = n(559949),
    em = n(73392),
    ep = n(889053);
let eg = [100, 200, 366, 513, 789, 1e3, 5e3, 1e4, 1e5, 1 / 0];
function ex(e) {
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
        let e = eg.findIndex((e) => s < e) - 1;
        if (null != A.current && null != e && e > A.current) {
            let l, i;
            (null != S.current && clearTimeout(S.current),
                m(eg[e]),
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
                    if (!ei(`${ee.HAw.SOUNDBOARD_ECHO_COMBO_VIEWED}:${i}`, l)) return;
                    let { sound: s } = l;
                    J.default.track(ee.HAw.SOUNDBOARD_ECHO_COMBO_VIEWED, {
                        voice_guild_id: t,
                        channel_id: n,
                        sound_id: s.soundId,
                        source_guild_id: s.guildId,
                        combo: i,
                        location_stack: r,
                    });
                })({ guildId: t, channelId: n, echo: { sound: u, startedAt: c }, combo: eg[e], analyticsLocations: C }),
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
    let { className: b } = (0, em.p)(ef.x.PIXELIFY);
    return I((e, t) =>
        t
            ? (0, i.jsx)(o.animated.div, {
                  className: ep.G,
                  style: { "--custom-echo-text-width": "600px", ...p, ...e },
                  children: (0, i.jsx)("div", {
                      className: a()(ep._, b),
                      children: (function (e) {
                          switch (e) {
                              case 100:
                                  return es.intl.string(es.t["ZctfZ/"]);
                              case 200:
                                  return es.intl.string(es.t.LKiPeX);
                              case 366:
                                  return es.intl.string(es.t.KiYrRC);
                              case 513:
                                  return es.intl.string(es.t.Ec5lqb);
                              case 789:
                                  return es.intl.string(es.t["24Kzud"]);
                              case 1e3:
                                  return es.intl.string(es.t["5/WCf/"]);
                              case 5e3:
                                  return es.intl.string(es.t["5ifydJ"]);
                              case 1e4:
                                  return es.intl.string(es.t.N8tPFd);
                              case 1e5:
                                  return es.intl.string(es.t["6hvboB"]);
                              default:
                                  return "";
                          }
                      })(f),
                  }),
              })
            : null,
    );
}
var eS = n(998812);
function eE(e) {
    let { guildId: t, channelId: n, authorUser: l, mostRecentPlayedUser: s } = e,
        o = r.useMemo(() => l?.getAvatarURL(t, (0, c.FT)(c._3.SIZE_32)), [l, t]),
        u = r.useMemo(() => M.Ay.getNickname(t, n, l) ?? U.Ay.getName(l), [l, t, n]),
        h = r.useMemo(() => s?.getAvatarURL(t, (0, c.FT)(c._3.SIZE_32)), [s, t]),
        f = r.useMemo(() => (null != s ? (M.Ay.getNickname(t, n, s) ?? U.Ay.getName(s)) : null), [s, t, n]);
    return (0, i.jsxs)("div", {
        className: eS.yA,
        children: [
            (0, i.jsx)("div", {
                className: eS.R3,
                children: (0, i.jsx)(d.eu, { className: eS.Du, src: o, size: c._3.SIZE_32, "aria-label": u }),
            }),
            null != s &&
                (0, i.jsx)("div", {
                    className: a()(eS.R3, eS.aR),
                    children: (0, i.jsx)("div", {
                        className: eS.HY,
                        children: (0, i.jsx)(d.eu, { className: eS.mf, src: h, size: c._3.SIZE_32, "aria-label": f }),
                    }),
                }),
        ],
    });
}
function ey(e) {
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
            onDetailsMouseEnter: v,
            onDetailsMouseLeave: N,
        } = e,
        { authorUser: k, mostRecentPlayedUser: T } = (0, u.cf)([D.default, L.A], () => {
            let e = L.A.isBlockedOrIgnored(o ?? void 0);
            return {
                authorUser: D.default.getUser(s),
                mostRecentPlayedUser: e || s === o ? null : D.default.getUser(o),
            };
        }),
        j = r.useRef(null),
        { analyticsLocations: _ } = (0, y.Ay)(E.A.SOUNDBOARD_ECHO),
        R = null != d,
        O = d?.isExpired ?? !1;
    r.useEffect(() => {
        null == t ||
            null == k ||
            O ||
            (function (e) {
                let { guildId: t, channelId: n, echo: l, analyticsLocations: i } = e;
                if (!ei(ee.HAw.SOUNDBOARD_ECHO_VIEWED, l)) return;
                let { sound: r, authorId: s } = l;
                J.default.track(ee.HAw.SOUNDBOARD_ECHO_VIEWED, {
                    voice_guild_id: t,
                    channel_id: n,
                    sound_id: r.soundId,
                    source_guild_id: r.guildId,
                    author_id: s,
                    is_author: s === D.default.getCurrentUser()?.id,
                    location_stack: i,
                });
            })({ guildId: t, channelId: n, echo: { sound: l, authorId: s, startedAt: I }, analyticsLocations: _ });
    }, [_, s, k, n, O, t, l, I]);
    let P = r.useCallback(() => {
            v(l.soundId);
        }, [v, l.soundId]),
        w = r.useCallback(() => {
            (0, C.CZ)(l, n, _);
        }, [_, n, l]),
        M = (0, u.bG)([A.A], () => A.A.isPlayingSound(l.soundId), [l]),
        U = r.useRef(null),
        V = r.useRef(null),
        [F, W] = r.useState(0);
    if (
        (r.useLayoutEffect(() => {
            let e = U.current;
            if (null == e) return;
            let t = e.offsetWidth;
            (null == V.current && (V.current = t), W(V.current - t));
        }, [c, k]),
        null == t || null == k)
    )
        return null;
    let { emojiId: B, emojiName: G, emojiAnimated: K, name: H } = l;
    return (0, i.jsxs)("div", {
        className: a()(eS.Iv, { [eS.E$]: R }),
        style: { height: 36 },
        children: [
            (0, i.jsx)(h.Y, {
                targetElementRef: j,
                shouldShow: b,
                renderPopout: (e) => {
                    let { setPopoutRef: r } = e;
                    return (0, i.jsx)("div", {
                        ref: r,
                        onMouseEnter: P,
                        onMouseLeave: N,
                        children: (0, i.jsx)(eh, {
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
                        ref: j,
                        onMouseEnter: P,
                        onMouseLeave: N,
                        children: (0, i.jsx)(eE, { authorUser: k, mostRecentPlayedUser: T, guildId: t, channelId: n }),
                    }),
            }),
            (0, i.jsx)(f.m, {
                text: d?.reason ?? null,
                children: (0, i.jsxs)(m.D, {
                    innerRef: U,
                    style: { marginInlineEnd: F },
                    className: a()(eS.nG, { [eS.Tz]: M, [eS.Jx]: R }),
                    onClick: R ? void 0 : w,
                    "aria-disabled": R,
                    "aria-label": es.intl.formatToPlainString(es.t.VOmeSq, { name: H }),
                    children: [
                        (null != G || null != B) &&
                            (0, i.jsx)(x.A, {
                                size: "reaction",
                                className: eS.FA,
                                emojiId: B,
                                emojiName: G,
                                animated: K,
                            }),
                        (0, i.jsx)(p.E, { variant: "body-md/medium", children: H }),
                        (0, i.jsx)("div", { className: eS.SU }),
                        (0, i.jsxs)(p.E, {
                            variant: "body-md/medium",
                            className: eS.Zi,
                            tabularNumbers: !0,
                            children: ["x", (0, i.jsx)(S.A, { className: eS.Zi, value: c, digitWidth: 8 })],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function eA(e) {
    let { guildId: t, channelId: n } = e,
        { channel: l, isDeaf: s } = (0, u.cf)(
            [b.A, w.Ay],
            () => ({ channel: b.A.getChannel(n), isDeaf: w.Ay.isDeaf() }),
            [n],
        ),
        { mute: a, suppress: c } = (0, P.A)(l),
        d = null;
    a
        ? (d = es.intl.string(es.t["Ox4/zU"]))
        : c
          ? (d = es.intl.string(es.t["+YBKYI"]))
          : s && (d = es.intl.string(es.t.X1lQli));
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
        [v, N] = r.useState(null),
        k = r.useRef(null);
    (r.useEffect(() => () => clearTimeout(k.current), []),
        null == v || A.some((e) => e.sound.soundId === v) || N(null));
    let T = r.useCallback((e) => {
            (clearTimeout(k.current), N(e));
        }, []),
        j = r.useCallback(() => {
            (clearTimeout(k.current), (k.current = setTimeout(() => N(null), 200)));
        }, []);
    return (0, i.jsx)("div", {
        className: eS.ei,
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
                        className: eS.Ob,
                        style: e,
                        children: (0, i.jsx)(ey, {
                            guildId: t,
                            channelId: n,
                            ...s,
                            disabledState:
                                !0 === r
                                    ? { reason: es.intl.string(es.t.VqNHoS), isExpired: !0 }
                                    : null != d
                                      ? { reason: d, isExpired: !1 }
                                      : null,
                            onDetailsMouseEnter: T,
                            onDetailsMouseLeave: j,
                            showDetails: v === s.sound.soundId,
                        }),
                    }),
                    (0, i.jsx)(ex, { guildId: t, channelId: n, echo: s }),
                ],
            });
        }),
    });
}
