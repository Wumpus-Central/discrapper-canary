let i;
var r = n(855986),
    a = n(73153),
    s = n(773669),
    l = n(46653);
let o = {},
    d = {},
    u = {},
    c = {},
    _ = {},
    E = {},
    f = {},
    A = {},
    h = {},
    I = {},
    p = {},
    m = new Set(),
    g = { state: "idle" },
    T = new Set(),
    S = {},
    N = {},
    C = {},
    O = {},
    R = new Set(),
    y = null;
function L(e) {
    return {
        guildId: "guild" === e.type ? e.guildId : N[e.applicationId],
        applicationId: "guild" === e.type ? S[e.guildId] : e.applicationId,
    };
}
function b(e, t, n) {
    (null != e && (d[e] = { ...d[e], ...n }), null != t && (u[t] = { ...u[t], ...n }), (d = { ...d }), (u = { ...u }));
}
function D() {
    if (i === s.default.locale) return !1;
    ((i = s.default.locale), (o = {}), (d = {}), (u = {}), (c = {}), (_ = {}), (E = {}), (f = {}), (A = {}));
}
class v extends r.Ay.Store {
    static displayName = "SocialLayerStorefrontStore";
    initialize() {
        (this.waitFor(l.default, s.default), this.syncWith([s.default], D), (i = s.default.locale));
    }
    getStorefrontData(e) {
        return d[e];
    }
    getStorefrontDataForApplicationId(e) {
        return u[e];
    }
    getLoadedStorefrontApplicationIds() {
        return Object.keys(u);
    }
    getStorefrontFetchState(e) {
        let { guildId: t, applicationId: n } = L(e);
        return null != t ? d[t] : null != n ? u[n] : void 0;
    }
    getSkuAssets() {
        return f;
    }
    getStorefrontMetadata(e) {
        return A[e];
    }
    getStorefrontEntries(e) {
        return c[e];
    }
    getStorefrontById(e) {
        return _[e];
    }
    getPreviewStorefrontId(e) {
        return E[e] ?? null;
    }
    getStorefrontState(e) {
        if (null != e) return o[e];
    }
    getAnnouncement(e) {
        return h[e];
    }
    getConfig() {
        return "success" === g.state || "loading" === g.state ? g.config : null;
    }
    getGameShopTemplate() {
        return this.getConfig()?.gameShopTemplate ?? null;
    }
    getConfigForApplicationId(e) {
        return O[e];
    }
    getApplicationIdFromDetectableId(e) {
        return C[e];
    }
    getDetectableIdsToApplicationIds() {
        return C;
    }
    getGuildIdFromApplicationId(e) {
        return null != e ? N[e] : void 0;
    }
    getApplicationIdFromGuildId(e) {
        if (null != e) return S[e] ?? d[e]?.storefront?.applicationId;
    }
    getConfigFetchState() {
        return g;
    }
    getStorefrontApplicationIds() {
        return T;
    }
    hasStorefrontForApplicationId(e) {
        return null != e && T.has(e);
    }
    getStorefrontGuildIds() {
        return R;
    }
    getSKUEligibility(e) {
        return I[e]?.state;
    }
    getSKUEligibilityEntry(e) {
        return I[e];
    }
    getNormalizedSKUEligibility(e) {
        return I[e]?.state !== "ineligible";
    }
    getAnnouncementModalContentConfig() {
        return y;
    }
}
let P = new v(a.h, {
    LOGOUT: function () {
        ((f = {}),
            (A = {}),
            (I = {}),
            (p = {}),
            (u = {}),
            (d = {}),
            (c = {}),
            (_ = {}),
            (E = {}),
            (m = new Set()),
            (g = { state: "idle" }),
            (T = new Set()),
            (S = {}),
            (N = {}),
            (C = {}),
            (O = {}),
            (R = new Set()),
            (y = null));
    },
    STOREFRONT_PROMOTION_ID_OVERRIDE_SET: function () {
        ((u = {}), (d = {}));
    },
    POST_CONNECTION_OPEN: function () {
        ((I = {}), (p = {}), (m = new Set()));
    },
    ENTITLEMENT_CREATE: function (e) {
        let { entitlement: t } = e;
        if (null == I[t.sku_id]) return !1;
        ((I = { ...I }), delete I[t.sku_id]);
    },
    INTERACTION_FAILURE: function (e) {
        let { interactionId: t } = e;
        if (null == t) return !1;
        let n = p[t];
        if (null == n) {
            if (Object.values(I).some((e) => "checking" === e.state)) {
                if (m.size >= 25) {
                    let e = m.values().next().value;
                    m.delete(e);
                }
                m.add(t);
            }
            return !1;
        }
        ((I = { ...I, [n]: { state: "error", reason: "interaction_failure" } }), delete p[t]);
    },
    INTERACTION_SUCCESS: function (e) {
        let { interactionId: t } = e;
        if (null == p[t]) return !1;
        delete p[t];
    },
    SOCIAL_LAYER_STOREFRONT_LOAD: function (e) {
        let { guildOrApplicationId: t } = e,
            { guildId: n, applicationId: i } = L(t);
        b(n, i, { state: "loading" });
    },
    SOCIAL_LAYER_STOREFRONT_LOAD_SUCCESS: function (e) {
        let { guildOrApplicationId: t, storefront: n } = e,
            i = "guild" === t.type ? t.guildId : L(t).guildId;
        (null != i && null == S[i] && ((S[i] = n.applicationId), (S = { ...S })),
            null != n.applicationId &&
                null != i &&
                null == N[n.applicationId] &&
                ((N[n.applicationId] = i), (N = { ...N })),
            b(i, n.applicationId, { state: "fetched", fetchedAt: Date.now(), storefront: n }),
            null != n.assets && (f = { ...f, ...n.assets }));
    },
    SOCIAL_LAYER_STOREFRONT_PARTIAL_LOAD_SUCCESS: function (e) {
        let { assets: t } = e;
        f = { ...f, ...t };
    },
    SOCIAL_LAYER_STOREFRONT_METADATA_LOAD_SUCCESS: function (e) {
        let { applicationId: t, storefrontMetadata: n } = e;
        A = { ...A, [t]: n };
    },
    SOCIAL_LAYER_STOREFRONT_LOAD_FAILURE: function (e) {
        let { guildOrApplicationId: t, eager: n } = e,
            { guildId: i, applicationId: r } = L(t),
            a = null != i ? d[i] : null != r ? u[r] : void 0;
        if (null == a) return !1;
        if (n)
            if ("loading" === a.state && null != a.storefront) b(i, r, { state: "fetched" });
            else (null != i && delete d[i], null != r && delete u[r], (d = { ...d }), (u = { ...u }));
        else b(i, r, { state: "error", fetchedAt: Date.now(), storefront: void 0 });
    },
    SET_SOCIAL_LAYER_STOREFRONT_STATE: function (e) {
        let { applicationId: t, pageIndex: n, skuId: i } = e;
        ((o[t] = { activePage: n, activeSkuId: i }), (o = { ...o }));
    },
    SOCIAL_LAYER_STOREFRONT_ANNOUNCEMENT_FETCH_START: function (e) {
        let { guildId: t } = e;
        (h = { ...h })[t] = { state: "loading" };
    },
    SOCIAL_LAYER_STOREFRONT_ANNOUNCEMENT_FETCH_SUCCESS: function (e) {
        let { guildId: t, announcement: n } = e;
        (h = { ...h })[t] = { state: "success", announcement: n };
    },
    SOCIAL_LAYER_STOREFRONT_ANNOUNCEMENT_FETCH_FAILURE: function (e) {
        let { guildId: t } = e;
        (h = { ...h })[t] = { state: "error" };
    },
    SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_START: function () {
        g = { state: "loading", config: "success" === g.state ? g.config : null };
    },
    SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_SUCCESS: function (e) {
        let { config: t } = e;
        ((g = { state: "success", config: t, fetchedAt: Date.now() }),
            (T = new Set(t.storefronts.map((e) => e.applicationId))),
            (R = new Set(t.storefronts.filter((e) => null != e.guildId).map((e) => e.guildId))),
            (S = t.storefronts.reduce((e, t) => (null != t.guildId && (e[t.guildId] = t.applicationId), e), {})),
            (N = t.storefronts.reduce(
                (e, t) => (null != t.guildId && ((e[t.applicationId] = t.guildId), (e[t.gameId] = t.guildId)), e),
                {},
            )),
            (C = t.storefronts.reduce(
                (e, t) => ((e[t.gameId] = t.applicationId), (e[t.applicationId] = t.applicationId), e),
                {},
            )),
            (O = t.storefronts.reduce((e, t) => ((e[t.applicationId] = t), e), {})));
    },
    SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_FAILURE: function () {
        g = { state: "error", fetchedAt: Date.now() };
    },
    SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_CHECK_START: function (e) {
        let { skuId: t } = e;
        I = { ...I, [t]: { state: "checking" } };
    },
    SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_CHECK_CREATE: function (e) {
        let { skuId: t, interactionId: n } = e;
        if (I[t]?.state !== "checking") return !1;
        if (m.has(n)) {
            (m.delete(n), (I = { ...I, [t]: { state: "error", reason: "interaction_failure" } }));
            return;
        }
        p[n] = t;
    },
    SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_CHECK_FAILURE: function (e) {
        let { skuId: t, reason: n = "http_error", httpStatus: i } = e,
            r = I[t];
        if (r?.state !== "checking" && "interaction_deadline" === n) return !1;
        I = { ...I, [t]: { state: "error", reason: n, httpStatus: i } };
    },
    SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_RESPONSE: function (e) {
        let { skuId: t, recipientId: n, eligible: i, ineligibleReason: r } = e;
        if (l.default.getId() !== n) return !1;
        I = { ...I, [t]: i ? { state: "eligible" } : { state: "ineligible", ineligibleReason: r } };
    },
    SOCIAL_LAYER_STOREFRONT_ENTRIES_LOAD: function (e) {
        let { applicationId: t } = e;
        c = { ...c, [t]: { state: "loading" } };
    },
    SOCIAL_LAYER_STOREFRONT_ENTRIES_LOAD_SUCCESS: function (e) {
        let { applicationId: t, entries: n } = e;
        c = { ...c, [t]: { state: "fetched", entries: n, fetchedAt: Date.now() } };
    },
    SOCIAL_LAYER_STOREFRONT_ENTRIES_LOAD_FAILURE: function (e) {
        let { applicationId: t } = e;
        c = { ...c, [t]: { state: "error", fetchedAt: Date.now() } };
    },
    SOCIAL_LAYER_STOREFRONT_BY_ID_LOAD: function (e) {
        let { storefrontId: t } = e;
        _ = { ..._, [t]: { ..._[t], storefront: null, state: "loading", fetchedAt: null } };
    },
    SOCIAL_LAYER_STOREFRONT_BY_ID_LOAD_SUCCESS: function (e) {
        let { storefrontId: t, storefront: n } = e;
        ((_ = { ..._, [t]: { storefront: n, state: "fetched", fetchedAt: Date.now() } }),
            null != n.assets && (f = { ...f, ...n.assets }));
    },
    SOCIAL_LAYER_STOREFRONT_BY_ID_LOAD_FAILURE: function (e) {
        let { storefrontId: t } = e;
        _ = { ..._, [t]: { storefront: null, state: "error", fetchedAt: Date.now() } };
    },
    SOCIAL_LAYER_STOREFRONT_SET_PREVIEW: function (e) {
        let { applicationId: t, storefrontId: n } = e;
        ((E = { ...E }), null == n ? delete E[t] : (E[t] = n));
    },
    SOCIAL_LAYER_STOREFRONT_LAUNCH_ANNOUNCEMENT_FETCH_SUCCESS: function (e) {
        let { config: t } = e;
        y = t;
    },
    SOCIAL_LAYER_STOREFRONT_LAUNCH_ANNOUNCEMENT_FETCH_FAILURE: function () {
        y = null;
    },
});
n.d(t, {}, { A: P });
