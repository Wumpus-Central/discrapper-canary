var i = n(477900),
    r = n(582128),
    l = n(403581),
    o = n(646514),
    a = n(834730),
    s = n(805251),
    u = n(43990),
    d = n(565645),
    c = n(311364),
    p = n(178653),
    E = n(465794),
    A = n(186280),
    m = n(682901),
    f = n(997758),
    I = n(792996),
    _ = n(23236);
n.d(
    e,
    {},
    {
        A: function (t) {
            let { pack: e, isNitroTier2: n, surface: P, onClose: U } = t,
                T = r.useContext(p.A);
            return (
                (0, A.$W)(P, n),
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)("div", { className: _.yF }),
                        (0, i.jsxs)("div", {
                            className: _.R_,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: _.DD,
                                    children: [
                                        (0, i.jsx)(l.NitroWheelIcon, { size: "sm", color: o.A.colors.TEXT_DEFAULT }),
                                        (0, i.jsx)(a.E, {
                                            variant: "body-sm/medium",
                                            children: I.intl.string(f.default.leUgZw),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)(s.E, { type: "beta", variant: "primary" }),
                            ],
                        }),
                        (0, i.jsx)("div", {
                            className: _.VH,
                            role: "group",
                            "aria-label": e.name,
                            children: e.previewEmojis.map((t) =>
                                (0, i.jsx)(
                                    d.A,
                                    { className: _.Zg, emojiId: t.id, emojiName: t.name, animated: t.animated },
                                    t.id,
                                ),
                            ),
                        }),
                        (!n || null != T) &&
                            (0, i.jsx)("div", {
                                className: _.XI,
                                children: n
                                    ? (0, i.jsx)(u.$, {
                                          text: I.intl.string(f.default.DtK5IG),
                                          variant: "primary",
                                          fullWidth: !0,
                                          onClick: function () {
                                              null != T && (U(), T(e.id));
                                          },
                                      })
                                    : (0, i.jsx)(c.Y, {
                                          newLocations: [A.Vg[P].location],
                                          children: (0, i.jsx)(E.A, {
                                              subscriptionTier: m.pe.TIER_2,
                                              defaultTextOverride: I.intl.string(I.t["gl/XHJ"]),
                                              fullWidth: !0,
                                              onClick: U,
                                          }),
                                      }),
                            }),
                    ],
                })
            );
        },
    },
);
