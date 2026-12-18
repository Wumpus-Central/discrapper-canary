var i = n(855986),
    r = n(73153),
    a = n(734057),
    s = n(650048),
    l = n(71393),
    o = n(309010),
    d = n(645959),
    u = n(652215);
let c = (window?.location?.pathname ?? "").startsWith(u.BVt.ACTIVITIES) ? u.BVt.ACTIVITIES : null;
function _(e) {
    let { link: t } = e;
    if (c === t) return !1;
    c = t;
}
class E extends i.Ay.Store {
    static displayName = "AppViewStore";
    initialize() {
        this.waitFor(s.A, d.A, o.Ay, l.A, a.A);
    }
    getHomeLink() {
        return c ?? s.A.fallbackRoute;
    }
}
let f = new E(r.h, {
    OVERLAY_INITIALIZE: function () {
        let e = d.A.getPrivateChannelIds(),
            t = o.Ay.getChannelId(u.ME);
        (null != t || null != e[0]) && (c = u.BVt.CHANNEL(u.ME, t ?? e[0]));
    },
    APP_VIEW_SET_HOME_LINK: _,
    APPLICATION_STORE_LOCATION_CHANGE: function (e) {
        let { location: t } = e;
        _({ link: t.pathname, type: "APP_VIEW_SET_HOME_LINK" });
    },
    APPLICATION_STORE_RESET_NAVIGATION: function () {
        if (null == c || !c.startsWith(u.BVt.APPLICATION_STORE)) return !1;
        c = u.BVt.APPLICATION_STORE;
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n } = e;
        if (null == t && null != n) {
            let e = u.BVt.CHANNEL(u.ME, n);
            if (e !== c) return ((c = e), !0);
        }
        return !1;
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        null == t.guild_id && null != t.id && null != c && c === u.BVt.CHANNEL(u.ME, t.id) && (c = null);
    },
});
n.d(t, {}, { A: f });
