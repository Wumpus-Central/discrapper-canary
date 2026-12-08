var i = n(477900),
    r = n(582128),
    a = n(403581),
    s = n(646514),
    l = n(834730),
    o = n(805251),
    d = n(331322),
    c = n(123292),
    u = n(320448),
    _ = n(793574),
    E = n(915089),
    A = n(895220),
    f = n(453997),
    h = n(439096),
    I = n(980504),
    p = n(792996),
    m = n(130496),
    g = n(575055);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, isInteractive: n, analyticsLocations: T, onViewClick: S } = e,
                N = (0, E.GV)(),
                C = (0, A.A)(I._T),
                O = r.useMemo(
                    () =>
                        C.slice(0, 3).map((e) => ({
                            ...e,
                            type: f.p.DEFAULT,
                            analyticsLocationSection: _.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
                        })),
                    [C],
                );
            return 0 === O.length
                ? null
                : (0, i.jsxs)("section", {
                      className: g.Ww,
                      "aria-labelledby": N,
                      children: [
                          (0, i.jsxs)("div", {
                              className: g.N1,
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: g.TK,
                                      children: [
                                          (0, i.jsx)(a.NitroWheelIcon, { size: "xs", color: s.A.colors.ICON_DEFAULT }),
                                          (0, i.jsx)(l.E, {
                                              id: N,
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: p.intl.formatToPlainString(m.default.sScunQ, {
                                                  count: C.length,
                                              }),
                                          }),
                                          (0, i.jsx)(o.E, { type: "beta", variant: "primary" }),
                                      ],
                                  }),
                                  (0, i.jsxs)(d.B, {
                                      direction: "horizontal",
                                      align: "center",
                                      gap: 4,
                                      fullWidth: !1,
                                      children: [
                                          (0, i.jsx)(c.Q, {
                                              text: p.intl.string(p.t["HO/oXl"]),
                                              onClick: S,
                                              size: "sm",
                                              variant: "primary",
                                              textVariant: "body-sm/medium",
                                          }),
                                          (0, i.jsx)(u.ChevronSmallRightIcon, {
                                              size: "xs",
                                              color: s.A.colors.TEXT_BRAND,
                                              "aria-hidden": !0,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          (0, i.jsx)(h.A, { channel: t, isInteractive: n, analyticsLocations: T, sounds: O }),
                      ],
                  });
        },
    },
);
