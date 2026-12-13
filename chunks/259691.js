var n = t(477900),
    a = t(582128),
    i = t(503698),
    r = t.n(i),
    s = t(939249),
    u = t(256905),
    o = t(666476),
    d = t(989145),
    c = t(932111),
    f = t(161431),
    p = t(407653),
    m = t(800284),
    v = t(258576),
    h = t(146587),
    g = t(587041);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { attachmentId: l } = e,
                t = a.useContext(c.Fu),
                i = (0, f.Od)(t, l),
                b = i?.name ?? h.intl.string(v.default.ff9Q4C),
                x = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(p.A, { projectId: t, file: i, className: g.xn }), b],
                });
            return null != t && null != i && o.XB.has(i.content_type)
                ? (0, n.jsx)(s.D, {
                      tag: "span",
                      className: r()(g.Pq, g.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(t, i.id);
                          } catch {
                              return;
                          }
                          (0, u.R)({
                              items: [{ type: "IMAGE", url: e, alt: i.name, onDownload: (0, m.B)(t, i.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": h.intl.formatToPlainString(v.default.GtNukg, { name: i.name }),
                      children: x,
                  })
                : (0, n.jsx)("span", { className: g.Pq, children: x });
        },
    },
);
