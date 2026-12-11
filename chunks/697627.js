var T,
    s = E(855986),
    a = E(73153);
let n = new Map(),
    C = new Map();
var r =
    (((T = {})[(T.NOT_FETCHED = 0)] = "NOT_FETCHED"),
    (T[(T.FETCHING = 1)] = "FETCHING"),
    (T[(T.FETCHED = 2)] = "FETCHED"),
    T);
class i extends s.Ay.Store {
    static displayName = "CreatorMonetizationStore";
    getPriceTiersFetchStateForGuildAndType(e, t) {
        return C.get(e)?.get(t) ?? 0;
    }
    getPriceTiersForGuildAndType(e, t) {
        return n.get(e)?.get(t);
    }
}
let _ = new i(a.h, {
    CONNECTION_OPEN: function () {
        (n.clear(), C.clear());
    },
    CREATOR_MONETIZATION_PRICE_TIERS_FETCH: function (e) {
        let { guildId: t, priceTierType: E } = e;
        (C.has(t) || C.set(t, new Map()), C.get(t).set(E, 1));
    },
    CREATOR_MONETIZATION_PRICE_TIERS_FETCH_SUCCESS: function (e) {
        let { guildId: t, priceTierType: E, priceTiers: T } = e;
        (C.has(t) || C.set(t, new Map()), C.get(t).set(E, 2), n.has(t) || n.set(t, new Map()), n.get(t).set(E, T));
    },
    CREATOR_MONETIZATION_PRICE_TIERS_FETCH_FAILURE: function (e) {
        let { guildId: t, priceTierType: E } = e;
        (C.has(t) || C.set(t, new Map()), C.get(t).set(E, 2));
    },
});
E.d(t, {}, { A: _, e: r });
