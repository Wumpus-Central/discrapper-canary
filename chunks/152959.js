var i = n(582128),
    a = n(273431),
    r = n(856383),
    s = n(571293),
    l = n(602345);
let o = !1,
    u = null,
    c = new Set();
async function d(e) {
    try {
        await e;
    } catch {}
}
function b() {
    let e = (async function () {
        try {
            await (0, l.P)();
        } catch (t) {
            let e = t instanceof l.X ? t : new l.X(t);
            throw (r.A.captureException(e), e);
        }
        ((o = !0), s.A.setFailure(null), c.forEach((e) => e()));
    })();
    return (d(e), (u = e), e);
}
function f() {
    let e;
    return (
        u ??
        (d(
            (async function (e) {
                let t = 0;
                try {
                    await (0, a.A)(() => (1 == ++t ? e : b()), {
                        maxAttempts: 4,
                        isRetryable: (e) => e instanceof l.X && e.retryable,
                        min: 2e3,
                        max: 3e4,
                        onUserChange: "ignore",
                    });
                } catch (t) {
                    let e = !t.retryable || ("u" > typeof WebAssembly && t.cause instanceof WebAssembly.CompileError);
                    s.A.setFailure(e ? "unsupported" : "retries_exhausted");
                }
            })((e = b())),
        ),
        e)
    );
}
function h() {
    return o;
}
function g(e) {
    return (
        c.add(e),
        () => {
            c.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        WS: g,
        YK: h,
        bf: function (e) {
            e && !o && i.use(f());
        },
        initNativeMarkdown: f,
        n9: function (e) {
            let t = i.useCallback(
                (t) => {
                    let n = g(t);
                    return (e && f(), n);
                },
                [e],
            );
            return i.useSyncExternalStore(t, h);
        },
    },
);
