var e = i(477900);
i(582128);
var l = i(855986),
    a = i(765178),
    s = i(165862),
    r = i(477782),
    o = i(442433),
    d = i(114129),
    c = i(442325),
    u = i(792996);
function b(t, n, i) {
    ((0, d.Aq)(t, n), a.O.announce(u.intl.formatToPlainString(u.t.El1SO8, { position: n + 1, count: i })));
}
i.d(
    n,
    {},
    {
        default: function (t) {
            let { tab: n, isOnlyTab: i, onSelect: a, onRequestClose: g } = t,
                {
                    index: h,
                    count: p,
                    canMoveLeft: x,
                    canMoveRight: j,
                } = (0, l.cf)(
                    [c.A],
                    () => {
                        let t = c.A.getTabs(),
                            i = t.findIndex((t) => t.id === n.id);
                        return {
                            index: i,
                            count: t.length,
                            canMoveLeft: i > 0 && t[i - 1].pinned === n.pinned,
                            canMoveRight: -1 !== i && i < t.length - 1 && t[i + 1].pinned === n.pinned,
                        };
                    },
                    [n],
                ),
                { closeOtherTabsCount: f, closeTabsToRightCount: A } = (0, l.cf)([c.A], () => ({
                    closeOtherTabsCount: c.A.getCloseOtherTabsCount(n.id),
                    closeTabsToRightCount: c.A.getCloseTabsToRightCount(n.id),
                }));
            return (0, e.jsxs)(s.W, {
                "data-menu-migrated": !0,
                navId: "channel-tab-context",
                onClose: o.Z_,
                "aria-label": u.intl.string(u.t.dd5Eyn),
                onSelect: a,
                children: [
                    (0, e.jsx)(r.rX, {
                        children: n.pinned
                            ? (0, e.jsx)(r.Dr, {
                                  id: "unpin-tab",
                                  label: u.intl.string(u.t.LvKSA8),
                                  action: () => (0, d.RL)(n.id, !1, "context_menu"),
                              })
                            : (0, e.jsx)(r.Dr, {
                                  id: "pin-tab",
                                  label: u.intl.string(u.t.Aiucjd),
                                  action: () => (0, d.RL)(n.id, !0, "context_menu"),
                              }),
                    }),
                    x || j
                        ? (0, e.jsxs)(r.rX, {
                              children: [
                                  x
                                      ? (0, e.jsx)(r.Dr, {
                                            id: "move-tab-left",
                                            label: u.intl.string(u.t.PE63S6),
                                            action: () => b(n.id, h - 1, p),
                                        })
                                      : null,
                                  j
                                      ? (0, e.jsx)(r.Dr, {
                                            id: "move-tab-right",
                                            label: u.intl.string(u.t.PfScfr),
                                            action: () => b(n.id, h + 1, p),
                                        })
                                      : null,
                              ],
                          })
                        : null,
                    !i || f > 0 || A > 0
                        ? (0, e.jsxs)(r.rX, {
                              children: [
                                  i
                                      ? null
                                      : (0, e.jsx)(r.Dr, {
                                            id: "close-tab",
                                            label: u.intl.string(u.t.In6PEK),
                                            action: g,
                                        }),
                                  f > 0 &&
                                      (0, e.jsx)(r.Dr, {
                                          id: "close-other-tabs",
                                          label: u.intl.string(u.t.zYSR6A),
                                          action: () => (0, d.Qg)(n.id, "all"),
                                      }),
                                  A > 0 &&
                                      (0, e.jsx)(r.Dr, {
                                          id: "close-tabs-to-right",
                                          label: u.intl.string(u.t["0rIskX"]),
                                          action: () => (0, d.Qg)(n.id, "right"),
                                      }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
