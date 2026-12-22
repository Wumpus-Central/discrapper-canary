n.d(t, { A: () => A });
var i = n(477900),
    r = n(582128),
    a = n(268218),
    s = n(626584),
    l = n(485389),
    o = n(243586),
    d = n(582242),
    u = n(311620),
    c = n(683071),
    _ = n(834730);
function E() {
    let e = r.useSyncExternalStore(o.oW, o._9),
        [t, n] = r.useState(!1);
    return (r.useEffect(() => {
        let e = setTimeout(() => n(!0), 15e3);
        return () => clearTimeout(e);
    }, []),
    e.length > 0)
        ? (0, i.jsx)(u.A, {})
        : t
          ? (0, i.jsx)(c.w, {
                type: "critical",
                role: "alert",
                message:
                    "Cap is taking longer than expected to load its view. Check your connection, then reload to retry.",
                action: { text: "Reload", onClick: () => window.location.reload() },
            })
          : (0, i.jsx)(_.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                role: "status",
                children: "Loading Cap\u2026",
            });
}
let f = new s.A("CapPrefetch");
function A(e) {
    let t = (0, a.qT)({
        ...e,
        async createPromise() {
            try {
                return await e.createPromise();
            } catch (e) {
                return (
                    (0, o.vt)(
                        "model",
                        `Cap could not load this view: ${e instanceof Error ? e.message : "Feature unavailable"}. Reload to retry.`,
                    ) && f.error("Unable to load a Cap view", e),
                    { default: () => (0, i.jsx)(u.A, {}) }
                );
            }
        },
        renderLoader: e.showLoadingState ? () => (0, i.jsx)(E, {}) : () => null,
    });
    return Object.assign(
        function (n) {
            let a = (0, d.A)();
            return (
                r.useEffect(() => {
                    if (!a || null == e.prefetch || "function" != typeof requestIdleCallback) return;
                    let t = requestIdleCallback(async () => {
                        try {
                            await e.prefetch?.();
                        } catch (e) {
                            f.verbose("Unable to prefetch a feature chunk", e);
                        }
                    });
                    return () => cancelIdleCallback(t);
                }, [a]),
                a ? (0, i.jsx)(t, { ...n }) : null
            );
        },
        {
            preload: () => {
                (0, l.L)() && t.preload();
            },
        },
    );
}
