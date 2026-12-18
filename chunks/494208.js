var t = l(477900),
    i = l(582128),
    a = l(305866),
    r = l(265872),
    s = l(163328),
    c = l(323073),
    o = l(58736),
    u = l(707539),
    d = l(628707),
    h = l(146587),
    g = l(50355);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                [l, A] = i.useState(!1),
                m = i.useRef(null),
                p = (0, c.ni)(n),
                x = i.useCallback(() => {
                    A(!1);
                }, []),
                j = i.useCallback(() => {
                    (l || (0, u.D3)("Popout"), A(!l));
                }, [l]);
            return (0, t.jsx)(r.Y, {
                targetElementRef: m,
                animation: r.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                shouldShow: l,
                onRequestClose: x,
                renderPopout: function () {
                    return (0, t.jsx)(a.l, {
                        children: (0, t.jsx)(d.A, { className: g.T, channel: n, onClose: x, context: "popout" }),
                    });
                },
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: l } = n;
                    return (0, t.jsx)(o.In, {
                        ...e,
                        ref: m,
                        className: g.Kk,
                        onClick: j,
                        icon: s.ThreadIcon,
                        "aria-label": h.intl.string(h.t.B2panI),
                        tooltip: l ? null : h.intl.string(h.t.B2panI),
                        disabled: p,
                        selected: l,
                    });
                },
            });
        },
    },
);
