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
    f = n(895220),
    A = n(453997),
    h = n(439096),
    I = n(232212),
    p = n(980504),
    m = n(146587),
    g = n(130496),
    T = n(575055);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, isInteractive: n, analyticsLocations: S, onViewClick: N } = e,
                C = (0, E.GV)(),
                O = (0, f.A)(p._T),
                R = r.useMemo(() => [...S, _.A.SOUNDBOARD_NITRO_SOUNDS_QUICK_ACCESS_BANNER], [S]),
                y = r.useMemo(
                    () =>
                        O.slice(0, 3).map((e) => ({
                            ...e,
                            type: A.p.DEFAULT,
                            analyticsLocationSection: _.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
                        })),
                    [O],
                );
            return 0 === y.length
                ? null
                : (0, i.jsxs)("section", {
                      className: T.Ww,
                      "aria-labelledby": C,
                      children: [
                          (0, i.jsxs)("div", {
                              className: T.N1,
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: T.TK,
                                      children: [
                                          (0, i.jsx)(a.NitroWheelIcon, { size: "xs", color: s.A.colors.ICON_DEFAULT }),
                                          (0, i.jsx)(l.E, {
                                              id: C,
                                              variant: "body-sm/medium",
                                              color: "text-default",
                                              children: m.intl.formatToPlainString(g.default.sScunQ, {
                                                  count: O.length,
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
                                              text: m.intl.string(m.t["HO/oXl"]),
                                              onClick: N,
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
                          (0, i.jsx)(h.A, {
                              channel: t,
                              isInteractive: n,
                              analyticsLocations: R,
                              sounds: y,
                              onUpsellOpen: I.Ru,
                              inNitroLockedSection: !0,
                          }),
                      ],
                  });
        },
    },
);
