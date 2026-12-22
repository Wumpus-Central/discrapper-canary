n.d(t, { q: () => c });
var i = n(485845),
    r = n(149468),
    a = n(610056),
    s = n(327891),
    l = n(627363),
    o = n(587895),
    d = n(204776),
    u = n(652215);
async function c(e) {
    let { applicationId: t, channel: n, commandIntegrationTypes: c, appLauncherContext: _ } = e;
    if (!(0, d.Rx)({ applicationId: t, channel: n, commandIntegrationTypes: c }))
        return Promise.resolve({ isAuthorized: !0 });
    let E = o.A.getApplication(t);
    if (null == E) {
        let e = await (0, l.TA)(t);
        E = s.Ay.createFromServer(e);
    }
    let f = i.b.USER_INSTALL,
        A = E?.integrationTypesConfig?.[f]?.oauth2InstallParams?.scopes;
    return (
        null != _ &&
            (0, r.zV)(u.HAw.APP_LAUNCHER_OAUTH2_AUTHORIZE_OPENED, {
                application_id: t,
                location: _.location,
                section_name: _.sectionName,
                source: _.entrypoint,
            }),
        new Promise((e) => {
            (0, a.openOAuth2Modal)(
                {
                    clientId: t,
                    integrationType: f,
                    scopes: A,
                    callback: (n) => {
                        let { location: i } = n;
                        null != i
                            ? (null != _ &&
                                  (0, r.zV)(u.HAw.APP_LAUNCHER_OAUTH2_AUTHORIZE_SUCCEEDED, {
                                      application_id: t,
                                      location: _.location,
                                      section_name: _.sectionName,
                                      source: _.entrypoint,
                                  }),
                              e({ isAuthorized: !0 }))
                            : e({ isAuthorized: !1 });
                    },
                },
                () => {
                    e({ isAuthorized: !1 });
                },
            );
        })
    );
}
