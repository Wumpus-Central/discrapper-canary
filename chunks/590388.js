var i = n(477900),
    l = n(582128);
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
    C = n(628049),
    E = n(53776),
    m = n(146587),
    I = n(784420);
let v = { steps: { [C.HS.SERVER_SETTINGS]: { onBack: { type: "close" }, onNext: { type: "save" } } } };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { guildId: t, instance: n } = e,
                C = l.useRef(null),
                p = (0, h.A)(n.providerType, n.gameServerPanelUrl);
            return (0, S.A)(t)
                ? (0, i.jsx)(r.Y, {
                      targetElementRef: C,
                      align: "top",
                      position: "right",
                      animationPosition: "bottom",
                      disablePointerEvents: !1,
                      renderPopout: (e) => {
                          let { closePopout: l } = e;
                          return (0, i.jsx)(s.W, {
                              "data-menu-migrated": !0,
                              navId: "game_server-popout-context-menu",
                              onClose: () => {
                                  ((0, _.Z_)(), l());
                              },
                              "aria-label": m.intl.string(E.default["yb+ork"]),
                              onSelect: void 0,
                              children: (0, i.jsxs)(a.rX, {
                                  children: [
                                      null != p &&
                                          (0, i.jsx)(a.Dr, {
                                              id: "get-support",
                                              icon: o.ChatIcon,
                                              leadingAccessory: { type: "icon", icon: o.ChatIcon },
                                              label: m.intl.string(E.default.bBkeMs),
                                              action: () => {
                                                  (0, g.h)({ href: p });
                                              },
                                          }),
                                      (0, i.jsx)(a.Dr, {
                                          id: "settings",
                                          icon: u.SettingsIcon,
                                          leadingAccessory: { type: "icon", icon: u.SettingsIcon },
                                          label: m.intl.string(E.default["feUiM/"]),
                                          action: () => {
                                              (0, A.A)({
                                                  guildId: t,
                                                  stepConfig: v,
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
                          (0, i.jsx)(d.D, {
                              "aria-label": m.intl.string(m.t["UKOtz+"]),
                              className: I.v,
                              ...e,
                              innerRef: C,
                              children: (0, i.jsx)(c.MoreHorizontalIcon, { color: "currentColor", size: "sm" }),
                          }),
                  })
                : null;
        },
    },
);
