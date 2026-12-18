var t = a(152007),
    r = a(734057),
    l = a(808728),
    h = a(485389),
    i = a(385703),
    p = a(358391),
    s = a(857529);
function u(e) {
    if (null != i.A.getRememberedThread(e) || null != i.A.getThreadProject(e)) return !0;
    let n = r.A.getChannel(e);
    return null != n && (0, s.r)(n) && t.A.hasJoined(e);
}
(a(886707),
    a.d(
        n,
        {},
        {
            T: u,
            resolveCapChannelLocation: function (e, n) {
                if (!(0, h.L)()) return e;
                let a = /^\/channels\/\d+\/(\d+)(\/\d+)?\/?$/.exec(e.pathname ?? "");
                if (null == a || !0 === e.isAppStartupNavigation) return e;
                if (e.state?.channelNavigationIntent === "enter-guild") {
                    let n = a[1];
                    if (!u(n)) return e;
                    if ((0, p.V1)(n)) return { ...e, state: { ...e.state, capServerChannelId: n } };
                    let t = e.pathname.split("/")[2],
                        r = l.A.getDefaultChannel(t)?.id;
                    return { ...e, pathname: `/channels/${t}${null == r ? "" : `/${r}`}` };
                }
                return e.state?.capServerChannelId !== a[1] &&
                    u(a[1]) &&
                    (i.A.shouldOpenCapThreadsInCapArea() || "/channels/@cap" === n || n.startsWith("/channels/@cap/"))
                    ? { ...e, pathname: `/channels/@cap/${a[1]}${a[2] ?? ""}` }
                    : e;
            },
        },
    ));
