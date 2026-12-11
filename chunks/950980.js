var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(858899),
    l = n(939249),
    o = n(173936),
    d = n(834730),
    c = n(331322),
    u = n(776078),
    _ = n(43990),
    E = n(46653),
    A = n(287809),
    f = n(957565),
    h = n(100392),
    I = n(102609),
    p = n(271478),
    m = n(386976),
    g = n(257433),
    T = n(32523),
    S = n(688151),
    N = n(263748);
function C(e) {
    let { url: t } = e,
        n = r.useCallback(() => {
            (0, f.C)(t, () => (0, s.P0)({ text: "Copied experiment link", variant: "success" }));
        }, [t]);
    return (0, i.jsx)(l.D, {
        className: N.wp,
        onClick: n,
        children: (0, i.jsx)(o.LinkIcon, { size: "sm", color: "currentColor" }),
    });
}
n.d(
    t,
    {},
    {
        ExperimentEmbed: function (e) {
            let { url: t } = e,
                n = (0, h.OL)(t),
                s = (0, h.Kb)(t),
                { experiments: l, overridesInfo: o } = (0, T.hI)(),
                { experiments: f, overridesInfo: O } = (0, m.op)(),
                R = r.useMemo(() => (null == n ? null : null != l[n] ? l[n] : f[n]), [l, f, n]),
                y = r.useMemo(() => {
                    if (null == n);
                    else if (null != o[n]) return o[n];
                    else if (null != O[n]) return O[n];
                }, [o, O, n]),
                L = E.default.getId(),
                b = (0, g.Fm)(R, L),
                D = r.useMemo(() => (0, h.GI)(R, b), [b, R]),
                v = (0, a.bG)([A.default], () => {
                    let e = A.default.getCurrentUser();
                    return e?.isStaff() || e?.isStaffPersonal();
                });
            if (null == n || null == R) return null;
            let P = (0, h.hp)(R).find((e) => e.value === s),
                M = null != P ? S.Ps.EXPERIMENT_TREATMENT : S.Ps.EXPERIMENT,
                U = null != y && null != P && y.variantId === P.value,
                w = (0, i.jsx)(C, { url: t }),
                G = null;
            return (M === S.Ps.EXPERIMENT_TREATMENT && null != P
                ? (G = (0, i.jsx)(d.E, { variant: "body-xs/normal", color: "text-muted", children: P.label }))
                : null != b &&
                  (G = (0, i.jsxs)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ["Server Config: ", D],
                  })),
            v)
                ? (0, i.jsxs)("div", {
                      className: N.zr,
                      children: [
                          (0, i.jsx)("div", {
                              children: (0, i.jsx)("div", {
                                  className: N.wx,
                                  children: (0, i.jsxs)(c.B, {
                                      direction: "horizontal",
                                      justify: "space-between",
                                      children: [
                                          (0, i.jsxs)(c.B, {
                                              direction: "horizontal",
                                              gap: 8,
                                              children: [
                                                  (0, i.jsx)(u.ScienceIcon, { size: "lg" }),
                                                  (0, i.jsxs)(c.B, {
                                                      direction: "vertical",
                                                      gap: 0,
                                                      children: [
                                                          (0, i.jsx)(d.E, {
                                                              variant: "body-md/semibold",
                                                              children: R.title,
                                                          }),
                                                          G,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          w,
                                      ],
                                  }),
                              }),
                          }),
                          null != P
                              ? (0, i.jsx)(_.$, {
                                    fullWidth: !0,
                                    variant: U ? "critical-primary" : "primary",
                                    text: U ? `Clear Treatment ${P.value}` : `Apply Treatment ${P.value}`,
                                    onClick: function () {
                                        null == n ||
                                            null == R ||
                                            (null != P &&
                                                (U ? (0, I.t$)(R.system, n, null) : (0, I.t$)(R.system, n, P.value)));
                                    },
                                })
                              : (0, i.jsx)("div", {
                                    className: N.uh,
                                    children: (0, i.jsx)(p.g, { experiment: R, experimentId: n, overrideInfo: y }),
                                }),
                      ],
                  })
                : null;
        },
    },
);
