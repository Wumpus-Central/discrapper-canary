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
            let { onClick: e, questId: n, orbMultiplierEligibility: I } = t,
                f = (0, c.ZP)(n),
                T = (0, o.r)(i.A.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_START, E.NJ8.DARK).hex(),
                O = (0, o.r)(i.A.colors.EXPRESSIVE_GRADIENT_TENURE_BADGE_DIAMOND_END, E.NJ8.DARK).hex(),
                L = (0, o.r)(i.A.colors.BACKGROUND_BASE_LOWEST, E.NJ8.DARK).hex(),
                S = (0, o.r)(i.A.colors.BACKGROUND_BRAND).hex(),
                _ = (0, u.cb)(T, 0.5),
                y = (0, u.cb)(O, 0.5),
                g = I === C.MA.XBOX_GAME_PASS,
                N = (0, C.B9)(I);
            if (null == f) return null;
            let m = N
                ? A.intl.formatToPlainString(A.t.l2UfLG, { bonusOrbMultiplier: f })
                : A.intl.formatToPlainString(A.t["G+mKoo"], { bonusOrbMultiplier: f });
            function D() {
                null != f && ((0, d.gC)(f, I), e?.());
            }
            return g
                ? (0, s.jsx)(r.D, {
                      onClick: D,
                      "aria-label": m,
                      children: (0, s.jsx)("div", {
                          className: x._,
                          style: { "--custom-pill-crepe-bg": S },
                          children: (0, s.jsx)(a.E, {
                              variant: "body-xs/semibold",
                              color: "text-overlay-light",
                              children: m,
                          }),
                      }),
                  })
                : (0, s.jsx)(r.D, {
                      onClick: D,
                      "aria-label": m,
                      children: (0, s.jsxs)("div", {
                          className: x.I,
                          style: {
                              "--custom-pill-gradient-start": _,
                              "--custom-pill-gradient-end": y,
                              "--custom-pill-base-color": L,
                          },
                          children: [
                              (0, s.jsx)(l.NitroWheelIcon, { size: "xs", color: "white" }),
                              (0, s.jsx)(a.E, {
                                  variant: "body-xs/semibold",
                                  color: "text-overlay-light",
                                  children: m,
                              }),
                          ],
                      }),
                  });
        },
    },
);
