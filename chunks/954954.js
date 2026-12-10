n.d(t, { A: () => $ });
var i = n(439372),
    r = n(372058),
    a = n(377840),
    s = n(708465);
(n(627363), n(587895), n(503406));
var l = n(292572),
    o = n(122906),
    d = n(916988),
    c = n(128391),
    u = n(73153),
    _ = n(167189),
    E = n(254160),
    A = n(67480),
    f = n(733391),
    h = n(945810);
((0, h.mj)({
    name: "2026-08-social-layer-storefront-mobile-embed",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
}),
    (0, h.mj)({
        name: "2026-10-social-layer-storefront-mobile-multi-sku-embed",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }));
var I = n(637893),
    p = n(137277),
    m = n(227327);
let g = new Set();
function T(e, t) {
    g.has(e) ||
        (g.add(e),
        (0, E.fZ)(async () => {
            try {
                await t();
            } finally {
                g.delete(e);
            }
        }));
}
var S = n(158390),
    N = n(51906),
    C = n(620632),
    O = n(734057),
    R = n(927813),
    y = n(851767);
let L = (0, h.mj)({
    name: "2026-11-profile-embed-rendering-mobile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var b = n(917445);
let D = 10 * R.A.Millis.MINUTE,
    v = R.A.Millis.MINUTE,
    P = R.A.Millis.HOUR;
function M() {
    return {
        controller: new AbortController(),
        lookupCount: 0,
        windowStart: 0,
        pausedUntil: 0,
        rateLimitBackoff: new S.A(v, P),
        pendingLookupKeys: new Set(),
    };
}
let U = M();
function w(e) {
    return Date.now() - e.windowStart < D ? e.lookupCount : 0;
}
function G(e, t) {
    return 50 > w(e) && Date.now() >= e.pausedUntil && !(0, b.b)(y.A.getUserProfile(t));
}
u.h.subscribe("LOGOUT", () => {
    (U.controller.abort(), (U = M()));
});
var x = n(799704),
    k = n(596344),
    F = n(309010),
    B = n(780788),
    V = n(818348);
let H = new Set();
function j(e, t) {
    let n = (0, B.Ay)(e);
    null != n &&
        0 !== n.length &&
        n.forEach((e) => {
            let { type: n, code: i } = e;
            switch (n) {
                case _.I.INVITE:
                    break;
                case _.I.TEMPLATE:
                    (0, E.fZ)(async () => {
                        null == o.A.getGuildTemplate(i) && (await l.A.resolveGuildTemplate(i));
                    });
                    break;
                case _.I.BUILD_OVERRIDE:
                case _.I.MANUAL_BUILD_OVERRIDE:
                case _.I.EVENT:
                case _.I.CHANNEL_LINK:
                case _.I.ACTIVITY_BOOKMARK:
                case _.I.EMBEDDED_ACTIVITY_INVITE:
                case _.I.GUILD_PRODUCT:
                case _.I.SERVER_SHOP:
                case _.I.QUESTS_EMBED:
                case _.I.APP_DIRECTORY_STOREFRONT:
                case _.I.APP_DIRECTORY_STOREFRONT_SKU:
                case _.I.APP_OAUTH2_LINK:
                case _.I.COLLECTIBLES_SHOP:
                case _.I.EXPERIMENT:
                case _.I.GAME_PROFILE:
                case _.I.GAME_SERVER_SHARE:
                case _.I.CONJURE_PROJECT:
                case _.I.USER_WISHLIST:
                    break;
                case _.I.USER_PROFILE:
                    !(function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        if (
                            !(
                                !n ||
                                (function (e) {
                                    let { enabled: t } = L.getConfig({ location: e });
                                    return t;
                                })("MessageCodedLinkManager")
                            )
                        )
                            return;
                        let i = null == t ? void 0 : (O.A.getChannel(t)?.guild_id ?? void 0),
                            r = `${e}:${i ?? ""}`,
                            a = U;
                        !a.pendingLookupKeys.has(r) &&
                            G(a, e) &&
                            (a.pendingLookupKeys.add(r),
                            (0, N.yO)(
                                (0, E.fZ)(async () => {
                                    try {
                                        await (async function (e, t, n) {
                                            if (!G(e, t)) return;
                                            let i =
                                                (0 === w(e) && ((e.windowStart = Date.now()), (e.lookupCount = 0)),
                                                e.lookupCount++,
                                                e.windowStart);
                                            try {
                                                (await (0, b.A)(t, void 0, {
                                                    guildId: n,
                                                    withMutualGuilds: !0,
                                                    withMutualFriends: !0,
                                                }))
                                                    ? e.rateLimitBackoff.succeed()
                                                    : e.windowStart === i && e.lookupCount > 0 && e.lookupCount--;
                                            } catch (t) {
                                                !(function (e, t) {
                                                    if (!(t instanceof C.oh) || !(0, C.RU)(t.status)) return;
                                                    let n =
                                                            null != t.retryAfter
                                                                ? t.retryAfter * R.A.Millis.SECOND
                                                                : e.rateLimitBackoff.fail(),
                                                        i = Date.now() + Math.min(n, P);
                                                    e.pausedUntil = Math.max(e.pausedUntil, i);
                                                })(e, t);
                                            }
                                        })(a, e, i);
                                    } finally {
                                        a.pendingLookupKeys.delete(r);
                                    }
                                }, a.controller.signal),
                            ));
                    })(i, t);
                    break;
                case _.I.GAME_ORGANIZATION_INVITE:
                    (0, r.bz)("MessageCodedLinkManager") &&
                        (0, E.fZ)(async () => {
                            (await s.i.fetchMany([i]), (0, a.A)(i).catch(V.tE));
                        });
                    break;
                case _.I.SOCIAL_LAYER_STOREFRONT:
                case _.I.SOCIAL_LAYER_STOREFRONT_APP:
                    !(function (e, t) {
                        let n = (0, m.rg)(t);
                        if (null == n) return;
                        let i =
                            e === _.I.SOCIAL_LAYER_STOREFRONT_APP
                                ? { type: "application", applicationId: n.scopeId }
                                : { type: "guild", guildId: n.scopeId };
                        if (n.skuIds.length > 1) {
                            if (!(0, I.x)("resolveStorefrontCodedLink")) return;
                            T(`${e}:${n.scopeId}`, async () => {
                                "application" === i.type
                                    ? await (0, f.ap)(i.applicationId, { eager: !1 })
                                    : await (0, f.Rw)(i.guildId, { eager: !1 });
                            });
                            return;
                        }
                        let [r] = n.skuIds;
                        null != A.A.get(r) ||
                            A.A.isFetching(r) ||
                            A.A.didFetchingSkuFail(r) ||
                            (u.h.dispatch({
                                type: "STORE_LISTINGS_FETCH_START",
                                skuId: r,
                                withGoogleSkuIds: (0, p.A)().withGoogleSkuIds,
                            }),
                            T((0, m.m5)([r], n.scopeId), async () => {
                                let e = (0, p.A)();
                                "application" === i.type
                                    ? await (0, f.Pp)(i.applicationId, r, e)
                                    : await (0, f.qf)(i.guildId, r, e);
                            }));
                    })(n, i);
                    break;
                case _.I.APP_DIRECTORY_PROFILE:
                    break;
                default:
                    throw Error(`Unknown coded link type: ${n}`);
            }
        });
}
function W(e) {
    (j(e.content ?? null, e.channel_id),
        e.message_snapshots?.forEach((t) => {
            let { message: n } = t;
            return j(n.content, e.channel_id);
        }));
}
function Y(e, t) {
    return (n) => {
        ("function" == typeof e ? e(n) : e?.callback(n), t(n));
    };
}
class K extends i.A {
    inviteSubscriptions = new Map();
    channelInvites = new Map();
    channelMemberships = new Map();
    channelCacheLoads = new Map();
    messageInvites = new WeakMap();
    getMessageInvites(e) {
        let t,
            { codedLinks: n, messageSnapshots: i } = e;
        if (0 === n.length && 0 === i.length) return H;
        let r = this.messageInvites.get(e);
        if (null != r) return r;
        function a(e) {
            for (let n of e) n.type === _.I.INVITE && (t ??= new Set()).add(n.code);
        }
        for (let e of (a(n), i)) a(e.message.codedLinks);
        let s = t ?? H;
        return (this.messageInvites.set(e, s), s);
    }
    setMessageInvites(e, t, n) {
        let i = this.channelInvites.get(e);
        if (null == i) return;
        let r = i.get(t) ?? H;
        if (r !== n) {
            for (let e of r)
                if (!n.has(e)) {
                    let t = this.inviteSubscriptions.get(e);
                    (t.count--, 0 === t.count && (t.unsubscribe(), this.inviteSubscriptions.delete(e)));
                }
            for (let e of n)
                if (!r.has(e)) {
                    let t = this.inviteSubscriptions.get(e);
                    null != t ? t.count++ : this.inviteSubscriptions.set(e, { count: 1, unsubscribe: (0, d.WL)(e) });
                }
            0 === n.size ? i.delete(t) : i.set(t, n);
        }
    }
    updateMessageInvites = (e) => {
        let { channel_id: t, id: n } = e;
        if (null == t || null == n || !this.channelInvites.has(t)) return;
        let i = k.A.getMessages(t).get(n);
        this.setMessageInvites(t, n, null == i ? H : this.getMessageInvites(i));
    };
    rebuildChannelInvites(e) {
        if (!this.channelInvites.has(e)) return;
        let t = k.A.getMessages(e);
        (this.channelCacheLoads.set(e, t.cacheLoadSequenceId),
            this.channelMemberships.set(e, t.membershipVersion),
            this.pruneChannelInvites(e),
            t.forEach((t) => this.setMessageInvites(e, t.id, this.getMessageInvites(t))));
    }
    pruneChannelInvites(e) {
        let t = this.channelInvites.get(e);
        if (null == t || 0 === t.size) return;
        let n = k.A.getMessages(e);
        for (let i of t.keys()) n.has(i, !1) || this.setMessageInvites(e, i, H);
    }
    refreshInviteSubscriptions = () => {
        let e = F.Ay.getChannelId(),
            t = null == e ? null : x.Ay.getCurrentSidebarChannelId(e),
            n = new Set([e, t]);
        for (let [e, t] of this.channelInvites)
            if (!n.has(e)) {
                for (let n of t.keys()) this.setMessageInvites(e, n, H);
                (this.channelInvites.delete(e), this.channelCacheLoads.delete(e), this.channelMemberships.delete(e));
            }
        for (let e of n)
            null != e &&
                (this.channelInvites.has(e)
                    ? this.channelCacheLoads.get(e) !== k.A.getMessages(e).cacheLoadSequenceId
                        ? this.rebuildChannelInvites(e)
                        : this.channelMemberships.get(e) !== k.A.getMessages(e).membershipVersion &&
                          (this.channelMemberships.set(e, k.A.getMessages(e).membershipVersion),
                          this.pruneChannelInvites(e))
                    : (this.channelInvites.set(e, new Map()), this.rebuildChannelInvites(e)));
    };
    constructor() {
        (super(), (0, c.A)(this, W));
    }
    setupInviteSubscriptions() {
        ((this.actions.MESSAGE_CREATE = {
            autoSubscribe: !1,
            callback: Y(this.actions.MESSAGE_CREATE, (e) => {
                let { message: t } = e;
                return this.updateMessageInvites(t);
            }),
        }),
            (this.actions.MESSAGE_UPDATE = Y(this.actions.MESSAGE_UPDATE, (e) => {
                let { message: t } = e;
                return this.updateMessageInvites(t);
            })),
            (this.actions.LOAD_MESSAGES_SUCCESS = Y(this.actions.LOAD_MESSAGES_SUCCESS, (e) => {
                let { messages: t } = e;
                return t.forEach(this.updateMessageInvites);
            })),
            (this.actions.LOAD_MESSAGES_AROUND_SUCCESS = Y(this.actions.LOAD_MESSAGES_AROUND_SUCCESS, (e) => {
                let { messages: t } = e;
                return t.forEach(this.updateMessageInvites);
            })),
            (this.actions.LOCAL_MESSAGES_LOADED = {
                autoSubscribe: !1,
                callback: (e) => {
                    let { messages: t } = e;
                    return t.forEach(this.updateMessageInvites);
                },
            }),
            (this.actions.CACHE_LOADED = {
                autoSubscribe: !1,
                callback: () => {
                    for (let e of this.channelInvites.keys()) this.rebuildChannelInvites(e);
                },
            }),
            (this.actions.LOAD_MESSAGES_SUCCESS_CACHED = {
                autoSubscribe: !1,
                callback: (e) => {
                    let { channelId: t } = e;
                    return this.rebuildChannelInvites(t);
                },
            }),
            (this.actions.BACKGROUND_SYNC_CHANNEL_MESSAGES = {
                autoSubscribe: !1,
                callback: (e) => {
                    let { changesByChannelId: t } = e;
                    for (let e of this.channelInvites.keys()) {
                        let n = t[e];
                        (n?.new_messages?.forEach(this.updateMessageInvites),
                            n?.modified_messages?.forEach(this.updateMessageInvites));
                    }
                },
            }),
            this.stores.set(k.A, this.refreshInviteSubscriptions),
            this.stores.set(F.Ay, this.refreshInviteSubscriptions),
            this.stores.set(x.Ay, this.refreshInviteSubscriptions));
    }
    _terminate() {
        for (let { unsubscribe: e } of this.inviteSubscriptions.values()) e();
        (this.inviteSubscriptions.clear(),
            this.channelInvites.clear(),
            this.channelCacheLoads.clear(),
            this.channelMemberships.clear(),
            (this.messageInvites = new WeakMap()));
    }
}
let $ = new K();
