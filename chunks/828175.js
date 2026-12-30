var t = n(477900),
    i = n(582128),
    a = n(503698),
    r = n.n(a),
    o = n(165862),
    s = n(477782),
    c = n(112173),
    d = n(939249),
    u = n(834730),
    h = n(442433),
    A = n(355028),
    m = n(215380),
    f = n(146587),
    b = n(323140);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { projectName: l, targets: n, activeKey: a, onSelect: p, onReorderViews: w } = e,
                v = i.useCallback(
                    (e) => {
                        null != w &&
                            (0, h.jA)(e, () =>
                                (0, t.jsx)(o.W, {
                                    "data-menu-migrated": !0,
                                    navId: "conjure-view-switcher-context",
                                    onClose: h.Z_,
                                    onSelect: h.Z_,
                                    "aria-label": f.intl.formatToPlainString(m.default.vlRbjR, { name: l }),
                                    children: (0, t.jsx)(s.Dr, {
                                        id: "reorder-views",
                                        label: f.intl.string(m.default["i/26hH"]),
                                        icon: c.ArrowsUpDownIcon,
                                        leadingAccessory: { type: "icon", icon: c.ArrowsUpDownIcon },
                                        action: w,
                                    }),
                                }),
                            );
                    },
                    [w, l],
                );
            return n.length <= 1
                ? null
                : (0, t.jsx)("div", {
                      className: b.L3,
                      role: "tablist",
                      "aria-label": f.intl.formatToPlainString(m.default.vlRbjR, { name: l }),
                      children: n.map((e) => {
                          let n = (0, A.F_)(e),
                              i = n === a;
                          return (0, t.jsx)(
                              d.D,
                              {
                                  role: "tab",
                                  "aria-selected": i,
                                  className: r()(b.pI, { [b.iG]: i }),
                                  onContextMenu: null != w ? v : void 0,
                                  onClick: () => p(e),
                                  children: (0, t.jsx)(u.E, {
                                      variant: "body-sm/medium",
                                      color: i ? "text-strong" : "text-subtle",
                                      children: (0, A.MA)(e, l),
                                  }),
                              },
                              n,
                          );
                      }),
                  });
        },
    },
);
