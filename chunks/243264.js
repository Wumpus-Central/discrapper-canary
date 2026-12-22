var i = n(635377),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(927813),
    o = n(929396);
let d = l.A.Millis.HOUR;
function u(e, t) {
    return `${e}:${t}`;
}
let c = new (r())({ max: 100, maxAge: d }),
    _ = new Set(),
    E = new (r())({ max: 500, maxAge: d });
class f extends a.Ay.Store {
    static displayName = "GameAutocompleteStore";
    getResults(e, t) {
        let n = (0, o.C7)(e);
        return null == n ? void 0 : c.peek(u(t, n));
    }
    getClosestResults(e, t) {
        let n = (0, o.C7)(e);
        if (null != n)
            for (let e = n.length; e >= 1; e--) {
                let i = n.slice(0, e),
                    r = c.peek(u(t, i));
                if (null != r) return { query: i, results: r };
            }
    }
    shouldSuppressFetch(e, t) {
        let n = (0, o.C7)(e);
        if (null == n) return !1;
        let i = u(t, n);
        return !(c.has(i) || _.has(i)) && (0, o.bC)(n, (e) => c.peek(u(t, e)));
    }
    isFetching(e, t) {
        let n = (0, o.C7)(e);
        return null != n && _.has(u(t, n));
    }
    getGameById(e) {
        return E.peek(e);
    }
}
let A = new f(s.h, {
    LOGOUT: function () {
        (c.reset(), (_ = new Set()), E.reset());
    },
    GAME_AUTOCOMPLETE_FETCH: function (e) {
        let { query: t, filterGroup: n } = e;
        _.add(u(n, t));
    },
    GAME_AUTOCOMPLETE_FETCH_SUCCESS: function (e) {
        let { query: t, filterGroup: n, results: i } = e,
            r = u(n, t);
        for (let e of (_.delete(r), c.set(r, i), i)) E.set(e.id, e);
    },
    GAME_AUTOCOMPLETE_FETCH_FAILURE: function (e) {
        let { query: t, filterGroup: n } = e;
        _.delete(u(n, t));
    },
});
n.d(t, {}, { A: A });
