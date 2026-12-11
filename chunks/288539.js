var i = n(477900),
    r = n(582128),
    a = n(607399),
    s = n(855986),
    l = n(793574),
    o = n(688810),
    d = n(9588),
    c = n(332173),
    u = n(31797),
    _ = n(342296),
    E = n(734057),
    A = n(696451),
    f = n(994500),
    h = n(287809),
    I = n(562153),
    p = n(427262);
function m(e) {
    let { userId: t, className: n, children: a } = e,
        s = r.useCallback(() => {
            (0, d.showInaccessibleLinkModal)({ kind: "user" });
        }, []),
        l = (0, u.A)({ userId: t });
    return (0, i.jsx)(c.A, { className: n, onClick: s, onContextMenu: l, children: a });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    className: t,
                    userId: n,
                    channelId: d,
                    parsedUserId: g,
                    content: T,
                    inlinePreview: S = !1,
                    viewingChannelId: N,
                } = e,
                C = r.useRef(null),
                { analyticsLocations: O } = (0, o.Ay)(l.A.USER_MENTION),
                R = (0, s.bG)([h.default], () => h.default.getUser(n)),
                y = (0, s.bG)([E.A], () => E.A.getChannel(d)),
                L = null != y ? y.getGuildId() : null,
                b = (0, u.A)({ userId: n, channelId: d, viewingChannelId: N }),
                D = S ? void 0 : b,
                v = p.Ay.useName(R),
                P = (0, s.bG)([E.A, A.Ay, f.A], () => I.Ay.getNickname(L, d, R));
            if (null == R) return (0, i.jsx)(m, { userId: g, className: t, children: T });
            function M(e) {
                return (0, i.jsx)(c.A, { ref: C, className: t, onContextMenu: D, ...e, children: `@${P ?? v}` });
            }
            return S
                ? (0, i.jsx)(o.f5, { value: O, children: M() })
                : (0, i.jsx)(o.f5, {
                      value: O,
                      children: (0, i.jsx)(_.A, {
                          targetElementRef: C,
                          user: R,
                          guildId: L ?? void 0,
                          channelId: d,
                          position: a.Fr ? "top" : "right",
                          clickTrap: !0,
                          children: (e) => M(e),
                      }),
                  });
        },
    },
);
