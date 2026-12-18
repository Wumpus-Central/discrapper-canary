var n = l(477900),
    r = l(582128),
    i = l(503698),
    a = l.n(i),
    s = l(939249),
    u = l(256905),
    o = l(666476),
    d = l(989145),
    c = l(932111),
    f = l(161431),
    h = l(407653),
    g = l(800284),
    m = l(258576),
    p = l(146587),
    v = l(587041);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { attachmentId: t } = e,
                l = r.useContext(c.Fu),
                i = (0, f.Od)(l, t),
                b = i?.name ?? p.intl.string(m.default.ff9Q4C),
                x = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(h.A, { projectId: l, file: i, className: v.xn }), b],
                });
            return null != l && null != i && o.XB.has(i.content_type)
                ? (0, n.jsx)(s.D, {
                      tag: "span",
                      className: a()(v.Pq, v.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(l, i.id);
                          } catch {
                              return;
                          }
                          (0, u.R)({
                              items: [{ type: "IMAGE", url: e, alt: i.name, onDownload: (0, g.B)(l, i.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": p.intl.formatToPlainString(m.default.GtNukg, { name: i.name }),
                      children: x,
                  })
                : (0, n.jsx)("span", { className: v.Pq, children: x });
        },
    },
);
