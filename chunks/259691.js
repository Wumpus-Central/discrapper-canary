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
    h = t(800284),
    p = t(258576),
    v = t(146587),
    g = t(587041);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { attachmentId: l } = e,
                t = a.useContext(c.Fu),
                r = (0, f.Od)(t, l),
                x = r?.name ?? v.intl.string(p.default.ff9Q4C),
                b = (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(m.A, { projectId: t, file: r, className: g.xn }), x],
                });
            return null != t && null != r && o.XB.has(r.content_type)
                ? (0, n.jsx)(s.D, {
                      tag: "span",
                      className: i()(g.Pq, g.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, d.PK)(t, r.id);
                          } catch {
                              return;
                          }
                          (0, u.R)({
                              items: [{ type: "IMAGE", url: e, alt: r.name, onDownload: (0, h.B)(t, r.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": v.intl.formatToPlainString(p.default.GtNukg, { name: r.name }),
                      children: b,
                  })
                : (0, n.jsx)("span", { className: g.Pq, children: b });
        },
    },
);
