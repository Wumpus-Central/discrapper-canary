var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(778712),
    l = n(954040),
    o = n(335180),
    d = n(287809),
    u = n(365958),
    c = n(589022),
    _ = n(518477),
    E = n(818348);
let f = (0, s.FT)(s._3.SIZE_80),
    A = { onMouseDown: E.tE, onClick: E.tE, onKeyDown: E.tE, "aria-controls": void 0, "aria-expanded": !1 },
    h = { isShown: !1, position: void 0 };
function I(e) {
    let {
            children: t,
            user: n,
            currentUser: a,
            guildId: s,
            channelId: d,
            messageId: E,
            roleId: A,
            disableUserProfileLink: h,
            newAnalyticsLocations: I,
            appContext: p,
            avatarUrl: m,
            preload: g,
            renderPopout: T,
            renderPreviewActivity: S,
            onRequestOpen: N,
            onRequestClose: C,
            onClosePopout: O,
            shouldShow: R,
            shouldPreload: y = !0,
            ignoreModalClicks: L = !0,
            ...b
        } = e,
        D = r.useRef(void 0),
        v = r.useCallback(
            () =>
                null != g
                    ? g()
                    : (0, u.A)(n.id, m ?? n.getAvatarURL(s, f), {
                          type: "popout",
                          withMutualGuilds: n.id !== a.id,
                          withMutualFriends: !n.bot && n.id !== a.id,
                          guildId: s,
                          channelId: d,
                      }),
            [g, a, n, m, s, d],
        ),
        P = r.useCallback(
            (e) =>
                ((D.current = Date.now()), null != T)
                    ? T(e, D.current)
                    : (0, i.jsx)(c.A, {
                          ...e,
                          user: n,
                          currentUser: a,
                          guildId: s,
                          channelId: d,
                          roleId: A,
                          messageId: E,
                          disableUserProfileLink: h,
                          newAnalyticsLocations: I,
                          appContext: p,
                          openedAt: D.current,
                          renderPreviewActivity: S,
                          closePopout: () => {
                              (e.closePopout(), O?.());
                          },
                      }),
            [n, a, T, s, d, A, E, h, I, p, S, O],
        );
    return (0, i.jsx)(l.Y, {
        popoutKey: _.KM,
        shouldShow: R,
        preload: y ? v : void 0,
        loadingComponent: (0, o.Zm)(),
        renderPopout: P,
        onRequestOpen: N,
        onRequestClose: C,
        ignoreModalClicks: L,
        ...b,
        children: t,
    });
}
let p = r.memo(function (e) {
    let { children: t, userId: n, user: r, ...s } = e,
        l = (0, a.bG)([d.default], () => d.default.getCurrentUser()),
        o = (0, a.bG)([d.default], () => r ?? d.default.getUser(n));
    return null == o || null == l ? t(A, h) : (0, i.jsx)(I, { ...s, user: o, currentUser: l, children: t });
});
n.d(t, {}, { A: p, S: f });
