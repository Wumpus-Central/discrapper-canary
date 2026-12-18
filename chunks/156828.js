var i = n(477900),
    r = n(582128),
    a = n(841117);
function s() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "transparent";
    return () =>
        (0, i.jsx)("div", { style: { position: "absolute", width: "100%", height: "100%", backgroundColor: e } });
}
n.d(
    t,
    { Cu: () => a.Cu, sq: () => a.sq },
    {
        Fe: function (e) {
            let { createPromise: t, webpackId: n, renderLoader: l, name: o, memo: d = !1 } = e,
                u = r.lazy(() => (0, a.sq)({ createPromise: t, webpackId: n, name: o })),
                c = (e) =>
                    (0, i.jsx)(r.Suspense, { fallback: null != l ? l() : s()(), children: (0, i.jsx)(u, { ...e }) });
            return (d && (c = r.memo(c)), (c.displayName = `Suspense(${o || "Unknown"})`), c);
        },
        qT: function (e) {
            let { createPromise: t, webpackId: n, renderLoader: l, name: o, memo: d = !1 } = e,
                u = null,
                c = null;
            function _() {
                return (
                    null == u && (u = (0, a.sq)({ createPromise: t, webpackId: n }).then((e) => ((c = e.default), e))),
                    u
                );
            }
            let E = r.lazy(_),
                f = (e) => {
                    let [t] = r.useState(() => c);
                    return null != t
                        ? (0, i.jsx)(t, { ...e })
                        : (0, i.jsx)(r.Suspense, {
                              fallback: null != l ? l() : s()(),
                              children: (0, i.jsx)(E, { ...e }),
                          });
                };
            (d && (f = r.memo(f)), (f.displayName = `Suspense(${o || "Unknown"})`));
            let A = f;
            return (
                (A.preload = () => {
                    _();
                }),
                A
            );
        },
    },
);
