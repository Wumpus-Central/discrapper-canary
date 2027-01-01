var r = n(477900),
    l = n(582128),
    a = n(954040),
    i = n(165862),
    s = n(477782),
    o = n(81369),
    u = n(717400),
    c = n(99677),
    d = n(663341),
    f = n(215380),
    m = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    navId: t,
                    disabled: n,
                    buttonClassName: h,
                    iconClassName: p,
                    onAddFiles: x,
                    onImport: g,
                    onSendToOtherProjects: v,
                } = e,
                b = l.useRef(null),
                y = l.useRef(null),
                j = m.intl.string(m.t.d56gCa),
                w = l.useCallback(() => {
                    b.current?.click();
                }, []),
                C = l.useCallback(
                    (e) => {
                        (x(Array.from(e.currentTarget.files ?? [])), (e.currentTarget.value = ""));
                    },
                    [x],
                );
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)("input", {
                        ref: b,
                        type: "file",
                        multiple: !0,
                        hidden: !0,
                        onChange: C,
                        tabIndex: -1,
                        "aria-hidden": !0,
                    }),
                    (0, r.jsx)(a.Y, {
                        targetElementRef: y,
                        position: "top",
                        align: "left",
                        animation: a.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: n } = e;
                            return (0, r.jsxs)(i.W, {
                                "data-menu-migrated": !0,
                                navId: t,
                                "aria-label": j,
                                onClose: n,
                                onSelect: n,
                                children: [
                                    (0, r.jsx)(s.rX, {
                                        children: (0, r.jsx)(s.Dr, {
                                            id: "attach-files",
                                            label: m.intl.string(f.default.hFS71Z),
                                            iconLeft: o.FileUpIcon,
                                            leadingAccessory: { type: "icon", icon: o.FileUpIcon },
                                            action: w,
                                        }),
                                    }),
                                    null != g
                                        ? (0, r.jsx)(s.rX, {
                                              children: (0, r.jsx)(s.Dr, {
                                                  id: "import-project",
                                                  label: m.intl.string(f.default["p/k5i7"]),
                                                  iconLeft: u.BrowserPlusIcon,
                                                  leadingAccessory: { type: "icon", icon: u.BrowserPlusIcon },
                                                  action: g,
                                              }),
                                          })
                                        : null,
                                    null != v
                                        ? (0, r.jsx)(s.rX, {
                                              children: (0, r.jsx)(s.Dr, {
                                                  id: "send-to-other-projects",
                                                  label: m.intl.string(f.default["5HmLrK"]),
                                                  iconLeft: c.ChatArrowRightIcon,
                                                  leadingAccessory: { type: "icon", icon: c.ChatArrowRightIcon },
                                                  action: v,
                                              }),
                                          })
                                        : null,
                                ],
                            });
                        },
                        children: (e, t) => {
                            let { isShown: l } = t;
                            return (0, r.jsx)("button", {
                                ...e,
                                ref: y,
                                type: "button",
                                className: h,
                                disabled: n,
                                "aria-label": j,
                                "aria-haspopup": "menu",
                                "aria-expanded": l,
                                children: (0, r.jsx)(d.PlusLargeIcon, {
                                    size: "refresh_sm",
                                    color: "currentColor",
                                    className: p,
                                }),
                            });
                        },
                    }),
                ],
            });
        },
    },
);
