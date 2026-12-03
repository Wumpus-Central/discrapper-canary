var a = n(582128),
    r = n(158390),
    i = n(856383),
    l = n(602345);
let s = !1,
    o = 0,
    u = null,
    d = new Set(),
    c = new r.A(2e3, 3e4);
function f() {
    return (
        u ??
        (function e() {
            let t = (async function (t) {
                try {
                    await (0, l.P)();
                } catch (a) {
                    let n = a instanceof l.X ? a : new l.X(a);
                    throw (i.A.captureException(n), n.retryable && t <= 3 && c.fail(e), n);
                }
                (c.succeed(), (s = !0), d.forEach((e) => e()));
            })((o += 1));
            return (
                !(async function (e) {
                    try {
                        await e;
                    } catch {}
                })(t),
                (u = t),
                t
            );
        })()
    );
}
function b() {
    return s;
}
function g(e) {
    return (
        d.add(e),
        () => {
            d.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        WS: g,
        YK: b,
        bf: function (e) {
            e && !s && a.use(f());
        },
        initNativeMarkdown: f,
        n9: function (e) {
            let t = a.useCallback(
                (t) => {
                    let n = g(t);
                    return (e && f(), n);
                },
                [e],
            );
            return a.useSyncExternalStore(t, b);
        },
    },
);
