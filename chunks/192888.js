(n(323874), n(14289), n(35956));
var i = n(884868);
let r = 0;
n.d(
    t,
    {},
    {
        W: function (e, t, n, a) {
            let s = e.contentWindow;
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
                    E = s,
                    f = window.setTimeout(() => {
                        (I(), c(new i.fq(t, a.timeoutMs)));
                    }, a.timeoutMs),
                    A = null != a.retryMs ? window.setInterval(p, a.retryMs) : null;
                function h() {
                    null != A && window.clearInterval(A);
                }
                function I() {
                    (window.clearTimeout(f), h(), window.removeEventListener("message", m));
                }
                function p() {
                    for (let i of ((_ += 1) > 1 &&
                        console.debug("[conjure] re-offering call to the preview frame", {
                            call: a.label ?? t,
                            id: u,
                            attempt: _,
                        }),
                    (E = e.contentWindow),
                    o.requests)) {
                        let t = { type: i, id: u, ...n };
                        e.contentWindow?.postMessage(t, l);
                    }
                }
                function m(e) {
                    ("window" === d ? e.source !== E : e.origin !== l) ||
                        ((0, i.YX)(e.data, o.acks, u) ? h() : (0, i.YX)(e.data, o.results, u) && (I(), r(e.data)));
                }
                (window.addEventListener("message", m), p());
            });
        },
    },
);
