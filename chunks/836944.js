l.d(t, { Ay: () => g, Pq: () => k });
var n = l(582128),
    u = l(512750),
    r = l(164636),
    i = l(554146),
    A = l(543862),
    o = l(831617),
    s = l(475669),
    E = l(45780),
    _ = l(71393),
    a = l(403362),
    d = l(473145),
    G = l(533993),
    S = l(855986),
    R = l(73153),
    I = l(645619),
    O = l(904629);
let f = {};
class c extends S.Ay.PersistedStore {
    static displayName = "GuildPowerupsNotificationStore";
    static persistKey = "GuildPowerupsNotificationStore";
    static migrations = [
        (e) => (
            Object.entries(e).forEach((t) => {
                let [l, n] = t;
                e[l] = n;
            }),
            e
        ),
    ];
    getState() {
        return f;
    }
    initialize(e) {
        (this.waitFor(s.A, I.A, _.A), null != e && (f = e));
    }
    getNotificationStateForGuild(e) {
        return f[e];
    }
}
let L = new c(R.h, {
    GUILD_POWERUPS_ACK_NOTIFICATION: function (e) {
        let { guildId: t } = e,
            l = _.A.getGuild(t)?.premiumSubscriberCount ?? 0,
            n = I.A.getStateForGuild(t),
            u = s.A.getStateForGuild(t),
            r = (0, O.k)([...Object.values(n?.unlockedPowerups ?? {}), ...Object.values(u?.entitlements ?? {})]);
        f = {
            ...f,
            [t]: {
                lastSeenWarningNotification: new Date(r[r.length - 1]?.ends_at ?? Date.now()).getTime(),
                lastBoostCount: l,
            },
        };
    },
    GUILD_POWERUPS_RESET_NOTIFICATIONS: function () {
        f = {};
    },
});
var P = l(379229),
    C = l(229548),
    D = l(139032),
    M = l(531260),
    N = l(287809),
    U = l(682901),
    m = l(786173),
    p = l(639060),
    T = l(864310),
    h = l(482487),
    V = l(568065),
    w = l(652215),
    K = l(49999);
function g(e) {
    var t;
    let l,
        G,
        R,
        f,
        c,
        h = (0, r.bG)([L], () => L.getNotificationStateForGuild(e), [e]),
        K = (0, r.bG)([I.A], () => I.A.getStateForGuild(e)),
        { indicator: g, showUnread: k } =
            ((t = K ?? void 0),
            (l = (0, T.A)(e).available),
            (G = (0, p.A)(e, "useGuildPowerupsNotificationIndicator")),
            (R = (0, A.cN)(null != G ? G.dismissibleContent : null, e)),
            (f = null != G && !R),
            (c = (0, r.bG)([s.A], () => s.A.getStateForGuild(e))),
            n.useMemo(() => {
                if (null == t) return { indicator: void 0, showUnread: !1 };
                let { unlockedPowerups: e } = t,
                    n = (0, O.k)([...Object.values(e), ...Object.values(c?.entitlements ?? {})]),
                    u = h?.lastSeenWarningNotification ?? Date.now(),
                    r = new Date(n[n.length - 1]?.ends_at).getTime(),
                    i = h?.lastBoostCount ?? 0,
                    A = n.length > 0 && u < r,
                    o = l - i;
                return A || f
                    ? { indicator: { type: P.cD.WARNING }, showUnread: !0 }
                    : l !== i && o > 0
                      ? { indicator: { type: P.cD.UNREAD, count: o }, showUnread: !0 }
                      : { indicator: void 0, showUnread: !1 };
            }, [l, h?.lastBoostCount, h?.lastSeenWarningNotification, t, f, c?.entitlements])),
        B = (function (e, t) {
            let [l, A] = (0, C.ty)(null != t),
                G = l === i.M.GUILD_POWERUP_PERKS_COACHMARK,
                { available: R } = (0, T.A)(e),
                I = (0, r.bG)([_.A], () => _.A.getGuild(e)?.features.has(w.GuildFeatures.GAME_SERVERS) ?? !1),
                O = (0, r.bG)([s.A], () => s.A.getLowestGameCostForGuild(e)),
                f = (0, m.A)(e, t),
                [c, L] = (0, C.FC)(null != t && !G, f),
                p = c === i.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK,
                h = (0, D.A)(e),
                K = (function () {
                    let { fractionalState: e } = (0, M.A)(),
                        t = (0, S.bG)([N.default], () => N.default.getCurrentUser()?.isPremiumGroupMember() === !0);
                    return e === U.xc.NONE && !t;
                })(),
                [g, k] = (0, C.ww)(null != t && !G && !p && null != h && K, e),
                B = g === i.M.BOOST_TO_UNLOCK_COACHMARK,
                H = (0, o.TS)(e, "useGuildPowerupsChannelListPopout"),
                [W, v] = (0, C.vB)(null != t && H),
                b = W === i.M.GAME_SERVER_NEW_GAMES_COACHMARK,
                F = n.useMemo(() => {
                    if (null == t || G || p || b || B) return;
                    let l = (function (e, t) {
                        let l = d.fi.find((e) => {
                            let l = V.a8[e],
                                n = null != l ? t.unlockedPowerups[l] : void 0;
                            return null != n && n.user_id !== V.mB;
                        });
                        if (null == l) return;
                        let n = V.On[l];
                        if (null == n || (0, E.zs)(n, e)) return;
                        let u = V.a8[l],
                            r = null != u ? t.allPowerups[u] : void 0;
                        if (null != r)
                            return {
                                type: P.o.LEVEL_REACHED,
                                powerup: r,
                                markAsDismissed: (t) => {
                                    (0, E._$)(n, e, !0, t);
                                },
                            };
                    })(e, t);
                    if (null != l) return l;
                    let n = (function (e, t, l) {
                        let n = _.A.getGuild(e)?.premiumTier ?? w.TVA.NONE,
                            r = Array.from(V.oN.values())
                                .flatMap((e) =>
                                    e.length <= 0 ||
                                    e.some((e) => {
                                        if (null != t.unlockedPowerups[e]) return !0;
                                        let l = V.wr[e];
                                        return null != l && !!(n >= l);
                                    })
                                        ? []
                                        : e.map((e) => {
                                              if (e === u.d0) return null;
                                              let n = t.allPowerups[e];
                                              return null == n ||
                                                  l < n.cost ||
                                                  !n.dependencies.every((e) => null != t.unlockedPowerups[e])
                                                  ? null
                                                  : n;
                                          }),
                                )
                                .filter(a.Vq);
                        if (0 !== r.length) {
                            if (1 === r.length && !(0, E.zs)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: P.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, E._$)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                            if (r.length > 1 && !(0, E.zs)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: P.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, E._$)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                        }
                    })(e, t, R);
                    if (null != n) return n;
                    let r = (function (e, t, l, n) {
                        if (
                            (0, o.TS)(e, "maybeGetGameServerHostingGuildEligiblePopoutDCF") &&
                            !t &&
                            null != n &&
                            l >= n &&
                            !(0, E.zs)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e)
                        )
                            return {
                                type: P.o.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                                markAsDismissed: (t) => {
                                    (0, E._$)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e, !0, t);
                                },
                            };
                    })(e, I, R, O);
                    if (null != r) return r;
                }, [e, t, G, p, b, B, R, I, O]),
                [y, Q] = (0, C.ru)(null != F);
            return n.useMemo(() => {
                if (null != t) {
                    if (G) return { type: P.o.PERKS_AVAILABLE, markAsDismissed: A };
                    if (p) {
                        if (f === V.QS.GAME_SERVER_HOSTING)
                            return { type: P.o.GAME_SERVER_HOSTING_AVAILABLE, markAsDismissed: L };
                        let e = V.Q0[f],
                            l = Object.values(t.allPowerups).filter((t) => e.has(t.skuId));
                        if (0 === l.length) return;
                        return { powerups: l, type: P.o.NEW_PERK_AVAILABLE, markAsDismissed: L };
                    }
                    if (B && null != h) return { type: P.o.BOOST_TO_UNLOCK, powerup: h, markAsDismissed: k };
                    if (b) return { type: P.o.GAME_SERVER_NEW_GAMES, markAsDismissed: v };
                    if (y === i.M.GUILD_POWERUP_NOTIFICATION && null != F)
                        return {
                            ...F,
                            markAsDismissed: (e) => {
                                (Q(e), F.markAsDismissed(e));
                            },
                        };
                }
            }, [t, G, A, F, y, Q, p, L, f, B, h, k, b, v]);
        })(e, K ?? void 0);
    if (null !== K && (null != g || k || null != B)) return { indicator: g, showUnread: k, popout: B };
}
function k(e) {
    let t = (0, r.bG)([I.A], () => I.A.getStateForGuild(e)),
        l = g(e);
    ((0, h.m)(e),
        n.useEffect(() => {
            (0, G.Zm)(e);
        }, [e]),
        n.useEffect(() => {
            l?.popout?.type !== P.o.BOOST_TO_UNLOCK && l?.popout?.markAsDismissed(K.i.AUTO_DISMISS);
        }, [l]),
        n.useEffect(() => {
            null != t &&
                d.fi.forEach((l) => {
                    let n = V.a8[l];
                    if (null == n || null == t.unlockedPowerups[n]) return;
                    let u = V.On[l];
                    null != u && (0, E._$)(u, e, !1, K.i.AUTO_DISMISS);
                });
        }, [e, t]));
}
