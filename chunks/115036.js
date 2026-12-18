let i, r;
var a = n(115560),
    s = n(855986),
    l = n(506774),
    o = n(451988),
    d = n(73153),
    u = n(6981),
    c = n(353835),
    _ = n(723702),
    E = n(536194);
let f = "BrowserHandoffStore",
    A = !1,
    h = new o.Ep();
function I() {
    null != i && null != r && (window.open(`${i}&key=${r}`), c.A.focus(null, !0));
}
function p() {
    ((r = null), h.stop(), (A = !1), l.w.set(f, A));
}
function m() {
    p();
}
class g extends s.Ay.Store {
    static displayName = "BrowserHandoffStore";
    initialize() {
        !1 !== l.w.get(f) && (A = _.isPlatformEmbedded && "stable" === window.GLOBAL_ENV.RELEASE_CHANNEL);
    }
    isHandoffAvailable() {
        return !E.P.isDisallowPopupsSet() && A;
    }
    get key() {
        return r;
    }
}
let T = new g(d.h, {
    RPC_SERVER_READY: function (e) {
        ((i = `${location.protocol}//${location.host}/handoff?rpc=${e.port}`), I());
    },
    BROWSER_HANDOFF_BEGIN: function (e) {
        if (null != r) return !1;
        ((r = (0, a.A)()), h.start(e.timeout, () => (0, u.mZ)()), I());
    },
    BROWSER_HANDOFF_FROM_APP: function (e) {
        let { handoffKey: t, handoffToken: n, timeout: i } = e;
        if (null == t || null == n) return !1;
        ((A = !0), h.start(i, () => (0, u.mZ)()));
    },
    BROWSER_HANDOFF_UNAVAILABLE: p,
    LOGIN: m,
    LOGIN_SUCCESS: m,
    LOGOUT: m,
    REGISTER: m,
});
n.d(t, {}, { A: T });
