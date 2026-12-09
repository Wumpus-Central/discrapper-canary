var s = n(477900),
    i = n(646514),
    o = n(602853),
    r = n(939249),
    a = n(834730),
    l = n(403581),
    u = n(998304),
    c = n(859799),
    C = n(576761),
    d = n(321538),
    E = n(652215),
    A = n(792996),
    x = n(502838);
n.d(
    e,
    {},
    {
        e: function (t) {
            let { onClick: e, questId: n, questConfig: I, orbMultiplierEligibility: f } = t,
                T = (0, c.ZP)(n, I),
                O = (0, o.r)(i.A.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_START, E.NJ8.DARK).hex(),
                L = (0, o.r)(i.A.colors.EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_END, E.NJ8.DARK).hex(),
                _ = (0, o.r)(i.A.colors.BACKGROUND_BASE_LOWEST, E.NJ8.DARK).hex(),
                S = (0, o.r)(i.A.colors.BACKGROUND_BRAND).hex(),
                y = (0, u.cb)(O, 0.5),
                N = (0, u.cb)(L, 0.5),
                g = f === C.MA.XBOX_GAME_PASS,
                m = (0, C.B9)(f);
            if (null == T) return null;
            let D = m
                ? A.intl.formatToPlainString(A.t.l2UfLG, { bonusOrbMultiplier: T })
                : A.intl.formatToPlainString(A.t["G+mKoo"], { bonusOrbMultiplier: T });
            function R() {
                null != T && ((0, d.gC)(T, f), e?.());
            }
            return g
                ? (0, s.jsx)(r.D, {
                      onClick: R,
                      "aria-label": D,
                      children: (0, s.jsx)("div", {
                          className: x._,
                          style: { "--custom-pill-crepe-bg": S },
                          children: (0, s.jsx)(a.E, {
                              variant: "body-xs/semibold",
                              color: "text-overlay-light",
                              children: D,
                          }),
                      }),
                  })
                : (0, s.jsx)(r.D, {
                      onClick: R,
                      "aria-label": D,
                      children: (0, s.jsxs)("div", {
                          className: x.I,
                          style: {
                              "--custom-pill-gradient-start": y,
                              "--custom-pill-gradient-end": N,
                              "--custom-pill-base-color": _,
                          },
                          children: [
                              (0, s.jsx)(l.NitroWheelIcon, { size: "xs", color: "white" }),
                              (0, s.jsx)(a.E, {
                                  variant: "body-xs/semibold",
                                  color: "text-overlay-light",
                                  children: D,
                              }),
                          ],
                      }),
                  });
        },
    },
);
