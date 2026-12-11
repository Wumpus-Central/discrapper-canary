var i = n(582128),
    r = n(855986),
    a = n(778712),
    s = n(562819),
    l = n(377673),
    o = n(287809),
    d = n(62199);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    userId: t,
                    guildId: n,
                    size: c,
                    showPending: u = !1,
                    animateOnHover: _ = !1,
                    avatarOverride: E,
                    avatarDecorationOverride: A,
                } = e,
                f = (0, r.bG)([o.default], () => o.default.getUser(t)),
                {
                    avatarSrc: h,
                    isAvatarAnimating: I,
                    eventHandlers: p,
                } = (0, d.A)({
                    user: f,
                    guildId: n,
                    size: (0, a.FT)(c),
                    showPending: u,
                    animateOnHover: _,
                    avatarOverride: E,
                }),
                {
                    avatarPlaceholderSrc: m,
                    avatarDecorationSrc: g,
                    eventHandlers: T,
                } = (0, l.A)({
                    user: f,
                    guildId: n,
                    avatarDecorationOverride: A,
                    size: (0, s.Te)(c),
                    onlyAnimateOnHoverOrFocus: _,
                });
            return {
                avatarPlaceholderSrc: m,
                avatarDecorationSrc: g,
                avatarSrc: h,
                isAnimating: I,
                eventHandlers: {
                    onMouseEnter: i.useCallback(() => {
                        (p.onMouseEnter(), T.onMouseEnter());
                    }, [p, T]),
                    onMouseLeave: i.useCallback(() => {
                        (p.onMouseLeave(), T.onMouseLeave());
                    }, [p, T]),
                },
            };
        },
    },
);
