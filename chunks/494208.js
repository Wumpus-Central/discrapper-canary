var t = l(477900),
    i = l(582128),
    a = l(305866),
    s = l(265872),
    r = l(163328),
    c = l(323073),
    o = l(58736),
    u = l(707539),
    d = l(628707),
    h = l(792996),
    g = l(50355);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                [l, m] = i.useState(!1),
                A = i.useRef(null),
                p = (0, c.ni)(n),
                j = i.useCallback(() => {
                    m(!1);
                }, []),
                f = i.useCallback(() => {
                    (l || (0, u.D3)("Popout"), m(!l));
                }, [l]);
            return (0, t.jsx)(s.Y, {
                targetElementRef: A,
                animation: s.Y.Animation.NONE,
                position: "bottom",
                align: "right",
                autoInvert: !1,
                shouldShow: l,
                onRequestClose: j,
                renderPopout: function () {
                    return (0, t.jsx)(a.l, {
                        children: (0, t.jsx)(d.A, { className: g.T, channel: n, onClose: j, context: "popout" }),
                    });
                },
                clickTrap: !0,
                children: (e, n) => {
                    let { isShown: l } = n;
                    return (0, t.jsx)(o.In, {
                        ...e,
                        ref: A,
                        className: g.Kk,
                        onClick: f,
                        icon: r.ThreadIcon,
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
