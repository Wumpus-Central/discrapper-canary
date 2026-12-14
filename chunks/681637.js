var i = n(607399),
    r = n(559201),
    a = n(439372),
    s = n(831617),
    l = n(321784),
    o = n(71393),
    d = n(576705),
    c = n(967198),
    u = n(533993),
    _ = n(645619),
    E = n(363487),
    A = n(342220);
class f extends a.A {
    handleSelectedGuildChange() {
        let e = c.A.getGuildId();
        if (null == e || (0, l.s8)(e)) return;
        let t = o.A.getGuild(e);
        if (null != t) {
            if ((s.x1.trackExposure({ guildId: t.id, location: "GuildPowerupsManager" }), !(0, E.G)(d.A, t))) {
                let e = (0, A.X)(),
                    t = i.Fr && (0, A.X)();
                if (!(i.Fr ? t : e)) return;
            }
            (_.A.shouldFetchCatalogForGuild(e) && (0, u.AK)(e), _.A.shouldFetchPowerupsForGuild(e) && (0, u.Xd)(e));
        }
    }
    handleEntitlementUpdate(e) {
        let { guildId: t } = e;
        this.refreshGuildPowerups(t);
    }
    handleAppliedBoostUpdate(e) {
        let { guildId: t } = e;
        this.refreshGuildPowerups(t);
    }
    refreshGuildPowerups(e) {
        !0 === (0, E.G)(d.A, o.A.getGuild(e)) && ((0, u.Xd)(e), (0, r.VU)(e, { includeEnded: !0 }));
    }
    stores = new Map().set(c.A, this.handleSelectedGuildChange);
    actions = {
        GUILD_POWERUP_ENTITLEMENTS_CREATE: this.handleEntitlementUpdate.bind(this),
        GUILD_POWERUP_ENTITLEMENTS_DELETE: this.handleEntitlementUpdate.bind(this),
        GUILD_APPLIED_BOOSTS_UPDATE: this.handleAppliedBoostUpdate.bind(this),
    };
}
let h = new f();
n.d(t, {}, { A: h });
