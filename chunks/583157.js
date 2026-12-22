l.d(t, { Ay: () => k, Pq: () => g });
var n = l(582128),
    u = l(512750),
    r = l(164636),
    i = l(554146),
    o = l(543862),
    s = l(475669),
    A = l(45780),
    a = l(71393),
    _ = l(403362),
    d = l(473145),
    E = l(533993),
    c = l(855986),
    O = l(73153),
    P = l(645619),
    f = l(904629);
let S = {};
class I extends c.Ay.PersistedStore {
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
        return S;
    }
    initialize(e) {
        (this.waitFor(s.A, P.A, a.A), null != e && (S = e));
    }
    getNotificationStateForGuild(e) {
        return S[e];
    }
}
let R = new I(O.h, {
    GUILD_POWERUPS_ACK_NOTIFICATION: function (e) {
        let { guildId: t } = e,
            l = a.A.getGuild(t)?.premiumSubscriberCount ?? 0,
            n = P.A.getStateForGuild(t),
            u = s.A.getStateForGuild(t),
            r = (0, f.k)([...Object.values(n?.unlockedPowerups ?? {}), ...Object.values(u?.entitlements ?? {})]);
        S = {
            ...S,
            [t]: {
                lastSeenWarningNotification: new Date(r[r.length - 1]?.ends_at ?? Date.now()).getTime(),
                lastBoostCount: l,
            },
        };
    },
    GUILD_POWERUPS_RESET_NOTIFICATIONS: function () {
        S = {};
    },
});
var G = l(379229),
    C = l(263775),
    L = l(139032),
    U = l(531260),
    p = l(287809),
    m = l(682901),
    D = l(786173),
    N = l(639060),
    h = l(864310),
    T = l(482487),
    K = l(568065),
    w = l(652215),
    M = l(49999);
function k(e) {
    var t;
    let l,
        E,
        O,
        S,
        I,
        T = (0, r.bG)([R], () => R.getNotificationStateForGuild(e), [e]),
        M = (0, r.bG)([P.A], () => P.A.getStateForGuild(e)),
        { indicator: k, showUnread: g } =
            ((t = M ?? void 0),
            (l = (0, h.A)(e).available),
            (E = (0, N.A)(e, "useGuildPowerupsNotificationIndicator")),
            (O = (0, o.cN)(null != E ? E.dismissibleContent : null, e)),
            (S = null != E && !O),
            (I = (0, r.bG)([s.A], () => s.A.getStateForGuild(e))),
            n.useMemo(() => {
                if (null == t) return { indicator: void 0, showUnread: !1 };
                let { unlockedPowerups: e } = t,
                    n = (0, f.k)([...Object.values(e), ...Object.values(I?.entitlements ?? {})]),
                    u = T?.lastSeenWarningNotification ?? Date.now(),
                    r = new Date(n[n.length - 1]?.ends_at).getTime(),
                    i = T?.lastBoostCount ?? 0,
                    o = n.length > 0 && u < r,
                    s = l - i;
                return o || S
                    ? { indicator: { type: G.cD.WARNING }, showUnread: !0 }
                    : l !== i && s > 0
                      ? { indicator: { type: G.cD.UNREAD, count: s }, showUnread: !0 }
                      : { indicator: void 0, showUnread: !1 };
            }, [l, T?.lastBoostCount, T?.lastSeenWarningNotification, t, S, I?.entitlements])),
        W = (function (e, t) {
            var l, r, o, s;
            let [E, O] = ((l = null != t), (0, C.kn)(l ? [i.M.GUILD_POWERUP_PERKS_COACHMARK] : [])),
                P = E === i.M.GUILD_POWERUP_PERKS_COACHMARK,
                { available: f } = (0, h.A)(e),
                S = (0, D.A)(e, t),
                [I, R] =
                    ((r = null != t && !P),
                    (0, C.RF)(r && S > 0 ? i.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK : null, S)),
                N = I === i.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK,
                T = (0, L.A)(e),
                M = (function () {
                    let { fractionalState: e } = (0, U.A)(),
                        t = (0, c.bG)([p.default], () => p.default.getCurrentUser()?.isPremiumGroupMember() === !0);
                    return e === m.xc.NONE && !t;
                })(),
                [k, g] =
                    ((o = null != t && !P && !N && null != T && M),
                    (0, C.D8)(
                        o ? i.M.BOOST_TO_UNLOCK_COACHMARK : null,
                        e,
                        { cooldownDurationMs: G.bW, numTimesToRecur: 5 },
                        void 0,
                    )),
                W = k === i.M.BOOST_TO_UNLOCK_COACHMARK,
                B = n.useMemo(() => {
                    if (null == t || P || N || W) return;
                    let l = (function (e, t) {
                        let l = d.fi.find((e) => {
                            let l = K.a8[e],
                                n = null != l ? t.unlockedPowerups[l] : void 0;
                            return null != n && n.user_id !== K.mB;
                        });
                        if (null == l) return;
                        let n = K.On[l];
                        if (null == n || (0, A.zs)(n, e)) return;
                        let u = K.a8[l],
                            r = null != u ? t.allPowerups[u] : void 0;
                        if (null != r)
                            return {
                                type: G.o.LEVEL_REACHED,
                                powerup: r,
                                markAsDismissed: (t) => {
                                    (0, A._$)(n, e, !0, t);
                                },
                            };
                    })(e, t);
                    if (null != l) return l;
                    let n = (function (e, t, l) {
                        let n = a.A.getGuild(e)?.premiumTier ?? w.TVA.NONE,
                            r = Array.from(K.oN.values())
                                .flatMap((e) =>
                                    e.length <= 0 ||
                                    e.some((e) => {
                                        if (null != t.unlockedPowerups[e]) return !0;
                                        let l = K.wr[e];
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
                                .filter(_.Vq);
                        if (0 !== r.length) {
                            if (1 === r.length && !(0, A.zs)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: G.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, A._$)(i.V.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                            if (r.length > 1 && !(0, A.zs)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e))
                                return {
                                    type: G.o.PERKS_PURCHASABLE,
                                    powerups: r,
                                    markAsDismissed: (t) => {
                                        (0, A._$)(i.V.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK, e, !0, t);
                                    },
                                };
                        }
                    })(e, t, f);
                    if (null != n) return n;
                }, [e, t, P, N, W, f]),
                [v, b] =
                    ((s = null != B),
                    (0, C.Wl)(s ? i.M.GUILD_POWERUP_NOTIFICATION : null, { cooldownDurationMs: G.lE }));
            return n.useMemo(() => {
                if (null != t) {
                    if (P) return { type: G.o.PERKS_AVAILABLE, markAsDismissed: O };
                    if (N) {
                        let e = K.Q0[S],
                            l = Object.values(t.allPowerups).filter((t) => e.has(t.skuId));
                        if (0 === l.length) return;
                        return { powerups: l, type: G.o.NEW_PERK_AVAILABLE, markAsDismissed: R };
                    }
                    if (W && null != T) return { type: G.o.BOOST_TO_UNLOCK, powerup: T, markAsDismissed: g };
                    if (v === i.M.GUILD_POWERUP_NOTIFICATION && null != B)
                        return {
                            ...B,
                            markAsDismissed: (e) => {
                                (b(e), B.markAsDismissed(e));
                            },
                        };
                }
            }, [t, P, O, B, v, b, N, R, S, W, T, g]);
        })(e, M ?? void 0);
    if (null !== M && (null != k || g || null != W)) return { indicator: k, showUnread: g, popout: W };
}
function g(e) {
    let t = (0, r.bG)([P.A], () => P.A.getStateForGuild(e)),
        l = k(e);
    ((0, T.m)(e),
        n.useEffect(() => {
            (0, E.Zm)(e);
        }, [e]),
        n.useEffect(() => {
            l?.popout?.type !== G.o.BOOST_TO_UNLOCK && l?.popout?.markAsDismissed(M.i.AUTO_DISMISS);
        }, [l]),
        n.useEffect(() => {
            null != t &&
                d.fi.forEach((l) => {
                    let n = K.a8[l];
                    if (null == n || null == t.unlockedPowerups[n]) return;
                    let u = K.On[l];
                    null != u && (0, A._$)(u, e, !1, M.i.AUTO_DISMISS);
                });
        }, [e, t]));
}
