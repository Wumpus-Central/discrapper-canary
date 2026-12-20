n.d(t, { PR: () => _ });
var r = n(477900),
    l = n(582128),
    i = n(503698),
    a = n.n(i),
    u = n(156150),
    o = n(855986),
    s = n(876230),
    d = n(403581),
    c = n(834730),
    f = n(866665),
    m = n(939249),
    p = n(287809),
    g = n(927578);
let h = (0, n(945810).mj)({
    name: "2026-11-nitro-upload-badge",
    kind: "user",
    defaultConfig: { showNitroUploadBadge: !1 },
    variations: { 0: { showNitroUploadBadge: !1 }, 1: { showNitroUploadBadge: !0 } },
});
var b = n(925056),
    y = n(192308),
    C = n(526884),
    v = n(146587),
    S = n(600502);
let x = "nitro-upload-badge";
function E(e) {
    let { visible: t, animSpring: l, size: i, requiredPremiumType: h } = e,
        b = (0, o.bG)([p.default], () => {
            let e = p.default.getCurrentUser();
            return (0, g.TW)(e) ? (e?.premiumType ?? null) : null;
        }),
        E = (0, g.CC)(b, h),
        k = v.intl.string(C.default.BokMhV),
        M = v.intl.string(C.default.lCx19K),
        _ = a()(S.qS, { [S.EX]: i === s.oA.SM, [S.bG]: !E }),
        w = (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(d.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                (0, r.jsx)(c.E, {
                    variant: i === s.oA.SM ? "footnote/semibold" : "body-xs/semibold",
                    color: "none",
                    children: k,
                }),
            ],
        });
    return (0, r.jsx)(u.animated.div, {
        style: {
            opacity: (0, u.to)([l.to({ range: [0, 1], output: [0, 1] })], (e) => `${t ? e : Math.pow(e, 8)}`),
            display: "flex",
            pointerEvents: t ? "auto" : "none",
        },
        children: (0, r.jsx)(f.m, {
            text: M,
            shouldShow: t,
            position: "bottom",
            children: E
                ? (0, r.jsx)("div", { className: _, "data-testid": x, children: w })
                : (0, r.jsx)(m.D, {
                      className: _,
                      "aria-label": M,
                      "data-testid": x,
                      onClick: (e) => {
                          (e.stopPropagation(),
                              (function (e) {
                                  let { viewerPremiumType: t } = e;
                                  (0, y.mM)(async () => {
                                      let { default: e } = await n.e(320699).then(n.bind(n, 232118));
                                      return (n) => (0, r.jsx)(e, { ...n, viewerPremiumType: t });
                                  });
                              })({ viewerPremiumType: b }));
                      },
                      children: w,
                  }),
        }),
    });
}
function k(e) {
    let { surface: t, ...n } = e,
        { showNitroUploadBadge: l } = (function (e) {
            let { location: t } = e;
            return h.useConfig({ location: t });
        })({ location: (0, b.b)(t) });
    return l ? (0, r.jsx)(E, { ...n }) : null;
}
function M(e) {
    let [t, n] = l.useState(e.visible);
    return (e.visible && !t && n(!0), t) ? (0, r.jsx)(k, { ...e }) : null;
}
function _(e, t) {
    if (null != e) return (n) => (0, r.jsx)(M, { ...n, surface: t, requiredPremiumType: e });
}
