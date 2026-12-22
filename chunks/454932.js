var i = n(855986),
    r = n(587895),
    a = n(994500),
    s = n(427262),
    l = n(420825),
    o = n(146587);
n.d(
    t,
    {},
    {
        o: function (e) {
            let { user: t, applicationId: n, isGameRelationship: d } = e,
                u = (0, i.bG)([a.A], () => a.A.getNickname(t.id)),
                c = s.Ay.useName(t),
                _ = s.Ay.useUserTag(t),
                E = (0, i.bG)([r.A], () => (null != n ? r.A.getApplication(n) : null)),
                f = (0, l.z)(t.id);
            return t.isProvisional
                ? { displayName: u ?? c, subLabel: null, application: E, applicationName: E?.name ?? null, note: null }
                : {
                      displayName: u ?? c,
                      subLabel: d ? o.intl.string(o.t["Uv/eTx"]) : _,
                      application: E,
                      applicationName: E?.name ?? null,
                      note: f,
                  };
        },
    },
);
