var i,
    r = n(811315),
    s = n.n(r),
    l = n(158390),
    a = n(855986),
    o = n(73153),
    c = n(287809),
    d = n(344693),
    u =
        (((i = {})[(i.NOT_FETCHED = 0)] = "NOT_FETCHED"),
        (i[(i.FETCHING = 1)] = "FETCHING"),
        (i[(i.FETCHED = 2)] = "FETCHED"),
        (i[(i.ERROR = 3)] = "ERROR"),
        i);
let h = [],
    C = new Set(),
    E = 0,
    A = [],
    _ = 0,
    T = null,
    g = null,
    p = {},
    f = {},
    m = null,
    N = new l.A(5e3, 3e5),
    I = 0;
function S(e) {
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
    let t = Object.keys(f).filter((t) => null == p[t] && e(t));
    return 0 !== t.length && ((f = t.reduce(O, f)), !0);
}
function U() {
    return L((e) => S(e) === f[e]);
}
function x() {
    let e = Object.fromEntries(
            Object.entries(c.default.getCurrentUser()?.labs ?? {}).map((e) => {
                let [t, n] = e;
                return [t, !0 === n.enabled];
            }),
        ),
        t = null == m || !s()(e, m);
    return ((m = e), t);
}
class v extends a.Ay.Store {
    isCurrentLabsRequest(e) {
        return e === T;
    }
    initialize() {
        this.waitFor(c.default);
    }
    getLabIds() {
        return h;
    }
    canEnableLab(e) {
        return !C.has(e);
    }
    getFetchState() {
        return E;
    }
    getAvailableLabIds() {
        return A;
    }
    getAvailableFetchState() {
        return _;
    }
    shouldFetchAvailableLabIds() {
        return 0 === _ || (3 === _ && Date.now() >= I);
    }
    isLabEnabled(e) {
        return f[e] ?? S(e);
    }
    isLabUpdating(e) {
        return null != p[e];
    }
}
let R = new v(o.h, {
    DISCORD_LABS_FETCH_START: function (e) {
        let { requestId: t } = e;
        ((T = t), (E = 1));
    },
    DISCORD_LABS_FETCH_SUCCESS: function (e) {
        let { requestId: t, labIds: n, lockedLabIds: i } = e;
        if (t !== T) return !1;
        ((h = n.filter(d.ZK)), (C = new Set(i.filter(d.ZK))), (E = 2));
    },
    DISCORD_LABS_FETCH_FAILURE: function (e) {
        let { requestId: t } = e;
        if (t !== T) return !1;
        E = 3;
    },
    DISCORD_LABS_AVAILABLE_FETCH_START: function (e) {
        let { requestId: t } = e;
        ((g = t), (_ = 1));
    },
    DISCORD_LABS_AVAILABLE_FETCH_SUCCESS: function (e) {
        let { requestId: t, labIds: n } = e;
        if (t !== g) return !1;
        ((A = n.filter(d.ZK)), (_ = 2), N.succeed());
    },
    DISCORD_LABS_AVAILABLE_FETCH_FAILURE: function (e) {
        let { requestId: t } = e;
        if (t !== g) return !1;
        ((_ = 3), (I = Date.now() + N.fail()));
    },
    DISCORD_LABS_SET_ENABLED_START: function (e) {
        let { requestId: t, labId: n, enabled: i } = e;
        ((f = { ...f, [n]: i }), (p = { ...p, [n]: t }));
    },
    DISCORD_LABS_SET_ENABLED_SUCCESS: function (e) {
        let { requestId: t, labId: n } = e;
        if (p[n] !== t) return !1;
        ((p = O(p, n)), U());
    },
    DISCORD_LABS_SET_ENABLED_FAILURE: function (e) {
        let { requestId: t, labId: n } = e;
        if (p[n] !== t) return !1;
        ((p = O(p, n)), (f = O(f, n)));
    },
    CURRENT_USER_UPDATE: function () {
        let e = x(),
            t = U();
        return e || t;
    },
    CONNECTION_OPEN: function () {
        let e = x(),
            t = L(() => !0);
        return e || t;
    },
    LOGOUT: function () {
        ((h = []),
            (C = new Set()),
            (E = 0),
            (A = []),
            (_ = 0),
            (T = null),
            (g = null),
            (p = {}),
            (f = {}),
            (m = null),
            N.succeed(),
            (I = 0));
    },
});
n.d(t, {}, { A: R, e: u });
