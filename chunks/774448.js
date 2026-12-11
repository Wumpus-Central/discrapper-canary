var e = i(477900);
i(582128);
var l = i(855986),
    s = i(165862),
    a = i(477782),
    r = i(442433),
    o = i(114129),
    d = i(442325),
    c = i(146587);
i.d(
    n,
    {},
    {
        default: function (t) {
            let { tab: n, isOnlyTab: i, onSelect: b, onRequestClose: u } = t,
                { closeOtherTabsCount: h, closeTabsToRightCount: g } = (0, l.cf)([d.A], () => ({
                    closeOtherTabsCount: d.A.getCloseOtherTabsCount(n.id),
                    closeTabsToRightCount: d.A.getCloseTabsToRightCount(n.id),
                }));
            return (0, e.jsxs)(s.W, {
                "data-menu-migrated": !0,
                navId: "channel-tab-context",
                onClose: r.Z_,
                "aria-label": c.intl.string(c.t.dd5Eyn),
                onSelect: b,
                children: [
                    (0, e.jsx)(a.rX, {
                        children: n.pinned
                            ? (0, e.jsx)(a.Dr, {
                                  id: "unpin-tab",
                                  label: c.intl.string(c.t.LvKSA8),
                                  action: () => (0, o.RL)(n.id, !1, "context_menu"),
                              })
                            : (0, e.jsx)(a.Dr, {
                                  id: "pin-tab",
                                  label: c.intl.string(c.t.Aiucjd),
                                  action: () => (0, o.RL)(n.id, !0, "context_menu"),
                              }),
                    }),
                    !i || h > 0 || g > 0
                        ? (0, e.jsxs)(a.rX, {
                              children: [
                                  i
                                      ? null
                                      : (0, e.jsx)(a.Dr, {
                                            id: "close-tab",
                                            label: c.intl.string(c.t.In6PEK),
                                            action: u,
                                        }),
                                  h > 0 &&
                                      (0, e.jsx)(a.Dr, {
                                          id: "close-other-tabs",
                                          label: c.intl.string(c.t.zYSR6A),
                                          action: () => (0, o.Qg)(n.id, "all"),
                                      }),
                                  g > 0 &&
                                      (0, e.jsx)(a.Dr, {
                                          id: "close-tabs-to-right",
                                          label: c.intl.string(c.t["0rIskX"]),
                                          action: () => (0, o.Qg)(n.id, "right"),
                                      }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
