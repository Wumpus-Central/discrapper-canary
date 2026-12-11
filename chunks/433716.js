var i = n(477900),
    r = n(582128),
    a = n(403581),
    s = n(646514),
    l = n(834730),
    o = n(805251),
    d = n(43990),
    c = n(565645),
    u = n(311364),
    _ = n(178653),
    E = n(465794),
    A = n(186280),
    f = n(682901),
    h = n(997758),
    I = n(146587),
    p = n(23236);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { pack: t, isNitroTier2: n, surface: m, onClose: g } = e,
                T = r.useContext(_.A);
            return (
                (0, A.$W)(m, n),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)("div", { className: p.yF }),
                        (0, i.jsxs)("div", {
                            className: p.R_,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: p.DD,
                                    children: [
                                        (0, i.jsx)(a.NitroWheelIcon, { size: "sm", color: s.A.colors.TEXT_DEFAULT }),
                                        (0, i.jsx)(l.E, {
                                            variant: "body-sm/medium",
                                            children: I.intl.string(h.default.leUgZw),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)(o.E, { type: "beta", variant: "primary" }),
                            ],
                        }),
                        (0, i.jsx)("div", {
                            className: p.VH,
                            role: "group",
                            "aria-label": t.name,
                            children: t.previewEmojis.map((e) =>
                                (0, i.jsx)(
                                    c.A,
                                    { className: p.Zg, emojiId: e.id, emojiName: e.name, animated: e.animated },
                                    e.id,
                                ),
                            ),
                        }),
                        (!n || null != T) &&
                            (0, i.jsx)("div", {
                                className: p.XI,
                                children: n
                                    ? (0, i.jsx)(d.$, {
                                          text: I.intl.string(h.default.DtK5IG),
                                          variant: "primary",
                                          fullWidth: !0,
                                          onClick: function () {
                                              null != T && (g(), T(t.id));
                                          },
                                      })
                                    : (0, i.jsx)(u.Y, {
                                          newLocations: [A.Vg[m].location],
                                          children: (0, i.jsx)(E.A, {
                                              subscriptionTier: f.pe.TIER_2,
                                              defaultTextOverride: I.intl.string(I.t["gl/XHJ"]),
                                              fullWidth: !0,
                                              onClick: g,
                                          }),
                                      }),
                            }),
                    ],
                })
            );
        },
    },
);
