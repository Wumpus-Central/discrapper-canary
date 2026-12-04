(n.d(t, { A: () => v }), n(574332));
var i = n(439372),
    r = n(372058),
    a = n(377840),
    s = n(708465);
(n(627363), n(587895), n(503406));
var l = n(292572),
    o = n(122906),
    d = n(128391),
    c = n(73153),
    u = n(167189),
    _ = n(254160),
    E = n(67480),
    A = n(733391),
    f = n(945810);
((0, f.mj)({
    name: "2026-08-social-layer-storefront-mobile-embed",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
}),
    (0, f.mj)({
        name: "2026-10-social-layer-storefront-mobile-multi-sku-embed",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }));
var h = n(637893),
    I = n(137277),
    p = n(227327);
let m = new Set();
function g(e, t) {
    m.has(e) ||
        (m.add(e),
        (0, _.f)(async () => {
            try {
                await t();
            } finally {
                m.delete(e);
            }
        }));
}
var T = n(734057),
    S = n(168543);
let N = (0, f.mj)({
    name: "2026-11-profile-embed-rendering-mobile",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var C = n(917445);
let O = "MessageCodedLinkManager";
n(299091);
var R = n(780788),
    L = n(818348);
function y(e, t) {
    let n = (0, R.Ay)(e);
    null != n &&
        0 !== n.length &&
        n.forEach((e) => {
            let { type: n, code: i } = e;
            switch (n) {
                case u.I.INVITE:
                    break;
                case u.I.TEMPLATE:
                    (0, _.f)(async () => {
                        null == o.A.getGuildTemplate(i) && (await l.A.resolveGuildTemplate(i));
                    });
                    break;
                case u.I.BUILD_OVERRIDE:
                case u.I.MANUAL_BUILD_OVERRIDE:
                case u.I.EVENT:
                case u.I.CHANNEL_LINK:
                case u.I.ACTIVITY_BOOKMARK:
                case u.I.EMBEDDED_ACTIVITY_INVITE:
                case u.I.GUILD_PRODUCT:
                case u.I.SERVER_SHOP:
                case u.I.QUESTS_EMBED:
                case u.I.APP_DIRECTORY_STOREFRONT:
                case u.I.APP_DIRECTORY_STOREFRONT_SKU:
                case u.I.APP_OAUTH2_LINK:
                case u.I.COLLECTIBLES_SHOP:
                case u.I.EXPERIMENT:
                case u.I.GAME_PROFILE:
                case u.I.GAME_SERVER_SHARE:
                case u.I.CONJURE_PROJECT:
                case u.I.USER_WISHLIST:
                    break;
                case u.I.USER_PROFILE:
                    !(function (e, t) {
                        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        if (
                            !(n
                                ? (function (e) {
                                      let { enabled: t } = N.getConfig({ location: e });
                                      return t;
                                  })(O)
                                : (0, S.l)(O))
                        )
                            return;
                        let i = null == t ? void 0 : (T.A.getChannel(t)?.guild_id ?? void 0);
                        (0, _.f)(async () => {
                            try {
                                await (0, C.A)(e, void 0, { guildId: i, withMutualGuilds: !0, withMutualFriends: !0 });
                            } catch {}
                        });
                    })(i, t);
                    break;
                case u.I.GAME_ORGANIZATION_INVITE:
                    (0, r.bz)("MessageCodedLinkManager") &&
                        (0, _.f)(async () => {
                            (await s.i.fetchMany([i]), (0, a.A)(i).catch(L.tE));
                        });
                    break;
                case u.I.SOCIAL_LAYER_STOREFRONT:
                case u.I.SOCIAL_LAYER_STOREFRONT_APP:
                    !(function (e, t) {
                        let n = (0, p.rg)(t);
                        if (null == n) return;
                        let i =
                            e === u.I.SOCIAL_LAYER_STOREFRONT_APP
                                ? { type: "application", applicationId: n.scopeId }
                                : { type: "guild", guildId: n.scopeId };
                        if (n.skuIds.length > 1) {
                            if (!(0, h.x)("resolveStorefrontCodedLink")) return;
                            g(`${e}:${n.scopeId}`, async () => {
                                "application" === i.type
                                    ? await (0, A.ap)(i.applicationId, { eager: !1 })
                                    : await (0, A.Rw)(i.guildId, { eager: !1 });
                            });
                            return;
                        }
                        let [r] = n.skuIds;
                        null != E.A.get(r) ||
                            E.A.isFetching(r) ||
                            E.A.didFetchingSkuFail(r) ||
                            (c.h.dispatch({
                                type: "STORE_LISTINGS_FETCH_START",
                                skuId: r,
                                withGoogleSkuIds: (0, I.A)().withGoogleSkuIds,
                            }),
                            g((0, p.m5)([r], n.scopeId), async () => {
                                let e = (0, I.A)();
                                "application" === i.type
                                    ? await (0, A.Pp)(i.applicationId, r, e)
                                    : await (0, A.qf)(i.guildId, r, e);
                            }));
                    })(n, i);
                    break;
                case u.I.APP_DIRECTORY_PROFILE:
                    break;
                default:
                    throw Error(`Unknown coded link type: ${n}`);
            }
        });
}
function b(e) {
    (y(e.content ?? null, e.channel_id),
        e.message_snapshots?.forEach((t) => {
            let { message: n } = t;
            return y(n.content, e.channel_id);
        }));
}
class D extends i.A {
    constructor() {
        (super(), (0, d.A)(this, b));
    }
}
let v = new D();
