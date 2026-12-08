var a = n(582128),
    r = n(273431),
    i = n(856383),
    l = n(602345);
let s = !1,
    o = null,
    u = new Set();
async function d(e) {
    try {
        await e;
    } catch {}
}
function c() {
    let e = (async function () {
        try {
            await (0, l.P)();
        } catch (t) {
            let e = t instanceof l.X ? t : new l.X(t);
            throw (i.A.captureException(e), e);
        }
        ((s = !0), u.forEach((e) => e()));
    })();
    return (d(e), (o = e), e);
}
function f() {
    let e, t;
    return (
        o ??
        ((e = c()),
        (t = 0),
        d(
            (0, r.A)(() => (1 == ++t ? e : c()), {
                maxAttempts: 4,
                isRetryable: (e) => e instanceof l.X && e.retryable,
                min: 2e3,
                max: 3e4,
                onUserChange: "ignore",
            }),
        ),
        e)
    );
}
function b() {
    return s;
}
function g(e) {
    return (
        u.add(e),
        () => {
            u.delete(e);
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
