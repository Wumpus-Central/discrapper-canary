l.d(t, { Ay: () => k, Pq: () => B });
var n = l(582128),
    u = l(512750),
    r = l(164636),
    i = l(554146),
    o = l(543862),
    A = l(831617),
    s = l(475669),
    E = l(45780),
    _ = l(71393),
    a = l(403362),
    d = l(473145),
    G = l(533993),
    S = l(855986),
    R = l(73153),
    O = l(645619),
    I = l(904629);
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
        (this.waitFor(s.A, O.A, _.A), null != e && (f = e));
    }
    getNotificationStateForGuild(e) {
        return f[e];
    }
}
let P = new c(R.h, {
    GUILD_POWERUPS_ACK_NOTIFICATION: function (e) {
        let { guildId: t } = e,
            l = _.A.getGuild(t)?.premiumSubscriberCount ?? 0,
            n = O.A.getStateForGuild(t),
            u = s.A.getStateForGuild(t),
            r = (0, I.k)([...Object.values(n?.unlockedPowerups ?? {}), ...Object.values(u?.entitlements ?? {})]);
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
var L = l(379229),
    C = l(229548),
    N = l(139032),
    M = l(531260),
    D = l(287809),
    U = l(682901),
    p = l(786173),
    m = l(639060),
    T = l(864310),
    V = l(482487),
    h = l(568065),
    w = l(652215),
    K = l(49999);
function k(e) {
    var t;
    let l,
        G,
        R,
        f,
        c,
        V = (0, r.bG)([P], () => P.getNotificationStateForGuild(e), [e]),
        K = (0, r.bG)([O.A], () => O.A.getStateForGuild(e)),
        { indicator: k, showUnread: B } =
            ((t = K ?? void 0),
            (l = (0, T.A)(e).available),
            (G = (0, m.A)(e, "useGuildPowerupsNotificationIndicator")),
            (R = (0, o.cN)(null != G ? G.dismissibleContent : null, e)),
            (f = null != G && !R),
            (c = (0, r.bG)([s.A], () => s.A.getStateForGuild(e))),
            n.useMemo(() => {
                if (null == t) return { indicator: void 0, showUnread: !1 };
                let { unlockedPowerups: e } = t,
                    n = (0, I.k)([...Object.values(e), ...Object.values(c?.entitlements ?? {})]),
                    u = V?.lastSeenWarningNotification ?? Date.now(),
                    r = new Date(n[n.length - 1]?.ends_at).getTime(),
                    i = V?.lastBoostCount ?? 0,
                    o = n.length > 0 && u < r,
                    A = l - i;
                return o || f
                    ? { indicator: { type: L.cD.WARNING }, showUnread: !0 }
                    : l !== i && A > 0
                      ? { indicator: { type: L.cD.UNREAD, count: A }, showUnread: !0 }
                      : { indicator: void 0, showUnread: !1 };
            }, [l, V?.lastBoostCount, V?.lastSeenWarningNotification, t, f, c?.entitlements])),
        H = (function (e, t) {
            let [l, o] = (0, C.ty)(null != t),
                G = l === i.M.GUILD_POWERUP_PERKS_COACHMARK,
                { available: R } = (0, T.A)(e),
                O = (0, r.bG)([_.A], () => _.A.getGuild(e)?.features.has(w.GuildFeatures.GAME_SERVERS) ?? !1),
                I = (0, r.bG)([s.A], () => s.A.getLowestGameCostForGuild(e)),
                f = (0, p.A)(e, t),
                [c, P] = (0, C.FC)(null != t && !G, f),
                m = c === i.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK,
                V = (0, N.A)(e),
                K = (function () {
                    let { fractionalState: e } = (0, M.A)(),
                        t = (0, S.bG)([D.default], () => D.default.getCurrentUser()?.isPremiumGroupMember() === !0);
                    return e === U.xc.NONE && !t;
                })(),
                [k, B] = (0, C.ww)(null != t && !G && !m && null != V && K, e),
                H = k === i.M.BOOST_TO_UNLOCK_COACHMARK,
                g = (0, A.TS)(e, "useGuildPowerupsChannelListPopout"),
                [W, b] = (0, C.vB)(null != t && g),
                v = W === i.M.GAME_SERVER_NEW_GAMES_COACHMARK,
                F = n.useMemo(() => {
                    if (null == t || G || m || v || H) return;
                    let l = (function (e, t) {
                        let l = d.fi.find((e) => {
                            let l = h.a8[e],
                                n = null != l ? t.unlockedPowerups[l] : void 0;
                            return null != n && n.user_id !== h.mB;
                        });
                        if (null == l) return;
                        let n = h.On[l];
                        if (null == n || (0, E.zs)(n, e)) return;
                        let u = h.a8[l],
                            r = null != u ? t.allPowerups[u] : void 0;
                        if (null != r)
                            return {
                                type: L.o.LEVEL_REACHED,
                                powerup: r,
                                markAsDismissed: (t) => {
                                    (0, E._$)(n, e, !0, t);
                                },
                            };
                    })(e, t);
                    if (null != l) return l;
                    let n = (function (e, t, l) {
                        let n = _.A.getGuild(e)?.premiumTier ?? w.TVA.NONE,
                            r = Array.from(h.oN.values())
                                .flatMap((e) =>
                                    e.length <= 0 ||
                                    e.some((e) => {
                                        if (null != t.unlockedPowerups[e]) return !0;
                                        let l = h.wr[e];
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
                                    type: L.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, E._$)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                            if (r.length > 1 && !(0, E.zs)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: L.o.PERKS_PURCHASABLE,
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
                            (0, A.TS)(e, "maybeGetGameServerHostingGuildEligiblePopoutDCF") &&
                            !t &&
                            null != n &&
                            l >= n &&
                            !(0, E.zs)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e)
                        )
                            return {
                                type: L.o.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                                markAsDismissed: (t) => {
                                    (0, E._$)(i.V.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK, e, !0, t);
                                },
                            };
                    })(e, O, R, I);
                    if (null != r) return r;
                }, [e, t, G, m, v, H, R, O, I]),
                [y, Q] = (0, C.ru)(null != F);
            return n.useMemo(() => {
                if (null != t) {
                    if (G) return { type: L.o.PERKS_AVAILABLE, markAsDismissed: o };
                    if (m) {
                        if (f === h.QS.GAME_SERVER_HOSTING)
                            return { type: L.o.GAME_SERVER_HOSTING_AVAILABLE, markAsDismissed: P };
                        let e = h.Q0[f],
                            l = Object.values(t.allPowerups).filter((t) => e.has(t.skuId));
                        if (0 === l.length) return;
                        return { powerups: l, type: L.o.NEW_PERK_AVAILABLE, markAsDismissed: P };
                    }
                    if (H && null != V) return { type: L.o.BOOST_TO_UNLOCK, powerup: V, markAsDismissed: B };
                    if (v) return { type: L.o.GAME_SERVER_NEW_GAMES, markAsDismissed: b };
                    if (y === i.M.GUILD_POWERUP_NOTIFICATION && null != F)
                        return {
                            ...F,
                            markAsDismissed: (e) => {
                                (Q(e), F.markAsDismissed(e));
                            },
                        };
                }
            }, [t, G, o, F, y, Q, m, P, f, H, V, B, v, b]);
        })(e, K ?? void 0);
    if (null !== K && (null != k || B || null != H)) return { indicator: k, showUnread: B, popout: H };
}
function B(e) {
    let t = (0, r.bG)([O.A], () => O.A.getStateForGuild(e)),
        l = k(e);
    ((0, V.m)(e),
        n.useEffect(() => {
            (0, G.Zm)(e);
        }, [e]),
        n.useEffect(() => {
            l?.popout?.type !== L.o.BOOST_TO_UNLOCK && l?.popout?.markAsDismissed(K.i.AUTO_DISMISS);
        }, [l]),
        n.useEffect(() => {
            null != t &&
                d.fi.forEach((l) => {
                    let n = h.a8[l];
                    if (null == n || null == t.unlockedPowerups[n]) return;
                    let u = h.On[l];
                    null != u && (0, E._$)(u, e, !1, K.i.AUTO_DISMISS);
                });
        }, [e, t]));
}
