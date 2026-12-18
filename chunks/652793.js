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
                    text: m,
                    selected: g,
                    trailing: A,
                    background: p,
                    showUnread: f = !1,
                    ref: C,
                    "aria-label": E,
                    ..._
                } = e,
                I = (0, r.rm)(t),
                x = E ?? (0, a.O)(m) ?? "";
            return (0, i.jsx)("li", {
                ref: C,
                children: (0, i.jsxs)(o.s, {
                    ..._,
                    buttonProps: { ...I, id: t, role: "button" },
                    "data-list-item-id": I["data-list-item-id"],
                    onFocus: I.onFocus,
                    tag: "div",
                    "aria-label": x,
                    focusProps: { offset: { top: 1, bottom: 1, right: 4 } },
                    onContextMenu:
                        null != _.onContextMenu
                            ? _.onContextMenu
                            : (e) => {
                                  e.stopPropagation();
                              },
                    className: s()(c.fx, u.iE, { [u.J1]: g }, n),
                    children: [
                        p,
                        f ? (0, i.jsx)("div", { className: s()(u.gy, u.WS) }) : null,
                        (0, i.jsxs)("div", {
                            className: s()([u.nf, u.ae, l]),
                            children: [
                                h(u.Kk),
                                (0, i.jsx)(d.E, {
                                    color: "none",
                                    variant: "body-md/medium",
                                    className: u.UU,
                                    "aria-hidden": !0,
                                    children: m,
                                }),
                                A,
                            ],
                        }),
                    ],
                }),
            });
        },
    },
);
