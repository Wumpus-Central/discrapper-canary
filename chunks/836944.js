n.d(t, { Ay: () => V, Pq: () => B });
var l = n(582128),
    u = n(512750),
    r = n(164636),
    i = n(554146),
    o = n(543862),
    s = n(831617),
    A = n(475669),
    _ = n(45780),
    E = n(71393),
    a = n(403362),
    d = n(473145),
    G = n(533993),
    R = n(855986),
    S = n(73153),
    I = n(645619),
    f = n(904629);
let P = {};
class c extends R.Ay.PersistedStore {
    static displayName = "GuildPowerupsNotificationStore";
    static persistKey = "GuildPowerupsNotificationStore";
    static migrations = [
        (e) => (
            Object.entries(e).forEach((t) => {
                let [n, l] = t;
                e[n] = l;
            }),
            e
        ),
    ];
    getState() {
        return P;
    }
    initialize(e) {
        (this.waitFor(A.A, I.A, E.A), null != e && (P = e));
    }
    getNotificationStateForGuild(e) {
        return P[e];
    }
}
let O = new c(S.h, {
    GUILD_POWERUPS_ACK_NOTIFICATION: function (e) {
        let { guildId: t } = e,
            n = E.A.getGuild(t)?.premiumSubscriberCount ?? 0,
            l = I.A.getStateForGuild(t),
            u = A.A.getStateForGuild(t),
            r = (0, f.k)([...Object.values(l?.unlockedPowerups ?? {}), ...Object.values(u?.entitlements ?? {})]);
        P = {
            ...P,
            [t]: {
                lastSeenWarningNotification: new Date(r[r.length - 1]?.ends_at ?? Date.now()).getTime(),
                lastBoostCount: n,
            },
        };
    },
    GUILD_POWERUPS_RESET_NOTIFICATIONS: function () {
        P = {};
    },
});
var L = n(379229),
    C = n(229548),
    m = n(139032),
    p = n(531260),
    M = n(287809),
    D = n(682901),
    N = n(470892),
    U = n(786173),
    T = n(639060),
    g = n(864310),
    w = n(482487),
    h = n(568065),
    K = n(652215),
    k = n(49999);
function V(e) {
    var t;
    let n,
        G,
        S,
        P,
        c,
        w = (0, r.bG)([O], () => O.getNotificationStateForGuild(e), [e]),
        k = (0, r.bG)([I.A], () => I.A.getStateForGuild(e)),
        { indicator: V, showUnread: B } =
            ((t = k ?? void 0),
            (n = (0, g.A)(e).available),
            (G = (0, T.A)(e, "useGuildPowerupsNotificationIndicator")),
            (S = (0, o.cN)(null != G ? G.dismissibleContent : null, e)),
            (P = null != G && !S),
            (c = (0, r.bG)([A.A], () => A.A.getStateForGuild(e))),
            l.useMemo(() => {
                if (null == t) return { indicator: void 0, showUnread: !1 };
                let { unlockedPowerups: e } = t,
                    l = (0, f.k)([...Object.values(e), ...Object.values(c?.entitlements ?? {})]),
                    u = w?.lastSeenWarningNotification ?? Date.now(),
                    r = new Date(l[l.length - 1]?.ends_at).getTime(),
                    i = w?.lastBoostCount ?? 0,
                    o = l.length > 0 && u < r,
                    s = n - i;
                return o || P
                    ? { indicator: { type: L.cD.WARNING }, showUnread: !0 }
                    : n !== i && s > 0
                      ? { indicator: { type: L.cD.UNREAD, count: s }, showUnread: !0 }
                      : { indicator: void 0, showUnread: !1 };
            }, [n, w?.lastBoostCount, w?.lastSeenWarningNotification, t, P, c?.entitlements])),
        H = (function (e, t) {
            let [n, o] = (0, C.ty)(null != t),
                G = n === i.M.GUILD_POWERUP_PERKS_COACHMARK,
                { available: S } = (0, g.A)(e),
                I = (0, r.bG)([E.A], () => E.A.getGuild(e)?.features.has(K.GuildFeatures.GAME_SERVERS) ?? !1),
                f = (0, r.bG)([A.A], () => A.A.getLowestGameCostForGuild(e)),
                P = (0, U.A)(e, t),
                [c, O] = (0, C.FC)(null != t && !G, P),
                T = c === i.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK,
                w = (0, m.A)(e),
                k = (function () {
                    let { fractionalState: e } = (0, p.A)(),
                        t = (0, R.bG)([M.default], () => M.default.getCurrentUser()?.isPremiumGroupMember() === !0);
                    return e === D.xc.NONE && !t;
                })(),
                [V, B] = (0, C.ww)(null != t && !G && !T && null != w && k, e),
                H = V === i.M.BOOST_TO_UNLOCK_COACHMARK,
                W = (0, N.A)(e),
                [b, v] = (0, C.W2)(null != t && !G && !T && !H && null != W, e),
                F = b === i.M.EXPIRING_POWERUP_COACHMARK,
                y = (0, s.TS)(e, "useGuildPowerupsChannelListPopout"),
                [x, Q] = (0, C.vB)(null != t && y),
                j = x === i.M.GAME_SERVER_NEW_GAMES_COACHMARK,
                z = l.useMemo(() => {
                    if (null == t || G || T || j || H || F) return;
                    let n = (function (e, t) {
                        let n = d.fi.find((e) => {
                            let n = h.a8[e],
                                l = null != n ? t.unlockedPowerups[n] : void 0;
                            return null != l && l.user_id !== h.mB;
                        });
                        if (null == n) return;
                        let l = h.On[n];
                        if (null == l || (0, _.zs)(l, e)) return;
                        let u = h.a8[n],
                            r = null != u ? t.allPowerups[u] : void 0;
                        if (null != r)
                            return {
                                type: L.o.LEVEL_REACHED,
                                powerup: r,
                                markAsDismissed: (t) => {
                                    (0, _._$)(l, e, !0, t);
                                },
                            };
                    })(e, t);
                    if (null != n) return n;
                    let l = (function (e, t, n) {
                        let l = E.A.getGuild(e)?.premiumTier ?? K.TVA.NONE,
                            r = Array.from(h.oN.values())
                                .flatMap((e) =>
                                    e.length <= 0 ||
                                    e.some((e) => {
                                        if (null != t.unlockedPowerups[e]) return !0;
                                        let n = h.wr[e];
                                        return null != n && !!(l >= n);
                                    })
                                        ? []
                                        : e.map((e) => {
                                              if (e === u.d0) return null;
                                              let l = t.allPowerups[e];
                                              return null == l ||
                                                  n < l.cost ||
                                                  !l.dependencies.every((e) => null != t.unlockedPowerups[e])
                                                  ? null
                                                  : l;
                                          }),
                                )
                                .filter(a.Vq);
                        if (0 !== r.length) {
                            if (1 === r.length && !(0, _.zs)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: L.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, _._$)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                            if (r.length > 1 && !(0, _.zs)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: L.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, _._$)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                        }
                    })(e, t, S);
                    if (null != l) return l;
                    let r = (function (e, t, n, l) {
                        if (
                            (0, s.TS)(e, "maybeGetGameServerHostingGuildEligiblePopoutDCF") &&
                            !t &&
                            null != l &&
                            n >= l &&
                            !(0, _.zs)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e)
                        )
                            return {
                                type: L.o.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                                markAsDismissed: (t) => {
                                    (0, _._$)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e, !0, t);
                                },
                            };
                    })(e, I, S, f);
                    if (null != r) return r;
                }, [e, t, G, T, j, H, F, S, I, f]),
                [$, X] = (0, C.ru)(null != z);
            return l.useMemo(() => {
                if (null != t) {
                    if (G) return { type: L.o.PERKS_AVAILABLE, markAsDismissed: o };
                    if (T) {
                        if (P === h.QS.GAME_SERVER_HOSTING)
                            return { type: L.o.GAME_SERVER_HOSTING_AVAILABLE, markAsDismissed: O };
                        let e = h.Q0[P],
                            n = Object.values(t.allPowerups).filter((t) => e.has(t.skuId));
                        if (0 === n.length) return;
                        return { powerups: n, type: L.o.NEW_PERK_AVAILABLE, markAsDismissed: O };
                    }
                    if (H && null != w) return { type: L.o.BOOST_TO_UNLOCK, powerup: w, markAsDismissed: B };
                    if (F && null != W)
                        return { type: L.o.EXPIRING_PERK, featuredExpiringPowerup: W, markAsDismissed: v };
                    if (j) return { type: L.o.GAME_SERVER_NEW_GAMES, markAsDismissed: Q };
                    if ($ === i.M.GUILD_POWERUP_NOTIFICATION && null != z)
                        return {
                            ...z,
                            markAsDismissed: (e) => {
                                (X(e), z.markAsDismissed(e));
                            },
                        };
                }
            }, [t, G, o, z, $, X, T, O, P, H, w, B, F, W, v, j, Q]);
        })(e, k ?? void 0);
    if (null !== k && (null != V || B || null != H)) return { indicator: V, showUnread: B, popout: H };
}
function B(e) {
    let t = (0, r.bG)([I.A], () => I.A.getStateForGuild(e)),
        n = V(e);
    ((0, w.m)(e),
        l.useEffect(() => {
            (0, G.Zm)(e);
        }, [e]),
        l.useEffect(() => {
            let e = new Set([L.o.BOOST_TO_UNLOCK, L.o.EXPIRING_PERK]);
            (n?.popout?.type != null && e.has(n.popout.type)) || n?.popout?.markAsDismissed(k.i.AUTO_DISMISS);
        }, [n]),
        l.useEffect(() => {
            null != t &&
                d.fi.forEach((n) => {
                    let l = h.a8[n];
                    if (null == l || null == t.unlockedPowerups[l]) return;
                    let u = h.On[n];
                    null != u && (0, _._$)(u, e, !1, k.i.AUTO_DISMISS);
                });
        }, [e, t]));
}
