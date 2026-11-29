var n = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(939249),
    u = t(256905),
    o = t(666476),
    d = t(989145),
    c = t(932111),
    f = t(161431),
    m = t(407653),
    h = t(258576),
    g = t(792996),
    p = t(587041);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { attachmentId: l } = e,
                t = a.useContext(c.Fu),
                r = (0, f.Od)(t, l),
                v = r?.name ?? g.intl.string(h.default.ff9Q4C),
                x = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(m.A, { projectId: t, file: r, className: p.xn }), v],
                });
            return null != t && null != r && o.XB.has(r.content_type)
                ? (0, n.jsx)(s.D, {
                      tag: "span",
                      className: i()(p.Pq, p.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(t, r.id);
                          } catch {
                              return;
                          }
                          (0, u.R)({
                              items: [{ type: "IMAGE", url: e, alt: r.name }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": g.intl.formatToPlainString(h.default.GtNukg, { name: r.name }),
                      children: x,
                  })
                : (0, n.jsx)("span", { className: p.Pq, children: x });
        },
    },
);
