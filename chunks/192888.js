(n(323874), n(14289), n(35956));
var i = n(884868);
let r = 0;
n.d(
    t,
    {},
    {
        W: function (e, t, n, a) {
            let s = e.contentWindow;
            if (a.signal?.aborted === !0) return Promise.reject(new i.r5(t));
            if (null == s) return Promise.reject(Error("preview frame not ready"));
            let l = (function (e) {
                try {
                    return new URL(e.src, window.location.href).origin;
                } catch {
                    return null;
                }
            })(e);
            if (null == l) return Promise.reject(Error("preview frame has no resolvable origin"));
            let o = (0, i.UL)(t),
                d = a.sourceMatch ?? "window",
                u = a.id ?? `${t}-${++r}-${Date.now()}`;
            return new Promise((r, c) => {
                let _ = 0,
                    E = !1,
                    f = s,
                    A = window.setTimeout(() => {
                        (p(), c(new i.fq(t, a.timeoutMs)));
                    }, a.timeoutMs),
                    h = null != a.retryMs ? window.setInterval(g, a.retryMs) : null;
                function I() {
                    null != h && window.clearInterval(h);
                }
                function p() {
                    (window.clearTimeout(A),
                        I(),
                        window.removeEventListener("message", T),
                        a.signal?.removeEventListener("abort", m));
                }
                function m() {
                    E || (p(), c(new i.r5(t)));
                }
                function g() {
                    for (let i of ((_ += 1) > 1 &&
                        console.debug("[conjure] re-offering call to the preview frame", {
                            call: a.label ?? t,
                            id: u,
                            attempt: _,
                        }),
                    (f = e.contentWindow),
                    o.requests)) {
                        let t = { type: i, id: u, ...n };
                        e.contentWindow?.postMessage(t, l);
                    }
                }
                function T(e) {
                    if ("window" === d ? e.source === f : e.origin === l) {
                        if ((0, i.YX)(e.data, o.acks, u)) {
                            (E || a.onStage?.("received"), (E = !0), I());
                            return;
                        }
                        (0, i.YX)(e.data, o.results, u) && (p(), r(e.data));
                    }
                }
                (window.addEventListener("message", T),
                    a.signal?.addEventListener("abort", m, { once: !0 }),
                    g(),
                    a.onStage?.("posted"));
            });
        },
    },
);
