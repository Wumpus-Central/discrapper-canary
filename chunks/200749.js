var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(834730),
    o = n(43990),
    s = n(235986),
    u = n(946167);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                onCTAClick: t,
                callToAction: n,
                header: i,
                description: c,
                errorCodeMessage: d,
                size: h,
                className: m,
                artURL: f,
                noArt: p = !1,
                selected: g = !1,
            } = e;
            return (0, r.jsxs)(s.A, {
                className: m,
                justify: s.A.Justify.CENTER,
                align: s.A.Align.CENTER,
                direction: s.A.Direction.VERTICAL,
                style: { padding: 4 },
                children: [
                    !p &&
                        null != f &&
                        (0, r.jsx)("div", { className: l()(u.art, u[h]), style: { backgroundImage: `url(${f})` } }),
                    null != i
                        ? (0, r.jsx)(a.E, {
                              color: "none",
                              variant: "body-md/semibold",
                              className: u.header,
                              children: i,
                          })
                        : null,
                    null != d
                        ? (0, r.jsx)(a.E, {
                              className: u.errorCodeMessage,
                              variant: "body-sm/semibold",
                              color: "text-muted",
                              selectable: !0,
                              children: d,
                          })
                        : null,
                    null != c && (null == d || "small" !== h)
                        ? (0, r.jsx)(a.E, {
                              color: "none",
                              className: u.description,
                              variant: "body-sm/medium",
                              children: c,
                          })
                        : null,
                    g || null == n
                        ? null
                        : (0, r.jsx)("div", {
                              className: u.outerButton,
                              children: (0, r.jsx)(o.$, {
                                  size: "small" === h ? "sm" : "md",
                                  variant: "secondary",
                                  onClick: (e) => {
                                      (e.stopPropagation(), t?.(e));
                                  },
                                  text: n,
                              }),
                          }),
                ],
            });
        },
        J: function (e) {
            return e < 400 ? "small" : e < 1e3 ? "medium" : "large";
        },
    },
);
