var i = n(477900),
    r = n(582128),
    a = n(772838),
    s = n(840090),
    l = n(146587),
    o = n(843731),
    d = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onKeyDown: t, onPointerDown: n } = e,
                u = r.useId();
            return (0, i.jsxs)("div", {
                className: d.BU,
                "data-media-pip-drag": !0,
                role: "button",
                tabIndex: 0,
                "aria-label": l.intl.string(l.t.dmMqay),
                "aria-roledescription": l.intl.string(o.default.jruV65),
                "aria-describedby": u,
                onKeyDown: t,
                onPointerDownCapture: (e) => {
                    0 === e.button && (e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId), n(e));
                },
                children: [
                    (0, i.jsx)(a.DragIcon, { size: "sm", color: "currentColor", "aria-hidden": !0 }),
                    (0, i.jsx)("span", { id: u, hidden: !0, children: l.intl.string(s.default["Lnm/Gw"]) }),
                ],
            });
        },
    },
);
