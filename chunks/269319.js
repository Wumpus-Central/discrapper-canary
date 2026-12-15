n(321073);
var i = n(439372),
    r = n(333807),
    a = n(990588),
    s = n(731640),
    l = n(182025),
    o = n(730929);
let d = new Set(),
    c = new Map();
async function u(e) {
    let { launchId: t, frameId: n, applicationId: i, iframeId: d, requestNumber: c } = e,
        u = ["app:"];
    (0, r.A)(i) && u.push(o.O);
    let _ = await (0, a.r)(d, u),
        E = (0, s.zN)(n);
    null != E && E.launchId === t && E.event({ step: l.aY.FRAME_REPORT, request: c, timings: _ });
}
async function _(e) {
    d.has(e.iframeId) ? await u(e) : c.set(e.iframeId, e);
}
async function E(e) {
    let { iframeId: t } = e;
    d.add(t);
    let n = (0, s.Ww)(t);
    n?.event({ step: l.aY.SHIM_CONNECTED, iframeId: t });
    let i = c.get(t);
    null != i && (c.delete(t), await u(i));
}
function A(e) {
    let { iframeId: t } = e;
    d.delete(t);
}
function f(e) {
    let { record: t } = e;
    for (let e of t.iframeIds) {
        let n = c.get(e);
        null != n && n.launchId === t.launchId && c.delete(e);
    }
}
function h() {
    c.clear();
}
class I extends i.A {
    actions = {
        FRAME_LAUNCH_REPORT_REQUEST: _,
        EMBEDDED_APP_SHIM_CONNECT: E,
        EMBEDDED_APP_SHIM_DISCONNECT: A,
        FRAME_LAUNCH_TIMING_CLOSED: f,
        LOGOUT: h,
    };
}
let p = new I();
n.d(t, {}, { A: p });
