var i = n(73153),
    l = n(24898),
    r = n(37595),
    s = n(731854);
let a = !1,
    u = 0,
    o = null,
    d = null;
function c(e) {
    return null == e ? void 0 : Math.min(Math.max(Math.floor(e), 0), 7680);
}
function h() {
    let e = (0, r.V)();
    return e?.windowHandle == null
        ? null
        : { id: `window:${e.windowHandle}`, processId: e.pid, useVideoHook: !1, useGraphicsCapture: (0, l.hp)() };
}
function g(e) {
    i.h.dispatch({ type: "CONJURE_SNAPSHOT_CAPTURE_SET", app: e });
}
function f(e, t) {
    i.h.dispatch({ type: "CONJURE_SNAPSHOT_FAILURE_SET", applicationId: e, reason: t });
}
async function A() {
    let e = performance.now(),
        t = await m();
    if (a && e > u && t?.encodeFailed === !0) {
        let e = d;
        (S(), null != e && f(e.appId, "encode_failed"));
    }
}
function I() {
    l.Ay.getMediaEngine().setSnapshotSource(h());
}
function E() {
    return l.Ay.getMediaEngine().supports(s.O5.CONJURE_SNAPSHOT);
}
function m() {
    return l.Ay.getMediaEngine()
        .getSnapshotStats()
        .catch(() => null);
}
function S() {
    if (!a) return;
    for (let e of ((a = !1), null != o && clearInterval(o), (o = null), r.g)) e.removeChangeListener(I);
    let e = l.Ay.getMediaEngine();
    (e.setSnapshotSource(null), e.stopSnapshotCapture(), (d = null), g(null));
}
n.d(
    t,
    {},
    {
        Az: m,
        DD: f,
        aG: function () {
            return null != h();
        },
        ik: S,
        it: function (e, t, n) {
            for (let t of ["appId", "appName"]) {
                let n = e?.[t];
                if ("string" != typeof n || "" === n.trim())
                    throw Error(`startConjureSnapshots: app.${t} must be a non-empty string`);
            }
            if (!E()) return !1;
            if (
                (l.Ay.getMediaEngine().startSnapshotCapture(
                    (function (e) {
                        let { width: t, height: n, intervalMs: i } = e;
                        return { width: c(t), height: c(n), intervalMs: Math.max(Math.floor(i), 250) };
                    })(t),
                    n,
                ),
                !a)
            ) {
                for (let e of ((a = !0), (u = performance.now()), r.g)) e.addChangeListener(I);
                (I(), (o = setInterval(A, 2e3)));
            }
            return ((d = e), g(e), !0);
        },
        y8: E,
    },
);
