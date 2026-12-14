n(321073);
var i = n(439372),
    r = n(333807),
    a = n(990588),
    s = n(967657),
    l = n(182025),
    o = n(730929);
let d = new Set(),
    c = new Map();
async function u(e) {
    let { launchId: t, frameId: n, applicationId: i, iframeId: d } = e,
        c = ["app:"];
    (0, r.A)(i) && c.push(o.O);
    let u = await (0, a.r)(d, c),
        _ = (0, s.zN)(n);
    null != _ && _.launchId === t && _.event({ step: l.aY.FRAME_REPORT, timings: u });
}
async function _(e) {
    d.has(e.iframeId) ? await u(e) : c.set(e.iframeId, e);
}
async function E(e) {
    let { iframeId: t } = e;
    d.add(t);
    let n = (0, s.Ww)(t);
    n?.event({ step: l.aY.SHIM_CONNECTED });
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
