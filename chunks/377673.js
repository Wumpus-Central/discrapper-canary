n.d(t, { A: () => E });
var i = n(582128),
    r = n(855986),
    a = n(919395),
    s = n(696451),
    l = n(486020),
    o = n(775602),
    d = n(531685),
    u = n(940622),
    c = n(601255),
    _ = n(476324);
let E = function (e) {
    let { user: t, guildId: n, size: E, avatarDecorationOverride: f, onlyAnimateOnHoverOrFocus: A = !1 } = e,
        [h, I] = i.useState(!1),
        { canAnimate: p } = ((e, t) => {
            let n = (0, r.bG)([o.Ay], () => o.Ay.useReducedMotion),
                a = (0, r.bG)([d.A], () => d.A.isFocused()),
                [s, l] = i.useState(!1),
                u = i.useRef(null);
            return (
                i.useEffect(() => {
                    null !== u.current && (clearTimeout(u.current), (u.current = null));
                    let i = a && (e || (!n && !t));
                    i && n
                        ? (u.current = window.setTimeout(() => {
                              l(!0);
                          }, 1e3))
                        : l(i);
                }, [a, e, n, t]),
                i.useEffect(
                    () => () => {
                        null !== u.current && (clearTimeout(u.current), (u.current = null));
                    },
                    [],
                ),
                { canAnimate: s }
            );
        })(h, A),
        m = (0, r.bG)([s.Ay], () => (null != n && null != t ? s.Ay.getMember(n, t.id) : null)),
        g = (0, c.A)((0, a.lw)({ userValue: t?.avatarDecoration, guildValue: m?.avatarDecoration, guildId: n })),
        T = (0, u.VU)(),
        S = i.useMemo(
            () =>
                null != T && "" !== T
                    ? T
                    : (0, l.F_)({ avatarDecoration: void 0 !== f ? f : g, canAnimate: p, size: E }),
            [T, f, g, p, E],
        );
    return {
        avatarPlaceholderSrc: _,
        avatarDecorationSrc: S,
        isAvatarDecorationAnimating: p,
        eventHandlers: { onMouseEnter: i.useCallback(() => I(!0), []), onMouseLeave: i.useCallback(() => I(!1), []) },
    };
};
