n.d(t, { A: () => E });
var i = n(620632),
    r = n(73153),
    a = n(439372);
let s = (0, n(945810).mj)({
    name: "2026-11-embedded-app-platform-trace-detail",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var l = n(430593),
    o = n(652215);
let d = null,
    c = 0;
function u() {
    (null != d && clearTimeout(d), (d = null));
}
class _ extends a.A {
    actions = { POST_CONNECTION_OPEN: () => this.handleConnectionOpen(), LOGOUT: () => this.handleLogout() };
    handleConnectionOpen() {
        let e = l.A.getExpiresAt();
        (null == e || e - 6e5 <= Date.now()) &&
            (async function e() {
                if (!s.getConfig({ location: "FrameTraceGrantManager" }).enabled) return;
                let t = c;
                try {
                    let { grant: n, expires_at: a } = (
                            await i.Bo.post({ url: o.Rsh.ACTIVITY_TRACE_GRANT, rejectWithError: !0 })
                        ).body,
                        s = 1e3 * a;
                    if (c !== t) return;
                    (r.h.dispatch({ type: "FRAME_TRACE_GRANT_FETCH_SUCCESS", grant: n, expiresAt: s }), u());
                    let l = s - 6e5 - Date.now(),
                        _ = Math.max(l, 6e4);
                    d = setTimeout(() => {
                        e();
                    }, _);
                } catch {}
            })();
    }
    handleLogout() {
        (c++, u());
    }
}
let E = new _();
