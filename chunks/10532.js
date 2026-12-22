n.d(t, { y: () => u });
var i = n(991690),
    r = n(587895),
    a = n(625180),
    s = n(173912),
    l = n(617297),
    o = n(366430),
    d = n(165610);
function u(e) {
    let {
            applicationId: t,
            application: n = r.A.getApplication(t),
            launch: u,
            analyticsContext: c,
            preferAppChannel: _ = !1,
            channelId: E,
        } = e,
        f = (0, o.It)(n),
        A = f.has(i.U.MAIN);
    return f.has(i.U.APP_CHANNEL) && (_ || !A)
        ? (!(async function (e) {
              let { applicationId: t, channelId: n, analyticsContext: i, launch: r } = e,
                  a = (0, s.m)(t) ? await (0, l.A)(t, { preferredChannelId: n }) : null;
              (0, s.A)({ applicationId: t, channel: a, analyticsContext: i, launch: r });
          })({ applicationId: t, channelId: E, launch: u, analyticsContext: c }),
          !0)
        : !!A && (a.A.launchFrame({ applicationId: t, surface: d.sd, launch: u, analyticsContext: c }), !0);
}
