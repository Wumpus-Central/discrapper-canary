var t = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(265872),
    r = l(366605),
    c = l(945830),
    o = l(323073),
    u = l(267102),
    d = l(218461),
    h = l(188567),
    g = l(58736),
    m = l(652215),
    A = l(792996);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                l = (0, o.ni)(n),
                [p, j] = i.useState(!1),
                f = (0, u.aL)(),
                x = i.useRef(null),
                N = i.useCallback(() => {
                    l || j((e) => !e);
                }, [l]),
                b = (0, a.bG)([d.Ay], () => d.Ay.hasUnreadPins(n.id), [n]),
                C = i.useMemo(() => (b ? { type: "unread", position: "bottom" } : void 0), [b]);
            function I(e) {
                e?.shiftKey || f.dispatch(m.jej.POPOUT_CLOSE);
            }
            return (
                i.useEffect(
                    () => (
                        h._.subscribe(m.jej.TOGGLE_CHANNEL_PINS, N),
                        () => {
                            h._.unsubscribe(m.jej.TOGGLE_CHANNEL_PINS, N);
                        }
                    ),
                    [N],
                ),
                (0, t.jsx)(s.Y, {
                    targetElementRef: x,
                    shouldShow: p,
                    animation: s.Y.Animation.NONE,
                    position: "bottom",
                    align: "right",
                    autoInvert: !1,
                    ignoreModalClicks: !0,
                    onRequestClose: () => j(!1),
                    renderPopout: function (e) {
                        return (0, t.jsx)(c.A, { ...e, onJump: I, channel: n });
                    },
                    clickTrap: !0,
                    children: (e, n) => {
                        let { isShown: i } = n;
                        return (0, t.jsx)(g.In, {
                            ...e,
                            ref: x,
                            onClick: N,
                            tooltip: i ? null : A.intl.string(A.t["mp1N/2"]),
                            icon: r.PinIcon,
                            iconSize: 20,
                            "aria-label": A.intl.string(A.t["mp1N/2"]),
                            disabled: l,
                            badge: C,
                            selected: i,
                        });
                    },
                })
            );
        },
    },
);
