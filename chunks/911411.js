n(321073);
var i = n(855986),
    r = n(451988),
    l = n(73153),
    s = n(308368),
    a = n(290863),
    o = n(487887);
let u = {},
    c = {},
    d = new r.J_(3e3, function () {
        let e = [];
        for (let [t, n] of Object.entries(c)) (e.push(n), (u[t] = n), delete c[t]);
        0 !== e.length && s.A.subscribeActivities(e);
    });
function h(e) {
    var t, n;
    let i = ((t = e.applicationId), (n = e.partyId), `${t}:${n}`);
    return i in u || i in c;
}
function f() {
    ((u = {}), (c = {}));
}
class g extends i.Ay.Store {
    static displayName = "PresenceSubscriptionsStore";
    initialize() {
        this.waitFor(a.A);
    }
    isSubscribed(e) {
        return h(e);
    }
}
let p = new g(l.h, {
    PRESENCE_SUBSCRIPTIONS_ADD: function (e) {
        let { subscription: t } = e,
            n = (function () {
                let e = !1,
                    t = Date.now();
                for (let [n, i] of Object.entries(u)) i.expiresAt < t && (delete u[n], (e = !0));
                for (let [n, i] of Object.entries(c)) i.expiresAt < t && (delete c[n], (e = !0));
                return e;
            })(),
            { userId: i, applicationId: r, partyId: l, messageId: s, channelId: a, inviteTime: f } = t;
        if (h(t) || f + o.dm < Date.now()) return n;
        let g = `${r}:${l}`,
            p = o.dm + Date.now();
        return (
            (c[g] = { userId: i, applicationId: r, partyId: l, messageId: s, channelId: a, expiresAt: p }),
            d.delay(),
            !0
        );
    },
    CONNECTION_OPEN: f,
    CONNECTION_RESUMED: f,
    LOGOUT: function () {
        ((u = {}), (c = {}));
    },
});
n.d(t, {}, { A: p });
