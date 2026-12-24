var r = n(855986),
    i = n(73153),
    l = n(91242),
    a = n(165610);
let o = new Map(),
    s = new Set();
class u extends r.Ay.Store {
    initialize() {
        this.waitFor(l.A);
    }
    isUpdateAvailable(e) {
        return null != e && s.has(e);
    }
}
function c(e) {
    let t = l.A.getFrame(e),
        n = null != t && (0, a.x1)(t) && t.data.proxyTicketForRefresh;
    return (o.set(e, n ? Date.now() : Date.now() - 5e3), s.delete(e));
}
let d = new u(i.h, {
    APPLICATION_FRAME_UPDATE: function (e) {
        let { applicationId: t, updatedAt: n } = e,
            r = null != n ? Date.parse(n) : 0 / 0,
            i = !1;
        for (let { id: e, applicationId: n } of l.A.getAllFrames()) {
            if (n !== t || s.has(e)) continue;
            let l = o.get(e);
            (null == l || Number.isNaN(r) || !(l >= r)) && (s.add(e), (i = !0));
        }
        return i;
    },
    FRAME_LAUNCH: function (e) {
        let { frameId: t } = e;
        return c(t);
    },
    FRAME_STOP: function (e) {
        let { frameId: t } = e;
        return (o.delete(t), s.delete(t));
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
            return (0, r.bG)([d], () => d.isUpdateAvailable(e), [e]);
        },
    },
);
