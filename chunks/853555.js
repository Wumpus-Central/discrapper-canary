n(321073);
let i = new Map(),
    r = new Map();
function a(e) {
    let t = r.get(e);
    if (null != t) for (let e of t) e();
}
function s(e) {
    let t = i.get(e);
    if (null == t) return null;
    for (let n = t.length - 1; n >= 0; n--)
        try {
            let e = t[n]();
            if (null != e && null != e.contentWindow) return e;
        } catch (t) {
            console.debug("[conjure] preview frame lookup threw", { projectId: e, err: t });
        }
    return null;
}
function l(e) {
    return i.has(e);
}
n.d(
    t,
    {},
    {
        K: function (e, t) {
            let n = r.get(e) ?? new Set();
            return (
                n.add(t),
                r.set(e, n),
                () => {
                    let n = r.get(e);
                    null != n && (n.delete(t), 0 === n.size && r.delete(e));
                }
            );
        },
        Ng: function (e, t) {
            let n = i.get(e) ?? [];
            return (
                n.push(t),
                i.set(e, n),
                a(e),
                () => {
                    let n = i.get(e);
                    if (null == n) return;
                    let r = n.indexOf(t);
                    (-1 !== r && n.splice(r, 1), 0 === n.length && i.delete(e), a(e));
                }
            );
        },
        UJ: s,
        o$: function (e, t, n) {
            let i = s(e);
            return null != i
                ? Promise.resolve(i)
                : l(e) && n?.aborted !== !0
                  ? (console.debug("[conjure] preview frame not ready, waiting", { projectId: e, timeoutMs: t }),
                    new Promise((i) => {
                        let r = Date.now(),
                            a = r + t;
                        function o(t) {
                            (window.clearInterval(c),
                                n?.removeEventListener("abort", d),
                                console.debug("[conjure] preview frame wait finished", {
                                    projectId: e,
                                    found: null != t,
                                    ms: Date.now() - r,
                                }),
                                i(t));
                        }
                        function d() {
                            o(null);
                        }
                        let c = window.setInterval(() => {
                            let t = s(e);
                            (null != t || Date.now() >= a || !l(e)) && o(t);
                        }, 100);
                        n?.addEventListener("abort", d, { once: !0 });
                    }))
                  : Promise.resolve(null);
        },
        rQ: l,
    },
);
