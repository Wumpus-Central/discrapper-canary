n.d(t, { A: () => T });
var i = n(477900);
n(582128);
var r = n(855986),
    s = n(785007),
    a = n(858899),
    l = n(331322),
    o = n(534514),
    c = n(793574),
    d = n(688810),
    u = n(350972),
    h = n(535229),
    A = n(526162),
    g = n(603880),
    E = n(793943),
    m = n(915089),
    p = n(506988),
    S = n(830543),
    x = n(332560),
    N = n(145359),
    v = n(967535),
    f = n(336044),
    j = n(262560),
    I = n(455207),
    _ = n(471865),
    C = n(211824),
    P = n(236814),
    y = n(296042),
    b = n(146587);
function T(e) {
    let { type: t, iconSize: n = P.N8.SIZE_48, className: T } = e,
        { analyticsLocations: O } = (0, d.Ay)(c.A.APP_ICON_SELECTOR),
        R = (0, N.Lz)(C.vB.APP_ICON, "HexagonCampaignAppIconSection"),
        D = (0, r.bG)([A.A], () => (0, v.z9)(A.A.getCurrentDesktopIcon())),
        k = (0, f.i)(),
        w = R === C.S9.HIDDEN,
        G = R === C.S9.LOCKED,
        L = "settings" === t,
        B = (0, m.GV)(),
        { ref: U, ...M } = (0, s._u)({ orientation: "horizontal", labelledBy: B });
    return ((0, x.UF)(p.uF.APP_ICON_SETTINGS, x.rl.APP_ICON_PICKER, !w), w)
        ? null
        : (0, i.jsxs)(l.B, {
              as: "section",
              gap: 32,
              fullWidth: !1,
              className: T,
              children: [
                  (0, i.jsxs)(l.B, {
                      gap: L ? 4 : 8,
                      children: [
                          (0, i.jsxs)(l.B, {
                              direction: "horizontal",
                              align: "center",
                              gap: 8,
                              children: [
                                  (0, i.jsx)(o.D, {
                                      id: B,
                                      variant: "body-md/medium",
                                      color: L ? "text-default" : "text-strong",
                                      children: b.intl.string(y.default.EWenaG),
                                  }),
                                  L && !G && (0, i.jsx)(j.A, { perk: C.vB.APP_ICON }),
                              ],
                          }),
                          (0, i.jsx)(I.A, {}),
                      ],
                  }),
                  (0, i.jsx)("div", {
                      ...M,
                      ref: U,
                      children: (0, i.jsx)(g.A, {
                          icon: (0, P.gG)(u.aS.HEXAGON),
                          size: n,
                          isSelected: D,
                          onSelect: function () {
                              G
                                  ? ((0, h.C)(u.aS.HEXAGON), L && ((0, E.nf)(E.HP.APP_ICON), (0, S.default)()))
                                  : (async function () {
                                        !1 ===
                                            (await (async function () {
                                                if ((0, f.rs)()) return null;
                                                let e = A.A.getCommittedDesktopIcon(),
                                                    t = (0, v.z9)(e);
                                                (0, f.Rj)(!0);
                                                try {
                                                    if (!(await (0, _.Br)(C.vB.APP_ICON))) return !1;
                                                    return (
                                                        (0, _.Lo)(e),
                                                        (0, h.C)(u.aS.HEXAGON),
                                                        (0, _.VN)(C.vB.APP_ICON),
                                                        t ||
                                                            (0, x.Cy)({
                                                                perks: [C.vB.APP_ICON],
                                                                content: p.uF.APP_ICON_SETTINGS,
                                                                contentSurface: x.rl.APP_ICON_PICKER,
                                                            }),
                                                        !0
                                                    );
                                                } finally {
                                                    (0, f.Rj)(!1);
                                                }
                                            })()) &&
                                            (0, a.P0)({ text: b.intl.string(b.t.F8FvUy), variant: "critical" });
                                    })();
                          },
                          disabled: k,
                          tabIndex: 0,
                      }),
                  }),
              ],
          });
}
