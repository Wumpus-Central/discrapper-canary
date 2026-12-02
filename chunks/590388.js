var l = n(477900),
    i = n(582128);
if (221552 == n.j) var r = n(265872);
if (221552 == n.j) var s = n(165862);
if (221552 == n.j) var a = n(477782);
if (221552 == n.j) var o = n(534890);
if (221552 == n.j) var u = n(625903);
if (221552 == n.j) var d = n(939249);
if (221552 == n.j) var c = n(365199);
var _ = n(442433),
    f = n(793574),
    S = n(363487),
    g = n(889558),
    h = n(981381),
    A = n(144977),
    I = n(628049),
    p = n(53776),
    C = n(792996),
    m = n(784420);
let E = { steps: { [I.HS.SERVER_SETTINGS]: { onBack: { type: "close" }, onNext: { type: "save" } } } };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { guildId: t, instance: n } = e,
                I = i.useRef(null),
                v = (0, h.A)(n.providerType, n.gameServerPanelUrl);
            return (0, S.A)(t)
                ? (0, l.jsx)(r.Y, {
                      targetElementRef: I,
                      align: "top",
                      position: "right",
                      animationPosition: "bottom",
                      disablePointerEvents: !1,
                      renderPopout: (e) => {
                          let { closePopout: i } = e;
                          return (0, l.jsx)(s.W, {
                              "data-menu-migrated": !0,
                              navId: "game_server-popout-context-menu",
                              onClose: () => {
                                  ((0, _.Z_)(), i());
                              },
                              "aria-label": C.intl.string(p.default["yb+ork"]),
                              onSelect: void 0,
                              children: (0, l.jsxs)(a.rX, {
                                  children: [
                                      null != v &&
                                          (0, l.jsx)(a.Dr, {
                                              id: "get-support",
                                              icon: o.ChatIcon,
                                              leadingAccessory: { type: "icon", icon: o.ChatIcon },
                                              label: C.intl.string(p.default.bBkeMs),
                                              action: () => {
                                                  (0, g.h)({ href: v });
                                              },
                                          }),
                                      (0, l.jsx)(a.Dr, {
                                          id: "settings",
                                          icon: u.SettingsIcon,
                                          leadingAccessory: { type: "icon", icon: u.SettingsIcon },
                                          label: C.intl.string(p.default["feUiM/"]),
                                          action: () => {
                                              (0, A.A)({
                                                  guildId: t,
                                                  stepConfig: E,
                                                  initialGameServerInstance: n,
                                                  analyticsLocation: f.A.GAME_SERVER_PAGE,
                                              });
                                          },
                                      }),
                                  ],
                              }),
                          });
                      },
                      children: (e) =>
                          (0, l.jsx)(d.D, {
                              "aria-label": C.intl.string(C.t["UKOtz+"]),
                              className: m.v,
                              ...e,
                              innerRef: I,
                              children: (0, l.jsx)(c.MoreHorizontalIcon, { color: "currentColor", size: "sm" }),
                          }),
                  })
                : null;
        },
    },
);
