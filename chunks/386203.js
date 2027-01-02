var i,
    r = n(151754),
    l = n.n(r),
    s = n(158390),
    a = n(855986),
    o = n(73153),
    c = n(287809),
    u = n(344693),
    d =
        (((i = {})[(i.NOT_FETCHED = 0)] = "NOT_FETCHED"),
        (i[(i.FETCHING = 1)] = "FETCHING"),
        (i[(i.FETCHED = 2)] = "FETCHED"),
        (i[(i.ERROR = 3)] = "ERROR"),
        i);
let h = [],
    _ = new Set(),
    A = 0,
    C = [],
    E = 0,
    f = null,
    g = null,
    p = {},
    m = {},
    T = null,
    N = new s.A(5e3, 3e5),
    S = 0;
function I(e) {
    return c.default.getCurrentUser()?.labs?.[e]?.enabled === !0;
}
function O(e, t) {
    return Object.fromEntries(
        Object.entries(e).filter((e) => {
            let [n] = e;
            return n !== t;
        }),
    );
}
function L(e) {
    let t = Object.keys(m).filter((t) => null == p[t] && e(t));
    return 0 !== t.length && ((m = t.reduce(O, m)), !0);
}
function b() {
    return L((e) => I(e) === m[e]);
}
function U() {
    let e = Object.fromEntries(
            Object.entries(c.default.getCurrentUser()?.labs ?? {}).map((e) => {
                let [t, n] = e;
                return [t, !0 === n.enabled];
            }),
        ),
        t = null == T || !l()(e, T);
    return ((T = e), t);
}
class v extends a.Ay.Store {
    isCurrentLabsRequest(e) {
        return e === f;
    }
    initialize() {
        this.waitFor(c.default);
    }
    getLabIds() {
        return h;
    }
    canEnableLab(e) {
        return !_.has(e);
    }
    getFetchState() {
        return A;
    }
    getAvailableLabIds() {
        return C;
    }
    getAvailableFetchState() {
        return E;
    }
    shouldFetchAvailableLabIds() {
        return 0 === E || (3 === E && Date.now() >= S);
    }
    isLabEnabled(e) {
        return m[e] ?? I(e);
    }
    isLabUpdating(e) {
        return null != p[e];
    }
}
let x = new v(o.h, {
    DISCORD_LABS_FETCH_START: function (e) {
        let { requestId: t } = e;
        ((f = t), (A = 1));
    },
    DISCORD_LABS_FETCH_SUCCESS: function (e) {
        let { requestId: t, labIds: n, lockedLabIds: i } = e;
        if (t !== f) return !1;
        ((h = n.filter(u.ZK)), (_ = new Set(i.filter(u.ZK))), (A = 2));
    },
    DISCORD_LABS_FETCH_FAILURE: function (e) {
        let { requestId: t } = e;
        if (t !== f) return !1;
        A = 3;
    },
    DISCORD_LABS_AVAILABLE_FETCH_START: function (e) {
        let { requestId: t } = e;
        ((g = t), (E = 1));
    },
    DISCORD_LABS_AVAILABLE_FETCH_SUCCESS: function (e) {
        let { requestId: t, labIds: n } = e;
        if (t !== g) return !1;
        ((C = n.filter(u.ZK)), (E = 2), N.succeed());
    },
    DISCORD_LABS_AVAILABLE_FETCH_FAILURE: function (e) {
        let { requestId: t } = e;
        if (t !== g) return !1;
        ((E = 3), (S = Date.now() + N.fail()));
    },
    DISCORD_LABS_SET_ENABLED_START: function (e) {
        let { requestId: t, labId: n, enabled: i } = e;
        ((m = { ...m, [n]: i }), (p = { ...p, [n]: t }));
    },
    DISCORD_LABS_SET_ENABLED_SUCCESS: function (e) {
        let { requestId: t, labId: n } = e;
        if (p[n] !== t) return !1;
        ((p = O(p, n)), b());
    },
    DISCORD_LABS_SET_ENABLED_FAILURE: function (e) {
        let { requestId: t, labId: n } = e;
        if (p[n] !== t) return !1;
        ((p = O(p, n)), (m = O(m, n)));
    },
    CURRENT_USER_UPDATE: function () {
        let e = U(),
            t = b();
        return e || t;
    },
    CONNECTION_OPEN: function () {
        let e = U(),
            t = L(() => !0);
        return e || t;
    },
    LOGOUT: function () {
        ((h = []),
            (_ = new Set()),
            (A = 0),
            (C = []),
            (E = 0),
            (f = null),
            (g = null),
            (p = {}),
            (m = {}),
            (T = null),
            N.succeed(),
            (S = 0));
    },
});
n.d(t, {}, { A: x, e: d });
