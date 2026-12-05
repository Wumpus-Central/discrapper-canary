var l = n(477900);
n(582128);
var r = n(503698),
    i = n.n(r),
    a = n(575593),
    s = n(855986),
    u = n(834730),
    c = n(474012),
    o = n(607123),
    d = n(287809),
    p = n(137504);
function h(e) {
    let { title: t, body: n, image: r, badge: a, className: s, textGroupClassName: u } = e;
    return (0, l.jsxs)("div", {
        className: i()(p.kL, s),
        children: [
            null != r && (0, l.jsx)("div", { className: p.Sl, children: r }),
            (0, l.jsxs)("div", {
                className: p.Qs,
                children: [
                    null != a && (0, l.jsx)("div", { className: p.oL, children: a }),
                    (0, l.jsxs)("div", { className: i()(p.Z, u), children: [t, n] }),
                ],
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        W: h,
        v: function (e) {
            let { className: t, product: n, title: r, subtitle: f, badge: m } = e,
                C = (0, s.bG)([d.default], () => d.default.getCurrentUser()),
                y = (0, c.tP)(n);
            return null == y
                ? null
                : (0, l.jsx)(h, {
                      className: t,
                      image: (0, l.jsx)("div", {
                          className: p.yn,
                          children: (0, l.jsx)("div", {
                              className: i()(p.ML, {
                                  [p.M]: n?.type === a.R.AVATAR_DECORATION,
                                  [p.Hm]: n?.type === a.R.PROFILE_EFFECT,
                                  [p.hH]: n?.type === a.R.PROFILE_FRAME,
                                  [p.qF]: n?.type === a.R.NAMEPLATE,
                                  [p.l2]: n?.type === a.R.BUNDLE,
                              }),
                              children: (0, l.jsx)(o.pL, {
                                  collectiblesItem: y,
                                  user: C,
                                  nameplatePreviewStyle: p.M4,
                                  nameplatePreviewRescalerStyle: p.N1,
                              }),
                          }),
                      }),
                      badge: m,
                      title:
                          null != r &&
                          (0, l.jsx)(u.E, { variant: "body-md/medium", color: "text-default", children: r }),
                      body:
                          null != f && (0, l.jsx)(u.E, { variant: "body-sm/medium", color: "text-muted", children: f }),
                  });
        },
    },
);
