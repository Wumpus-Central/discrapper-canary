(n.d(t, { A: () => K }), n(321073));
var i = n(812729),
    r = n.n(i),
    a = n(435558),
    s = n.n(a),
    l = n(350835),
    o = n(855986),
    d = n(73153),
    c = n(933958),
    u = n(570138),
    _ = n(478437),
    E = n(734057),
    A = n(969151),
    f = n(90644),
    h = n(189117),
    I = n(655116),
    p = n(253932),
    m = n(617617),
    g = n(674378),
    T = n(760751),
    S = n(885576),
    N = n(189081),
    C = n(491009),
    O = n(290863),
    R = n(528767),
    y = n(652215);
let L = !1,
    b = y.clD.ONLINE,
    D = y.clD.UNKNOWN,
    v = 0,
    P = [],
    M = [],
    U = !1,
    w = !0,
    G = Object.freeze([]),
    x = Object.freeze([]),
    k = [],
    F = [];
function B(e) {
    if (0 === e.length) return e;
    let t = [],
        n = [];
    for (let i of e) i.type !== l.$.PLAYING || (0, h.$_)(i) ? t.push(i) : n.push(i);
    if (0 === n.length || 1 === n.length) return e;
    let i = [...n].sort(O.m)[0];
    return [...t, i].sort(O.m);
}
function V(e) {
    return (0, g.kv)(e, N.A);
}
function H(e) {
    if (
        (function (e) {
            if (e.platform !== u.y.EMBEDDED || null == e.application_id) return !1;
            let t = c.Ay.getSelfEmbeddedActivities().get(e.application_id),
                n = (0, A.H)(t?.location);
            return null != n && E.A.getBasicChannel(n)?.type === _.r.GUILD_SPACE;
        })(e)
    )
        return !1;
    switch (e.type) {
        case l.$.LISTENING:
            if ((0, f.A)(e)) return I.A.shouldShowActivity();
            if (null != e.application_id) return V(e.application_id);
            return !1;
        case l.$.PLAYING:
            var t;
            let n;
            return null != e.application_id
                ? V(e.application_id)
                : ((t = e.name), 1 === (n = T.A.searchGamesByName(t)).length ? V(n[0]) : p.tz.getSetting());
        case l.$.STREAMING:
        case l.$.WATCHING:
        default:
            return null == e.application_id || V(e.application_id);
    }
}
function j() {
    if (((v = S.A.getIdleSince() ?? 0), (U = S.A.isAFK()), w)) b = D;
    else if (L) b = y.clD.INVISIBLE;
    else {
        let e = p.jP.getSetting();
        b = e !== y.clD.UNKNOWN ? e : y.clD.ONLINE;
    }
    b === y.clD.ONLINE && v > 0 && (b = y.clD.IDLE);
    let e = !1,
        t = w || b === y.clD.INVISIBLE ? [] : C.A.getActivities().filter(H);
    r()(P, t) || ((P = t), (M = B(t)), (e = !0));
    let n = R.A.getRemoteActivities();
    G !== n && ((G = n), (e = !0));
    let i = R.A.getHiddenActivities();
    (x !== i && (x = i),
        e &&
            (F = B(
                (k = s()([...P, ...G.filter((e) => e.type !== l.$.CUSTOM_STATUS)].sort(O.m))
                    .uniqBy((e) => `${e.type}:${e.application_id}:${e.name}`)
                    .value()),
            )));
}
function W() {
    ((w = !1), (D = y.clD.UNKNOWN), j(), O.A.setCurrentUserOnConnectionOpen(b, k));
}
class Y extends o.Ay.Store {
    static displayName = "SelfPresenceStore";
    initialize() {
        (this.waitFor(E.A, T.A, c.Ay, S.A, N.A, C.A, O.A, R.A, I.A, m.A), this.syncWith([C.A], j));
    }
    getLocalPresence() {
        return { status: b, since: v, activities: M, afk: U };
    }
    getStatus() {
        return b;
    }
    getActivities() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return e ? F : M;
    }
    getUnfilteredActivities() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return e ? k : P;
    }
    getHiddenActivities() {
        return x;
    }
    getPrimaryActivity() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return this.getActivities(e)[0];
    }
    getApplicationActivity(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return this.findActivity((t) => t.application_id === e, t);
    }
    findActivity(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return this.getActivities(t).find(e);
    }
}
let K = new Y(d.h, {
    START_SESSION: j,
    CONNECTION_OPEN: function () {
        W();
    },
    CONNECTION_OPEN_SUPPLEMENTAL: W,
    OVERLAY_INITIALIZE: W,
    CONNECTION_CLOSED: j,
    IDLE: j,
    AFK: j,
    RUNNING_GAMES_CHANGE: j,
    STREAMING_UPDATE: j,
    USER_SETTINGS_PROTO_UPDATE: j,
    LOCAL_ACTIVITY_UPDATE: j,
    SPOTIFY_PLAYER_STATE: j,
    SPOTIFY_PLAYER_PLAY: j,
    USER_CONNECTIONS_UPDATE: j,
    SESSIONS_REPLACE: j,
    RPC_APP_DISCONNECTED: j,
    LIBRARY_FETCH_SUCCESS: j,
    LIBRARY_APPLICATION_FLAGS_UPDATE_SUCCESS: j,
    LOGOUT: function () {
        ((w = !0), (D = b), j());
    },
    FORCE_INVISIBLE: function (e) {
        return ((L = e.invisible), j());
    },
    WINDOW_FOCUS: function () {
        return ((L = !1), j());
    },
    APP_STATE_UPDATE: function (e) {
        if (e.state !== y.g6G.ACTIVE || !L) return !1;
        ((L = !1), j());
    },
});
