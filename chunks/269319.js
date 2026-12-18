n(321073);
var i = n(439372),
    r = n(333807),
    a = n(990588),
    s = n(731640),
    l = n(182025),
    o = n(730929);
let d = new Set(),
    u = new Map();
async function c(e) {
    let { launchId: t, frameId: n, applicationId: i, iframeId: d, requestNumber: u } = e,
        c = ["app:"];
    (0, r.A)(i) && c.push(o.O);
    let _ = await (0, a.r)(d, c),
        E = (0, s.zN)(n);
    null != E && E.launchId === t && E.event({ step: l.aY.FRAME_REPORT, request: u, timings: _ });
}
async function _(e) {
    d.has(e.iframeId) ? await c(e) : u.set(e.iframeId, e);
}
async function E(e) {
    let { iframeId: t } = e;
    d.add(t);
    let n = (0, s.Ww)(t);
    n?.event({ step: l.aY.SHIM_CONNECTED, iframeId: t });
    let i = u.get(t);
    null != i && (u.delete(t), await c(i));
}
function f(e) {
    let { iframeId: t } = e;
    d.delete(t);
}
function A(e) {
    let { record: t } = e;
    for (let e of t.iframeIds) {
        let n = u.get(e);
        null != n && n.launchId === t.launchId && u.delete(e);
    }
}
function h() {
    u.clear();
}
class I extends i.A {
    actions = {
        FRAME_LAUNCH_REPORT_REQUEST: _,
        EMBEDDED_APP_SHIM_CONNECT: E,
        EMBEDDED_APP_SHIM_DISCONNECT: f,
        FRAME_LAUNCH_TIMING_CLOSED: A,
        LOGOUT: h,
    };
}
let p = new I();
n.d(t, {}, { A: p });
