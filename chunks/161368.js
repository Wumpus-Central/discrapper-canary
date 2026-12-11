n.d(t, { A: () => P });
var l = n(477900);
n(582128);
var r = n(855986),
    i = n(785007),
    s = n(858899),
    a = n(331322),
    o = n(534514),
    c = n(793574),
    u = n(688810),
    d = n(350972),
    h = n(535229),
    g = n(526162),
    m = n(603880),
    x = n(793943),
    f = n(915089),
    v = n(506988),
    A = n(830543),
    y = n(332560),
    p = n(145359),
    j = n(967535),
    S = n(336044),
    N = n(262560),
    E = n(455207),
    b = n(471865),
    C = n(211824),
    I = n(236814),
    _ = n(464066),
    k = n(146587);
function P(e) {
    let { type: t, iconSize: n = I.N8.SIZE_48, className: P } = e,
        { analyticsLocations: T } = (0, u.Ay)(c.A.APP_ICON_SELECTOR),
        w = (0, p.Lz)(C.vB.APP_ICON, "HexagonCampaignAppIconSection"),
        R = (0, r.bG)([g.A], () => (0, j.z9)(g.A.getCurrentDesktopIcon())),
        M = (0, S.i)(),
        D = w === C.S9.HIDDEN,
        B = w === C.S9.LOCKED,
        O = "settings" === t,
        L = (0, f.GV)(),
        { ref: F, ...G } = (0, i._u)({ orientation: "horizontal", labelledBy: L });
    return ((0, y.UF)(v.uF.APP_ICON_SETTINGS, y.rl.APP_ICON_PICKER, !D), D)
        ? null
        : (0, l.jsxs)(a.B, {
              as: "section",
              gap: 32,
              fullWidth: !1,
              className: P,
              children: [
                  (0, l.jsxs)(a.B, {
                      gap: O ? 4 : 8,
                      children: [
                          (0, l.jsxs)(a.B, {
                              direction: "horizontal",
                              align: "center",
                              gap: 8,
                              children: [
                                  (0, l.jsx)(o.D, {
                                      id: L,
                                      variant: "body-md/medium",
                                      color: O ? "text-default" : "text-strong",
                                      children: k.intl.string(_.default.EWenaG),
                                  }),
                                  O && !B && (0, l.jsx)(N.A, { perk: C.vB.APP_ICON }),
                              ],
                          }),
                          (0, l.jsx)(E.A, {}),
                      ],
                  }),
                  (0, l.jsx)("div", {
                      ...G,
                      ref: F,
                      children: (0, l.jsx)(m.A, {
                          icon: (0, I.gG)(d.aS.HEXAGON),
                          size: n,
                          isSelected: R,
                          onSelect: function () {
                              B
                                  ? ((0, h.C)(d.aS.HEXAGON), O && ((0, x.nf)(x.HP.APP_ICON), (0, A.default)()))
                                  : (async function () {
                                        !1 ===
                                            (await (async function () {
                                                if ((0, S.rs)()) return null;
                                                let e = g.A.getCommittedDesktopIcon(),
                                                    t = (0, j.z9)(e);
                                                (0, S.Rj)(!0);
                                                try {
                                                    if (!(await (0, b.Br)(C.vB.APP_ICON))) return !1;
                                                    return (
                                                        (0, b.Lo)(e),
                                                        (0, h.C)(d.aS.HEXAGON),
                                                        (0, b.VN)(C.vB.APP_ICON),
                                                        t ||
                                                            (0, y.Cy)({
                                                                perks: [C.vB.APP_ICON],
                                                                content: v.uF.APP_ICON_SETTINGS,
                                                                contentSurface: y.rl.APP_ICON_PICKER,
                                                            }),
                                                        !0
                                                    );
                                                } finally {
                                                    (0, S.Rj)(!1);
                                                }
                                            })()) &&
                                            (0, s.P0)({ text: k.intl.string(k.t.F8FvUy), variant: "critical" });
                                    })();
                          },
                          disabled: M,
                          tabIndex: 0,
                      }),
                  }),
              ],
          });
}
