n.d(t, { kc: () => h, vy: () => E, iX: () => R });
var l = n(477900),
    r = n(582128),
    i = n(265872),
    a = n(165862),
    o = n(503002),
    s = n(939496),
    u = n(993401);
let c = (0, n(945810).mj)({
    name: "2026-11-shop-this-look-full-profile-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var d = n(674954),
    f = n(996988),
    p = n(792996);
let _ = r.createContext(!1);
function R() {
    let e = r.useContext(_),
        { themeType: t } = (0, s.E)();
    return e && t === f.d.MODAL_V2;
}
function A(e) {
    let { children: t } = e,
        { enabled: n } = c.useConfig({ location: "FullProfileShopThisLook" });
    return (0, l.jsx)(_.Provider, { value: n, children: t });
}
function E(e) {
    let { user: t, guildId: n, children: r } = e,
        { visible: i } = (0, d.aC)(t, n, null);
    return i ? (0, l.jsx)(A, { children: r }) : r;
}
function h(e) {
    let { user: t, guildId: n } = e,
        s = R(),
        { visible: c, contents: f, hasRenderableContent: _ } = (0, d.aC)(t, n, "full_profile_button"),
        A = r.useRef(null);
    return s && c && _
        ? (0, l.jsx)(i.Y, {
              targetElementRef: A,
              renderPopout: (e) => {
                  let { closePopout: t } = e;
                  return (0, l.jsx)(a.W, {
                      navId: "full-profile-shop-this-look",
                      onSelect: void 0,
                      onClose: t,
                      "aria-label": p.intl.string(p.t.xNdRDO),
                      children: f,
                  });
              },
              children: (e) =>
                  (0, l.jsx)(u.q3, {
                      ...e,
                      buttonRef: A,
                      action: "PRESS_SHOP_THIS_LOOK",
                      icon: o.ShopSparkleIcon,
                      tooltipText: p.intl.string(p.t.xNdRDO),
                  }),
          })
        : null;
}
