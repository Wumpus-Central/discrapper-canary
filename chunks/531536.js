var r = n(477900);
n(582128);
var l = n(503698),
    i = n.n(l),
    a = n(575593),
    s = n(855986),
    u = n(194261),
    o = n(834730),
    c = n(474012),
    d = n(607123),
    p = n(287809),
    h = n(137504);
function f(e) {
    let { title: t, body: n, image: l, badge: a, className: s, textGroupClassName: u } = e;
    return (0, r.jsxs)("div", {
        className: i()(h.kL, s),
        children: [
            null != l && (0, r.jsx)("div", { className: h.Sl, children: l }),
            (0, r.jsxs)("div", {
                className: h.Qs,
                children: [
                    null != a && (0, r.jsx)("div", { className: h.oL, children: a }),
                    (0, r.jsxs)("div", { className: i()(h.Z, u), children: [t, n] }),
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
            let { className: t, product: n, title: l, subtitle: m, badge: C, isLocked: y = !1, isCompact: E = !1 } = e,
                _ = (0, s.bG)([p.default], () => p.default.getCurrentUser()),
                g = (0, c.tP)(n);
            return null == g
                ? null
                : (0, r.jsx)(f, {
                      className: t,
                      textGroupClassName: E ? h.W5 : void 0,
                      image: (0, r.jsxs)("div", {
                          className: i()(h.yn, { [h.hf]: E }),
                          children: [
                              (0, r.jsx)("div", {
                                  className: i()(h.ML, {
                                      [h.M]: n?.type === a.R.AVATAR_DECORATION,
                                      [h.Hm]: n?.type === a.R.PROFILE_EFFECT,
                                      [h.hH]: n?.type === a.R.PROFILE_FRAME,
                                      [h.qF]: n?.type === a.R.NAMEPLATE,
                                      [h.l2]: n?.type === a.R.BUNDLE,
                                  }),
                                  children: (0, r.jsx)(d.pL, {
                                      collectiblesItem: g,
                                      user: _,
                                      nameplatePreviewStyle: h.M4,
                                      nameplatePreviewRescalerStyle: h.N1,
                                  }),
                              }),
                              y &&
                                  (0, r.jsx)("div", {
                                      className: h.Xt,
                                      children: (0, r.jsx)(u.LockIcon, {
                                          size: "xs",
                                          color: "var(--icon-overlay-light)",
                                      }),
                                  }),
                          ],
                      }),
                      badge: C,
                      title:
                          null != l &&
                          (0, r.jsx)(o.E, {
                              variant: E ? "body-sm/semibold" : "body-md/medium",
                              color: "text-default",
                              children: l,
                          }),
                      body:
                          null != m && (0, r.jsx)(o.E, { variant: "body-sm/medium", color: "text-muted", children: m }),
                  });
        },
    },
);
