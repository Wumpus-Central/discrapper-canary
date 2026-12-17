var t = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    i = n(863610),
    r = n(654006),
    c = n(810181),
    d = n(76959),
    o = n(475290);
n.d(
    s,
    {},
    {
        Z: function (e) {
            let { channel: s, facepileRef: n, firstMessage: l, leftAccessory: u, sizeToContent: m = !1 } = e,
                h = (0, c.m)(s.id),
                x = l?.reactions != null && l.reactions.length > 0;
            return (0, t.jsxs)("div", {
                className: a()(o.GD, { [o.u7]: m }),
                children: [
                    (0, t.jsxs)("div", {
                        className: o.QW,
                        children: [
                            (0, t.jsx)("div", {
                                className: o.mz,
                                children: (0, t.jsx)(d.$k, { channel: s, iconSize: 16, showReadState: !0 }),
                            }),
                            u,
                            h.length > 0
                                ? (0, t.jsxs)(t.Fragment, {
                                      children: [
                                          (0, t.jsx)("span", { className: o.xE, children: "\u2022" }),
                                          (0, t.jsxs)("div", {
                                              className: o.IW,
                                              children: [
                                                  (0, t.jsx)(d.gL, { channel: s, userIds: h, facepileRef: n }),
                                                  (0, t.jsx)("div", {
                                                      className: o.r$,
                                                      children: (0, t.jsx)(i.n, { themed: !0, dotRadius: 2 }),
                                                  }),
                                                  (0, t.jsx)(r.Ay, {
                                                      channel: s,
                                                      className: o.mD,
                                                      renderDots: !1,
                                                      renderSlowmode: !1,
                                                  }),
                                              ],
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    (0, t.jsxs)("div", {
                        className: o.QW,
                        children: [
                            x || null == l ? null : (0, t.jsx)(d.NA, { firstMessage: l, channel: s }),
                            null == l ? null : (0, t.jsx)(d.cn, { firstMessage: l, channel: s }),
                        ],
                    }),
                ],
            });
        },
    },
);
