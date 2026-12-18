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
    f = n(287809),
    A = n(957565),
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
            (0, A.C)(t, () => (0, s.P0)({ text: "Copied experiment link", variant: "success" }));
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
            let { url: t, actions: n, stackedHeader: s = !1 } = e,
                l = (0, h.OL)(t),
                o = (0, h.Kb)(t),
                { experiments: A, overridesInfo: O } = (0, T.hI)(),
                { experiments: R, overridesInfo: y } = (0, m.op)(),
                L = r.useMemo(() => (null == l ? null : null != A[l] ? A[l] : R[l]), [A, R, l]),
                b = r.useMemo(() => {
                    if (null == l);
                    else if (null != O[l]) return O[l];
                    else if (null != y[l]) return y[l];
                }, [O, y, l]),
                D = E.default.getId(),
                v = (0, g.Fm)(L, D),
                P = r.useMemo(() => (0, h.GI)(L, v), [v, L]),
                M = (0, a.bG)([f.default], () => {
                    let e = f.default.getCurrentUser();
                    return e?.isStaff() || e?.isStaffPersonal();
                });
            if (null == l || null == L) return null;
            let U = (0, h.hp)(L).find((e) => e.value === o),
                w = null != U ? S.Ps.EXPERIMENT_TREATMENT : S.Ps.EXPERIMENT,
                G = null != b && null != U && b.variantId === U.value,
                x = (0, i.jsx)(C, { url: t }),
                k = null;
            return (w === S.Ps.EXPERIMENT_TREATMENT && null != U
                ? (k = (0, i.jsx)(d.E, { variant: "body-xs/normal", color: "text-muted", children: U.label }))
                : null != v &&
                  (k = (0, i.jsxs)(d.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      children: ["Server Config: ", P],
                  })),
            M)
                ? (0, i.jsxs)("div", {
                      className: N.zr,
                      children: [
                          (0, i.jsx)("div", {
                              children: (0, i.jsx)("div", {
                                  className: N.wx,
                                  children: (0, i.jsxs)(c.B, {
                                      direction: s ? "vertical" : "horizontal",
                                      justify: "space-between",
                                      align: s ? "stretch" : void 0,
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
                                                              children: L.title,
                                                          }),
                                                          k,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          null != n || s
                                              ? (0, i.jsxs)(c.B, {
                                                    direction: "horizontal",
                                                    gap: 4,
                                                    align: "center",
                                                    justify: "end",
                                                    fullWidth: s,
                                                    children: [n, x],
                                                })
                                              : x,
                                      ],
                                  }),
                              }),
                          }),
                          null != U
                              ? (0, i.jsx)(_.$, {
                                    fullWidth: !0,
                                    variant: G ? "critical-primary" : "primary",
                                    text: G ? `Clear Treatment ${U.value}` : `Apply Treatment ${U.value}`,
                                    onClick: function () {
                                        null == l ||
                                            null == L ||
                                            (null != U &&
                                                (G ? (0, I.t$)(L.system, l, null) : (0, I.t$)(L.system, l, U.value)));
                                    },
                                })
                              : (0, i.jsx)("div", {
                                    className: N.uh,
                                    children: (0, i.jsx)(p.g, { experiment: L, experimentId: l, overrideInfo: b }),
                                }),
                      ],
                  })
                : null;
        },
    },
);
