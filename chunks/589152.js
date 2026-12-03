i.d(t, { b: () => E });
var n = i(582128),
    c = i(855986),
    I = i(73153);
let f = { fetched: !1, fetching: !1, affinities: [] };
class h extends c.Ay.Store {
    get hasFetched() {
        return f.fetched;
    }
    get isFetching() {
        return f.fetching;
    }
    get affinities() {
        return f.affinities;
    }
}
let s = new h(I.h, {
    BILLING_PREMIUM_AFFINITY_FETCH_START: function (e) {
        let {} = e;
        f.fetching = !0;
    },
    BILLING_PREMIUM_AFFINITY_FETCHED: function (e) {
        let {} = e;
        ((f.fetched = !0), (f.fetching = !1));
    },
    BILLING_PREMIUM_AFFINITY_FETCH_SUCCEEDED: function (e) {
        let { res: t } = e;
        f.affinities = t;
    },
    LOGOUT: function () {
        ((f.fetched = !1), (f.fetching = !1), (f.affinities = []));
    },
});
var a = i(620632),
    F = i(619019),
    _ = i(949192),
    r = i(652215);
function E() {
    let {
        affinities: e,
        hasFetched: t,
        isFetching: i,
    } = (0, c.cf)([s], () => ({ affinities: s.affinities, hasFetched: s.hasFetched, isFetching: s.isFetching }));
    return (
        n.useEffect(() => {
            t ||
                i ||
                (async function () {
                    I.h.dispatch({ type: "BILLING_PREMIUM_AFFINITY_FETCH_START" });
                    try {
                        let e = await a.Bo.get({ url: r.Rsh.BILLING_NITRO_AFFINITY, rejectWithError: !0 });
                        I.h.dispatch({
                            type: "BILLING_PREMIUM_AFFINITY_FETCH_SUCCEEDED",
                            res: e.body.map((e) => new F.A(e)),
                        });
                    } catch (e) {
                        (0, _.gr)(e) || (0, _.pM)(e);
                    } finally {
                        I.h.dispatch({ type: "BILLING_PREMIUM_AFFINITY_FETCHED" });
                    }
                })();
        }, [t, i]),
        e
    );
}
