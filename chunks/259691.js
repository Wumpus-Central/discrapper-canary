var n = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(939249),
    u = l(256905),
    o = l(666476),
    d = l(989145),
    c = l(932111),
    f = l(161431),
    p = l(407653),
    h = l(800284),
    m = l(258576),
    g = l(146587),
    v = l(587041);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { attachmentId: t } = e,
                l = i.useContext(c.Fu),
                r = (0, f.Od)(l, t),
                b = r?.name ?? g.intl.string(m.default.ff9Q4C),
                y = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(p.A, { projectId: l, file: r, className: v.xn }), b],
                });
            return null != l && null != r && o.XB.has(r.content_type)
                ? (0, n.jsx)(s.D, {
                      tag: "span",
                      className: a()(v.Pq, v.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(l, r.id);
                          } catch {
                              return;
                          }
                          (0, u.R)({
                              items: [{ type: "IMAGE", url: e, alt: r.name, onDownload: (0, h.B)(l, r.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": g.intl.formatToPlainString(m.default.GtNukg, { name: r.name }),
                      children: y,
                  })
                : (0, n.jsx)("span", { className: v.Pq, children: y });
        },
    },
);
