var a = i(477900),
    l = i(582128),
    n = i(857707),
    r = i(268593);
i.d(
    e,
    {},
    {
        A: function (s) {
            let { prefix: e, advertiserDetails: i, secondaryAction: t, primaryAction: d } = s,
                { isPortrait: c, portraitFooterRef: o } = l.useContext(n.D);
            return c && null != t
                ? (0, a.jsxs)("div", {
                      ref: o,
                      className: r.bx,
                      children: [
                          (0, a.jsxs)("div", { className: r.O_, children: [e, i] }),
                          (0, a.jsxs)("div", {
                              className: r.pq,
                              children: [
                                  (0, a.jsx)("div", {
                                      className: r.ad,
                                      children: (0, a.jsx)("div", { className: r.Ik, children: t }),
                                  }),
                                  d,
                              ],
                          }),
                      ],
                  })
                : (0, a.jsxs)("div", {
                      ref: c ? o : void 0,
                      className: r.qr,
                      children: [
                          (0, a.jsxs)("div", { className: r.zH, children: [e, i] }),
                          (0, a.jsxs)("div", { className: r.o1, children: [t, d] }),
                      ],
                  });
        },
    },
);
