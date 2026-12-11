var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(778712),
    l = n(265872),
    o = n(335180),
    d = n(287809),
    c = n(365958),
    u = n(589022),
    _ = n(518477),
    E = n(818348);
let A = (0, s.FT)(s._3.SIZE_80),
    f = { onMouseDown: E.tE, onClick: E.tE, onKeyDown: E.tE, "aria-controls": void 0, "aria-expanded": !1 },
    h = { isShown: !1, position: void 0 };
function I(e) {
    let {
            children: t,
            user: n,
            currentUser: a,
            guildId: s,
            channelId: d,
            messageId: E,
            roleId: f,
            disableUserProfileLink: h,
            newAnalyticsLocations: I,
            appContext: p,
            avatarUrl: m,
            preload: g,
            renderPopout: T,
            onRequestOpen: S,
            onRequestClose: N,
            onClosePopout: C,
            shouldShow: O,
            shouldPreload: R = !0,
            ignoreModalClicks: y = !0,
            ...L
        } = e,
        b = r.useRef(void 0),
        D = r.useCallback(
            () =>
                null != g
                    ? g()
                    : (0, c.A)(n.id, m ?? n.getAvatarURL(s, A), {
                          type: "popout",
                          withMutualGuilds: n.id !== a.id,
                          withMutualFriends: !n.bot && n.id !== a.id,
                          guildId: s,
                          channelId: d,
                      }),
            [g, a, n, m, s, d],
        ),
        v = r.useCallback(
            (e) =>
                ((b.current = Date.now()), null != T)
                    ? T(e, b.current)
                    : (0, i.jsx)(u.A, {
                          ...e,
                          user: n,
                          currentUser: a,
                          guildId: s,
                          channelId: d,
                          roleId: f,
                          messageId: E,
                          disableUserProfileLink: h,
                          newAnalyticsLocations: I,
                          appContext: p,
                          openedAt: b.current,
                          closePopout: () => {
                              (e.closePopout(), C?.());
                          },
                      }),
            [n, a, T, s, d, f, E, h, I, p, C],
        );
    return (0, i.jsx)(l.Y, {
        popoutKey: _.KM,
        shouldShow: O,
        preload: R ? D : void 0,
        loadingComponent: (0, o.Zm)(),
        renderPopout: v,
        onRequestOpen: S,
        onRequestClose: N,
        ignoreModalClicks: y,
        ...L,
        children: t,
    });
}
let p = r.memo(function (e) {
    let { children: t, userId: n, user: r, ...s } = e,
        l = (0, a.bG)([d.default], () => d.default.getCurrentUser()),
        o = (0, a.bG)([d.default], () => r ?? d.default.getUser(n));
    return null == o || null == l ? t(f, h) : (0, i.jsx)(I, { ...s, user: o, currentUser: l, children: t });
});
n.d(t, {}, { A: p, S: A });
