l.d(n, { A: () => h });
var t = l(477900);
l(582128);
var i = l(825484),
    a = l(821609),
    r = l(624479),
    s = l(152367),
    d = l(11444),
    c = l(32639),
    o = l(533835),
    u = l(95264),
    x = l(192308),
    m = l(258576),
    p = l(792996);
function h(e) {
    let {
            applicationId: n,
            remixProject: h,
            editProject: v,
            guildId: j,
            linkRemix: f,
            isLoading: g = !1,
            onClose: k,
        } = e,
        A = (0, o.A)(h),
        C = null != f ? f.project : A ? h : null;
    return g || null == v || null != f
        ? (0, t.jsxs)(i.e, {
              size: "sm",
              fullWidth: !0,
              children: [
                  g || null != C
                      ? (0, t.jsx)(a.$, {
                            variant: "primary",
                            icon: r.CopyIcon,
                            text: p.intl.string(m.default.XWgAfc),
                            disabled: g,
                            onClick: () => {
                                null != C && (k(), (0, u.A)(C, j, f?.ticket ?? void 0));
                            },
                        })
                      : null,
                  (0, t.jsx)(a.$, {
                      variant: "secondary",
                      icon: s.MagicWandIcon,
                      text: p.intl.string(m.default.ORN9V2),
                      disabled: g,
                      onClick: () => {
                          (k(), (0, d.A)(j));
                      },
                  }),
              ],
          })
        : (0, t.jsxs)(i.e, {
              size: "sm",
              fullWidth: !0,
              children: [
                  (0, t.jsx)(a.$, {
                      variant: "primary",
                      text: p.intl.string(p.t.bt75uw),
                      onClick: () => {
                          (k(), (0, c.A)(v, n));
                      },
                  }),
                  (0, t.jsx)(a.$, {
                      variant: "secondary",
                      text: p.intl.string(p.t.RDE0Sc),
                      onClick: () => {
                          var e;
                          (k(),
                              (e = v.id),
                              (0, x.mM)(async () => {
                                  let { default: n } = await Promise.all([
                                      l.e(398384),
                                      l.e(730931),
                                      l.e(545666),
                                      l.e(476662),
                                      l.e(447505),
                                      l.e(188259),
                                      l.e(253044),
                                      l.e(311913),
                                      l.e(799075),
                                      l.e(369167),
                                      l.e(474172),
                                      l.e(363269),
                                      l.e(508702),
                                      l.e(990189),
                                      l.e(44561),
                                      l.e(490028),
                                      l.e(314243),
                                      l.e(463095),
                                      l.e(55348),
                                      l.e(489218),
                                      l.e(967288),
                                      l.e(912875),
                                      l.e(837687),
                                      l.e(159957),
                                      l.e(155326),
                                      l.e(876773),
                                      l.e(594617),
                                  ]).then(l.bind(l, 351392));
                                  return (l) => (0, t.jsx)(n, { ...l, projectId: e });
                              }));
                      },
                  }),
              ],
          });
}
