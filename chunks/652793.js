var i = n(477900);
n(582128);
var l = n(503698),
    s = n.n(l),
    r = n(837381),
    a = n(84571),
    o = n(890856),
    d = n(834730),
    c = n(964306),
    u = n(672812);
n.d(
    t,
    {},
    {
        G: function (e) {
            let {
                    id: t,
                    className: n,
                    innerClassName: l,
                    renderIcon: h,
                    text: g,
                    selected: m,
                    trailing: p,
                    background: A,
                    showUnread: C = !1,
                    ref: f,
                    "aria-label": E,
                    ...I
                } = e,
                _ = (0, r.rm)(t),
                x = E ?? (0, a.O)(g) ?? "";
            return (0, i.jsx)("li", {
                ref: f,
                children: (0, i.jsxs)(o.s, {
                    ...I,
                    buttonProps: { ..._, id: t, role: "button" },
                    "data-list-item-id": _["data-list-item-id"],
                    onFocus: _.onFocus,
                    tag: "div",
                    "aria-label": x,
                    focusProps: { offset: { top: 1, bottom: 1, right: 4 } },
                    onContextMenu:
                        null != I.onContextMenu
                            ? I.onContextMenu
                            : (e) => {
                                  e.stopPropagation();
                              },
                    className: s()(c.fx, u.iE, { [u.J1]: m }, n),
                    children: [
                        A,
                        C ? (0, i.jsx)("div", { className: s()(u.gy, u.WS) }) : null,
                        (0, i.jsxs)("div", {
                            className: s()([u.nf, u.ae, l]),
                            children: [
                                h(u.Kk),
                                (0, i.jsx)(d.E, {
                                    color: "none",
                                    variant: "body-md/medium",
                                    className: u.UU,
                                    "aria-hidden": !0,
                                    children: g,
                                }),
                                p,
                            ],
                        }),
                    ],
                }),
            });
        },
    },
);
