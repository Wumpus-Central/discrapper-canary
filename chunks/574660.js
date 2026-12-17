var i = n(582128),
    l = n(855986),
    a = n(735991),
    r = n(212613),
    o = n(837057),
    s = n(310419),
    c = n(734057),
    d = n(576705),
    u = n(309010),
    m = n(967198),
    p = n(692848),
    g = n(48726),
    A = n(354287),
    I = n(652215),
    h = n(488995),
    f = n(146587);
function y(e) {
    let { isDiscoverable: t, customInstallUrl: n, installParams: i, integrationTypesConfig: r } = e,
        o = (0, g.A)(e),
        s = (0, l.bG)([m.A], () => m.A.getGuildId() ?? void 0),
        p = (0, l.bG)(
            [c.A, d.A, u.Ay],
            () => {
                let e = c.A.getChannel(u.Ay.getChannelId());
                return null != e && (e.isPrivate() || d.A.can(I.xBc.SEND_MESSAGES, e));
            },
            [],
        ),
        A = (0, a.V1)(e, s) && p;
    return {
        isDiscoverable: t,
        customInstallUrl: n,
        installParams: i,
        integrationTypesConfig: r,
        canViewApp: t || A,
        canOpenAppLauncher: A,
        isInstallable: o,
        selectedGuildId: s,
    };
}
function x(e, t) {
    let {
        canViewApp: n,
        canOpenAppLauncher: l,
        isInstallable: a,
        customInstallUrl: c,
        installParams: d,
        integrationTypesConfig: u,
        selectedGuildId: m,
    } = y(e);
    return i.useMemo(
        () =>
            n
                ? () => {
                      (t?.(), l)
                          ? (0, r.hg)(e.id)
                          : (0, o.transitionToGlobalDiscovery)({
                                tab: h.GlobalDiscoveryTab.APPS,
                                applicationId: e.id,
                                newSessionState: { entrypoint: { name: s.sW.APPLICATION_MESSAGE_EMBED } },
                            });
                  }
                : a
                  ? () => {
                        (t?.(),
                            (0, p.o)({
                                applicationId: e.id,
                                customInstallUrl: c,
                                installParams: d,
                                integrationTypesConfig: u,
                                guildId: m,
                                source: "app_message_embed",
                            }));
                    }
                  : void 0,
        [e.id, l, n, c, d, u, a, t, m],
    );
}
n.d(
    t,
    {},
    {
        F: x,
        t: function (e) {
            let { canViewApp: t, isInstallable: n } = y(e),
                l = x(e);
            return i.useMemo(
                () =>
                    t && null != l
                        ? {
                              label: f.intl.string(f.t.hvVgAZ),
                              trackingArea: A.kY.VIEW,
                              onClick() {
                                  l();
                              },
                          }
                        : n && null != l
                          ? {
                                label: f.intl.string(f.t.NgXl3C),
                                trackingArea: A.kY.ADD_APP,
                                onClick() {
                                    l();
                                },
                            }
                          : void 0,
                [t, n, l],
            );
        },
    },
);
