var a = n(752517);
class r extends Error {
    cause;
    retryable;
    constructor(e, t = !0) {
        var n;
        (super(
            `Native markdown parser failed to load: ${(n = e) instanceof Error ? `${n.name}: ${n.message}` : String(n)}`,
        ),
            (this.name = "NativeMarkdownLoadError"),
            (this.cause = e),
            (this.retryable = t));
    }
}
n.d(
    t,
    {},
    {
        P: async function () {
            if ("u" < typeof WebAssembly) throw new r(Error("WebAssembly is unavailable"), !1);
            try {
                await (0, a.Ts)();
            } catch (e) {
                throw new r(e);
            }
        },
        X: r,
    },
);
