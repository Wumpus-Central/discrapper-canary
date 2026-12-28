var t = l(477900),
    i = l(582128),
    a = l(305866),
    s = l(954040),
    r = l(163328),
    c = l(323073),
    d = l(58736),
    u = l(707539),
    o = l(628707),
    h = l(146587),
    m = l(50355);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                [l, A] = i.useState(!1),
                g = i.useRef(null),
                x = (0, c.ni)(n),
                p = i.useCallback(() => {
                    A(!1);
                }, []),
                j = i.useCallback(() => {
                    (l || (0, u.D3)("Popout"), A(!l));
                }, [l]);
            return (0, t.jsx)(s.Y, {
                targetElementRef: g,
                animation: s.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                shouldShow: l,
                onRequestClose: p,
                renderPopout: function () {
                    return (0, t.jsx)(a.l, {
                        children: (0, t.jsx)(o.A, { className: m.T, channel: n, onClose: p, context: "popout" }),
                    });
                },
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: l } = n;
                    return (0, t.jsx)(d.In, {
                        ...e,
                        ref: g,
                        className: m.Kk,
                        onClick: j,
                        icon: r.ThreadIcon,
                        "aria-label": h.intl.string(h.t.B2panI),
                        tooltip: l ? null : h.intl.string(h.t.B2panI),
                        disabled: x,
                        selected: l,
                    });
                },
            });
        },
    },
);
