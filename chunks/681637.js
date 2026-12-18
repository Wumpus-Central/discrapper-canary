var i = n(607399),
    r = n(559201),
    a = n(439372),
    s = n(831617),
    l = n(648787),
    o = n(71393),
    d = n(576705),
    u = n(967198),
    c = n(533993),
    _ = n(645619),
    E = n(363487),
    f = n(342220);
class A extends a.A {
    handleSelectedGuildChange() {
        let e = u.A.getGuildId();
        if (null == e || (0, l.s8)(e)) return;
        let t = o.A.getGuild(e);
        if (null != t) {
            if ((s.x1.trackExposure({ guildId: t.id, location: "GuildPowerupsManager" }), !(0, E.G)(d.A, t))) {
                let e = (0, f.X)(),
                    t = i.Fr && (0, f.X)();
                if (!(i.Fr ? t : e)) return;
            }
            (_.A.shouldFetchCatalogForGuild(e) && (0, c.AK)(e), _.A.shouldFetchPowerupsForGuild(e) && (0, c.Xd)(e));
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
        !0 === (0, E.G)(d.A, o.A.getGuild(e)) && ((0, c.Xd)(e), (0, r.VU)(e, { includeEnded: !0 }));
    }
    stores = new Map().set(u.A, this.handleSelectedGuildChange);
    actions = {
        GUILD_POWERUP_ENTITLEMENTS_CREATE: this.handleEntitlementUpdate.bind(this),
        GUILD_POWERUP_ENTITLEMENTS_DELETE: this.handleEntitlementUpdate.bind(this),
        GUILD_APPLIED_BOOSTS_UPDATE: this.handleAppliedBoostUpdate.bind(this),
    };
}
let h = new A();
n.d(t, {}, { A: h });
