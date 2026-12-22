var i = n(855986),
    r = n(73153),
    a = n(891540),
    s = n(71393),
    l = n(652215);
let o = !1;
function d(e) {
    let t = s.A.getGuild(e);
    return null != t && !!t.features.has(l.GuildFeatures.HUB) && ((o = !0), !0);
}
function u() {
    return !0;
}
class c extends i.Ay.Store {
    static displayName = "HubLinkNoticeStore";
    initialize() {
        (this.waitFor(s.A, a.A), this.syncWith([a.A], u));
    }
    channelNoticePredicate(e) {
        return !!e.features.has(l.GuildFeatures.LINKED_TO_HUB) && !o;
    }
}
let _ = new c(r.h, {
    CONNECTION_OPEN: function (e) {
        for (let t of e.guilds) if (d(t.id)) return !0;
        return !1;
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        return d(t.id);
    },
});
n.d(t, {}, { A: _ });
