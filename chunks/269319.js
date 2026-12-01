n(321073);
var i = n(439372),
    r = n(333807),
    a = n(990588),
    s = n(967657),
    l = n(182025);
let o = new Set(),
    d = new Map();
async function c(e) {
    let { launchId: t, frameId: n, applicationId: i, iframeId: o } = e,
        d = [];
    (0, r.A)(i) && d.push("conjure:");
    let c = await (0, a.r)(o, d),
        u = (0, s.zN)(n);
    null != u && u.launchId === t && u.event({ step: l.aY.FRAME_REPORT, timings: c });
}
async function u(e) {
    o.has(e.iframeId) ? await c(e) : d.set(e.iframeId, e);
}
async function _(e) {
    let { iframeId: t } = e;
    o.add(t);
    let n = (0, s.Ww)(t);
    n?.event({ step: l.aY.SHIM_CONNECTED });
    let i = d.get(t);
    null != i && (d.delete(t), await c(i));
}
function E(e) {
    let { iframeId: t } = e;
    o.delete(t);
}
function A(e) {
    let { record: t } = e;
    for (let e of t.iframeIds) {
        let n = d.get(e);
        null != n && n.launchId === t.launchId && d.delete(e);
    }
}
function f() {
    d.clear();
}
class h extends i.A {
    actions = {
        FRAME_LAUNCH_REPORT_REQUEST: u,
        EMBEDDED_APP_SHIM_CONNECT: _,
        EMBEDDED_APP_SHIM_DISCONNECT: E,
        FRAME_LAUNCH_TIMING_CLOSED: A,
        LOGOUT: f,
    };
}
let I = new h();
n.d(t, {}, { A: I });
