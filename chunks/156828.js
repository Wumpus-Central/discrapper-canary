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
                c = r.lazy(() => (0, a.sq)({ createPromise: t, webpackId: n, name: o })),
                u = (e) =>
                    (0, i.jsx)(r.Suspense, { fallback: null != l ? l() : s()(), children: (0, i.jsx)(c, { ...e }) });
            return (d && (u = r.memo(u)), (u.displayName = `Suspense(${o || "Unknown"})`), u);
        },
        qT: function (e) {
            let { createPromise: t, webpackId: n, renderLoader: l, name: o, memo: d = !1 } = e,
                c = null,
                u = null;
            function _() {
                return (
                    null == c && (c = (0, a.sq)({ createPromise: t, webpackId: n }).then((e) => ((u = e.default), e))),
                    c
                );
            }
            let E = r.lazy(_),
                A = (e) => {
                    let [t] = r.useState(() => u);
                    return null != t
                        ? (0, i.jsx)(t, { ...e })
                        : (0, i.jsx)(r.Suspense, {
                              fallback: null != l ? l() : s()(),
                              children: (0, i.jsx)(E, { ...e }),
                          });
                };
            (d && (A = r.memo(A)), (A.displayName = `Suspense(${o || "Unknown"})`));
            let f = A;
            return (
                (f.preload = () => {
                    _();
                }),
                f
            );
        },
    },
);
