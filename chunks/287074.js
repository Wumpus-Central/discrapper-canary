var i = t(477900),
    o = t(582128),
    s = t(855986),
    a = t(265872),
    r = t(366605),
    u = t(945830),
    l = t(323073),
    c = t(267102),
    d = t(217366),
    p = t(203982),
    b = t(58736),
    h = t(652215),
    N = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channel: n } = e,
                t = (0, l.ni)(n),
                [f, j] = o.useState(!1),
                m = (0, c.aL)(),
                C = o.useRef(null),
                _ = o.useCallback(() => {
                    t || j((e) => !e);
                }, [t]),
                k = (0, s.bG)([d.Ay], () => d.Ay.hasUnreadPins(n.id), [n]),
                E = o.useMemo(() => (k ? { type: "unread", position: "bottom" } : void 0), [k]);
            function g(e) {
                e?.shiftKey || m.dispatch(h.jej.POPOUT_CLOSE);
            }
            return (
                o.useEffect(
                    () => (
                        p._.subscribe(h.jej.TOGGLE_CHANNEL_PINS, _),
                        () => {
                            p._.unsubscribe(h.jej.TOGGLE_CHANNEL_PINS, _);
                        }
                    ),
                    [_],
                ),
                (0, i.jsx)(a.Y, {
                    targetElementRef: C,
                    shouldShow: f,
                    animation: a.Y.Animation.NONE,
                    position: "bottom",
                    align: "right",
                    autoInvert: !1,
                    ignoreModalClicks: !0,
                    onRequestClose: () => j(!1),
                    renderPopout: function (e) {
                        return (0, i.jsx)(u.A, { ...e, onJump: g, channel: n });
                    },
                    clickTrap: !0,
                    children: (e, n) => {
                        let { isShown: o } = n;
                        return (0, i.jsx)(b.In, {
                            ...e,
                            ref: C,
                            onClick: _,
                            tooltip: o ? null : N.intl.string(N.t["mp1N/2"]),
                            icon: r.PinIcon,
                            iconSize: 20,
                            "aria-label": N.intl.string(N.t["mp1N/2"]),
                            disabled: t,
                            badge: E,
                            selected: o,
                        });
                    },
                })
            );
        },
    },
);
