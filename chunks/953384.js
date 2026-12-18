let i;
var r = n(855986),
    a = n(73153),
    s = n(194862),
    l = n(327891),
    o = n(927813),
    d = n(723702);
let u = o.A.Millis.DAY,
    c = new s.A(),
    _ = "",
    E = null,
    f = !1;
class A extends r.Ay.PersistedStore {
    static displayName = "NonGameStore";
    static persistKey = "NonGameStore";
    initialize(e) {
        null != e && (null != e.etag && (_ = e.etag), e.nonGames?.forEach((e) => c.set(e.id, e)));
    }
    getState() {
        return (0, d.xl)() ? { etag: _, nonGames: c.values() } : { etag: "", nonGames: [] };
    }
    get nonGames() {
        return c.values();
    }
    get fetching() {
        return !0 === i;
    }
    get etag() {
        return _;
    }
    get lastFetched() {
        return E;
    }
    get hasAttemptedFetch() {
        return f;
    }
    get ttl() {
        return u;
    }
    getById(e) {
        return c.get(e);
    }
    canFetch() {
        return !i && (null == E || Date.now() >= E + u);
    }
}
let h = new A(a.h, {
    NON_GAMES_DATABASE_FETCH: function () {
        i = !0;
    },
    NON_GAMES_DATABASE_FETCH_FAIL: function () {
        ((i = !1), (f = !0));
    },
    NON_GAMES_DATABASE_UPDATE: function (e) {
        let { nonGames: t, etag: n } = e;
        for (let e of (null != n && _ !== n && (c.clear(), (_ = n)), t))
            c.set(e.id, {
                id: e.id,
                name: e.name,
                executables: (e.executables ?? []).map(l.lg),
                aliases: e.aliases ?? [],
                thirdPartySkus: e.third_party_skus ?? [],
            });
        ((i = void 0), (E = Date.now()), (f = !0));
    },
});
n.d(t, {}, { A: h });
