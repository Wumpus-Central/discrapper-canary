var i = n(582128),
    r = n(855986),
    a = n(468450),
    s = n(101058),
    l = n(696451),
    o = n(352413),
    d = n(45837);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { user: t, guildId: n, size: c, showPending: u = !1, animateOnHover: _ = !1, avatarOverride: E } = e,
                { onMouseEnter: A, onMouseLeave: f, shouldAnimate: h } = (0, d.A)(_),
                { pendingAvatar: I } = (0, o.A)({ guildId: null === n ? void 0 : n }),
                p = u && null != t ? (0, s.V7)({ userId: t.id, image: I, canAnimate: h, size: c }) : void 0,
                m =
                    void 0 === E
                        ? p
                        : null === E || "string" == typeof E
                          ? E
                          : null != t
                            ? (0, s.V7)({ userId: t.id, image: E, canAnimate: h, size: c })
                            : void 0,
                g = (0, r.bG)([l.Ay], () => (null != n && null != t ? l.Ay.getMember(n, t.id) : null));
            return {
                avatarSrc: i.useMemo(
                    () => (null != t ? (0, a.sv)(m, g, t, { canAnimate: h, size: c }) : void 0),
                    [m, g, t, h, c],
                ),
                isAvatarAnimating: h,
                eventHandlers: { onMouseEnter: A, onMouseLeave: f },
            };
        },
    },
);
