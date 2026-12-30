n(321073);
var i = n(855986),
    r = n(73153),
    a = n(617617),
    s = n(46653),
    l = n(476169);
let o = [],
    d = o;
function u() {
    let e = (function () {
        let e = s.default.getId();
        if (null == e) return o;
        let t = a.A.settings.conjure?.pinnedProjectIds ?? o,
            n = (0, l.Fb)(e);
        if (0 === n.length) return t;
        let i = [...t];
        for (let e of n) {
            if (i.length >= 50) break;
            (0, l.sk)(e) && !i.includes(e) && i.push(e);
        }
        return i;
    })();
    return (
        !(function (e, t) {
            if (e === t) return !0;
            if (e.length !== t.length) return !1;
            for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
            return !0;
        })(d, e) && ((d = e), !0)
    );
}
class c extends i.Ay.Store {
    static displayName = "ConjurePinnedAppsStore";
    initialize() {
        (this.waitFor(s.default, a.A), u());
    }
    getPinnedProjectIds() {
        return d;
    }
    isPinned(e) {
        return null != e && d.includes(e);
    }
}
let _ = new c(r.h, {
    CACHE_LOADED: u,
    CONJURE_RAIL_LEGACY_PINS_UPDATED: u,
    CONNECTION_OPEN: u,
    LOGOUT: u,
    OVERLAY_INITIALIZE: u,
    USER_SETTINGS_PROTO_ENQUEUE_UPDATE: u,
    USER_SETTINGS_PROTO_UPDATE: u,
});
n.d(t, {}, { A: _ });
