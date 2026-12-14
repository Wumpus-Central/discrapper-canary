var n = l(477900),
    i = l(582128),
    a = l(503698),
    r = l.n(a),
    u = l(939249),
    s = l(256905),
    o = l(666476),
    d = l(989145),
    c = l(932111),
    f = l(161431),
    m = l(407653),
    p = l(800284),
    h = l(258576),
    g = l(146587),
    v = l(587041);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { attachmentId: t } = e,
                l = i.useContext(c.Fu),
                a = (0, f.Od)(l, t),
                b = a?.name ?? g.intl.string(h.default.ff9Q4C),
                y = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(m.A, { projectId: l, file: a, className: v.xn }), b],
                });
            return null != l && null != a && o.XB.has(a.content_type)
                ? (0, n.jsx)(u.D, {
                      tag: "span",
                      className: r()(v.Pq, v.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(l, a.id);
                          } catch {
                              return;
                          }
                          (0, s.R)({
                              items: [{ type: "IMAGE", url: e, alt: a.name, onDownload: (0, p.B)(l, a.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": g.intl.formatToPlainString(h.default.GtNukg, { name: a.name }),
                      children: y,
                  })
                : (0, n.jsx)("span", { className: v.Pq, children: y });
        },
    },
);
