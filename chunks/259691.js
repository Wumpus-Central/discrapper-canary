var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    u = n(939249),
    s = n(256905),
    o = n(666476),
    c = n(989145),
    d = n(932111),
    f = n(161431),
    h = n(407653),
    p = n(800284),
    g = n(215380),
    m = n(146587),
    b = n(587041);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { attachmentId: t } = e,
                n = r.useContext(d.Fu),
                i = (0, f.Od)(n, t),
                v = i?.name ?? m.intl.string(g.default.ff9Q4C),
                A = (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(h.A, { projectId: n, file: i, className: b.xn }), v],
                });
            return null != n && null != i && o.XB.has(i.content_type)
                ? (0, l.jsx)(u.D, {
                      tag: "span",
                      className: a()(b.Pq, b.Td),
                      onClick: async () => {
                          let e;
                          try {
                              e = await (0, c.PK)(n, i.id);
                          } catch {
                              return;
                          }
                          (0, s.R)({
                              items: [{ type: "IMAGE", url: e, alt: i.name, onDownload: (0, p.B0)(n, i.id) }],
                              startingIndex: 0,
                              shouldHideMediaOptions: !0,
                              location: "ConjureChat",
                          });
                      },
                      "aria-label": m.intl.formatToPlainString(g.default.GtNukg, { name: i.name }),
                      children: A,
                  })
                : (0, l.jsx)("span", { className: b.Pq, children: A });
        },
    },
);
