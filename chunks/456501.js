var i = n(477900);
n(582128);
var r = n(866665),
    a = n(408278),
    s = n(772838),
    l = n(146587),
    o = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onKeyDown: t, onPointerDown: n } = e;
            return (0, i.jsx)("div", {
                className: o.BU,
                "data-media-pip-drag": !0,
                onPointerDownCapture: (e) => {
                    0 === e.button && (e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId), n(e));
                },
                children: (0, i.jsx)(r.m, {
                    text: l.intl.string(l.t.dmMqay),
                    children: (0, i.jsx)(a.K, {
                        icon: s.DragIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": l.intl.string(l.t.dmMqay),
                        onKeyDown: t,
                    }),
                }),
            });
        },
    },
);
