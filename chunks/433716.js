var i = n(477900),
    l = n(582128),
    r = n(403581),
    a = n(646514),
    s = n(834730),
    o = n(805251),
    u = n(821609),
    d = n(565645),
    c = n(311364),
    m = n(178653),
    f = n(465794),
    h = n(186280),
    p = n(682901),
    A = n(997758),
    g = n(792996),
    E = n(23236);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { pack: t, isNitroTier2: n, surface: v, onClose: j } = e,
                x = l.useContext(m.A);
            return (
                (0, h.$W)(v, n),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)("div", { className: E.yF }),
                        (0, i.jsxs)("div", {
                            className: E.R_,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: E.DD,
                                    children: [
                                        (0, i.jsx)(r.NitroWheelIcon, { size: "sm", color: a.A.colors.TEXT_DEFAULT }),
                                        (0, i.jsx)(s.E, {
                                            variant: "body-sm/medium",
                                            children: g.intl.string(A.default.leUgZw),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)(o.E, { type: "beta", variant: "primary" }),
                            ],
                        }),
                        (0, i.jsx)("div", {
                            className: E.VH,
                            role: "group",
                            "aria-label": t.name,
                            children: t.previewEmojis.map((e) =>
                                (0, i.jsx)(
                                    d.A,
                                    { className: E.Zg, emojiId: e.id, emojiName: e.name, animated: e.animated },
                                    e.id,
                                ),
                            ),
                        }),
                        (!n || null != x) &&
                            (0, i.jsx)("div", {
                                className: E.XI,
                                children: n
                                    ? (0, i.jsx)(u.$, {
                                          text: g.intl.string(A.default.DtK5IG),
                                          variant: "primary",
                                          fullWidth: !0,
                                          onClick: function () {
                                              null != x && (j(), x(t.id));
                                          },
                                      })
                                    : (0, i.jsx)(c.Y, {
                                          newLocations: [h.Vg[v].location],
                                          children: (0, i.jsx)(f.A, {
                                              subscriptionTier: p.pe.TIER_2,
                                              defaultTextOverride: g.intl.string(g.t["gl/XHJ"]),
                                              fullWidth: !0,
                                              onClick: j,
                                          }),
                                      }),
                            }),
                    ],
                })
            );
        },
    },
);
