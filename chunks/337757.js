var I = i(855986),
    n = i(73153);
let c = { fetched: !1, fetching: !1, affinities: [] };
class h extends I.Ay.Store {
    get hasFetched() {
        return c.fetched;
    }
    get isFetching() {
        return c.fetching;
    }
    get affinities() {
        return c.affinities;
    }
}
let _ = new h(n.h, {
    BILLING_PREMIUM_AFFINITY_FETCH_START: function (t) {
        let {} = t;
        c.fetching = !0;
    },
    BILLING_PREMIUM_AFFINITY_FETCHED: function (t) {
        let {} = t;
        ((c.fetched = !0), (c.fetching = !1));
    },
    BILLING_PREMIUM_AFFINITY_FETCH_SUCCEEDED: function (t) {
        let { res: e } = t;
        c.affinities = e;
    },
    LOGOUT: function () {
        ((c.fetched = !1), (c.fetching = !1), (c.affinities = []));
    },
});
i.d(e, {}, { A: _ });
