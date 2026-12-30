var i = n(855986),
    r = n(73153),
    l = n(91242),
    s = n(165610);
let a = new Map(),
    o = new Set();
class u extends i.Ay.Store {
    initialize() {
        this.waitFor(l.A);
    }
    isUpdateAvailable(e) {
        return null != e && o.has(e);
    }
}
function c(e) {
    let t = l.A.getFrame(e),
        n = null != t && (0, s.x1)(t) && t.data.proxyTicketForRefresh;
    return (a.set(e, n ? Date.now() : Date.now() - 5e3), o.delete(e));
}
let d = new u(r.h, {
    APPLICATION_FRAME_UPDATE: function (e) {
        let { applicationId: t, updatedAt: n } = e,
            i = null != n ? Date.parse(n) : 0 / 0,
            r = !1;
        for (let { id: e, applicationId: n } of l.A.getAllFrames()) {
            if (n !== t || o.has(e)) continue;
            let l = a.get(e);
            (null == l || Number.isNaN(i) || !(l >= i)) && (o.add(e), (r = !0));
        }
        return r;
    },
    FRAME_LAUNCH: function (e) {
        let { frameId: t } = e;
        return c(t);
    },
    FRAME_STOP: function (e) {
        let { frameId: t } = e;
        return (a.delete(t), o.delete(t));
    },
    FRAME_UPDATE_PROXY_TICKET: function (e) {
        let { frameId: t } = e;
        return c(t);
    },
});
n.d(
    t,
    {},
    {
        l: function (e) {
            return (0, i.bG)([d], () => d.isUpdateAvailable(e), [e]);
        },
    },
);
