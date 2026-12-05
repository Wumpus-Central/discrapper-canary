var i = n(350835),
    l = n(855986),
    a = n(73153),
    r = n(189117),
    o = n(294857),
    u = n(812020),
    s = n(290863),
    d = n(287809);
let c = !1,
    A = {},
    f = {};
function _(t) {
    let e = !1;
    return (
        t.forEach((t) => {
            e = !1 !== N(t) || e;
        }),
        e
    );
}
function E(t) {
    let e = f[t];
    if (null == e) return !1;
    let n = e.gameId;
    return (
        null != A[n] && ((A = { ...A }), delete A[n][t], 0 === Object.values(A[n]).length && delete A[n]),
        (f = { ...f }),
        delete f[t],
        !0
    );
}
function N(t) {
    let { user: e, activities: n } = t;
    if (null == e) return !1;
    let l = n.filter((t) => t.type !== i.$.CUSTOM_STATUS && !(0, r.$_)(t));
    if (0 === l.length) return E(e.id);
    let a = !1;
    return (
        l.forEach((t) => {
            (function (t, e) {
                let n = (0, o.A)(t);
                if (null == n) return E(e.id);
                let i = f[e.id];
                null != i && i.gameId !== n && E(e.id);
                let l = t.timestamps?.start ?? Date.now(),
                    a = { userId: e.id, activity: t, startedPlaying: l };
                return (
                    (A = { ...A, [n]: { ...A[n], [a.userId]: a } }),
                    (f = { ...f, [a.userId]: { gameId: n, startedPlaying: a.startedPlaying } }),
                    !0
                );
            })(t, e) && (a = !0);
        }),
        a
    );
}
function T() {
    let t,
        e = !1;
    return (
        u.A.shouldFetch() ||
            c ||
            ((A = {}),
            (f = {}),
            (t = !1),
            s.A.getUserIds().forEach((e) => {
                let n = d.default.getUser(e);
                null != n && (t = N({ user: n, activities: s.A.getActivities(e) }) || t);
            }),
            (e = t)),
        (c = !u.A.shouldFetch()),
        e
    );
}
class I extends l.Ay.Store {
    static displayName = "NowPlayingStore";
    initialize() {
        (this.waitFor(s.A, u.A, d.default), this.syncWith([u.A], T));
    }
    get games() {
        return A;
    }
    get usersPlaying() {
        return f;
    }
    get gameIds() {
        return Object.keys(A);
    }
    getNowPlaying(t) {
        return A[t];
    }
    getUserGame(t) {
        return f[t];
    }
}
let g = new I(a.h, {
    CONNECTION_OPEN: function () {
        ((A = {}), (f = {}));
    },
    CONNECTION_OPEN_SUPPLEMENTAL: function (t) {
        let { guilds: e, presences: n } = t,
            i = !1;
        return (
            e.forEach((t) => {
                _(t.presences) && (i = !0);
            }),
            _(n) && (i = !0),
            i
        );
    },
    LOGOUT: function () {
        ((A = {}), (f = {}));
    },
    PRESENCE_UPDATES: function (t) {
        let { updates: e } = t;
        return e.map((t) => N(t)).some((t) => t);
    },
    PRESENCES_REPLACE: function (t) {
        let { presences: e } = t;
        return _(e);
    },
});
n.d(e, {}, { A: g });
