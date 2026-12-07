var l = n(477900);
n(582128);
var r = n(503698),
    i = n.n(r),
    a = n(575593),
    s = n(855986),
    u = n(194261),
    c = n(834730),
    o = n(474012),
    d = n(607123),
    p = n(287809),
    h = n(137504);
function f(e) {
    let { title: t, body: n, image: r, badge: a, className: s, textGroupClassName: u } = e;
    return (0, l.jsxs)("div", {
        className: i()(h.kL, s),
        children: [
            null != r && (0, l.jsx)("div", { className: h.Sl, children: r }),
            (0, l.jsxs)("div", {
                className: h.Qs,
                children: [
                    null != a && (0, l.jsx)("div", { className: h.oL, children: a }),
                    (0, l.jsxs)("div", { className: i()(h.Z, u), children: [t, n] }),
                ],
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        W: f,
        v: function (e) {
            let { className: t, product: n, title: r, subtitle: m, badge: C, isLocked: y = !1, isCompact: _ = !1 } = e,
                E = (0, s.bG)([p.default], () => p.default.getCurrentUser()),
                g = (0, o.tP)(n);
            return null == g
                ? null
                : (0, l.jsx)(f, {
                      className: t,
                      textGroupClassName: _ ? h.W5 : void 0,
                      image: (0, l.jsxs)("div", {
                          className: i()(h.yn, { [h.hf]: _ }),
                          children: [
                              (0, l.jsx)("div", {
                                  className: i()(h.ML, {
                                      [h.M]: n?.type === a.R.AVATAR_DECORATION,
                                      [h.Hm]: n?.type === a.R.PROFILE_EFFECT,
                                      [h.hH]: n?.type === a.R.PROFILE_FRAME,
                                      [h.qF]: n?.type === a.R.NAMEPLATE,
                                      [h.l2]: n?.type === a.R.BUNDLE,
                                  }),
                                  children: (0, l.jsx)(d.pL, {
                                      collectiblesItem: g,
                                      user: E,
                                      nameplatePreviewStyle: h.M4,
                                      nameplatePreviewRescalerStyle: h.N1,
                                  }),
                              }),
                              y &&
                                  (0, l.jsx)("div", {
                                      className: h.Xt,
                                      children: (0, l.jsx)(u.LockIcon, {
                                          size: "xs",
                                          color: "var(--icon-overlay-light)",
                                      }),
                                  }),
                          ],
                      }),
                      badge: C,
                      title:
                          null != r &&
                          (0, l.jsx)(c.E, {
                              variant: _ ? "body-sm/semibold" : "body-md/medium",
                              color: "text-default",
                              children: r,
                          }),
                      body:
                          null != m && (0, l.jsx)(c.E, { variant: "body-sm/medium", color: "text-muted", children: m }),
                  });
        },
    },
);
