var i = n(485845),
    r = n(991690),
    a = n(587895),
    s = n(260498),
    l = n(333807),
    o = n(734057),
    d = n(636401),
    c = n(36810),
    u = n(652215);
n.d(
    t,
    { Pc: () => l.A },
    {
        Ay: function (e) {
            let t = (0, c.Ay)(e);
            if (!(0, l.A)(t.frame.applicationId))
                throw new d.A(
                    { errorCode: u.Lw6.UNAUTHORIZED_FOR_APPLICATION },
                    "Only a Conjuring app can use this API",
                );
            return t;
        },
        OQ: function (e) {
            let t = s.Ay.findProjectByApplicationId(e);
            if (null != t) return "user" === t.install_scope;
            let n = a.A.getApplication(e);
            return (
                n?.integrationTypesConfig != null &&
                n.supportsIntegrationTypes(i.b.USER_INSTALL) &&
                !n.supportsIntegrationTypes(i.b.GUILD_INSTALL)
            );
        },
        v8: function (e, t) {
            let n = e.surface.type !== r.U.OVERLAY ? e.surface.guildId : void 0,
                i = o.A.getChannel(t);
            return null != n && null != i && i.isGuildVocal() && i.getGuildId() === n;
        },
    },
);
