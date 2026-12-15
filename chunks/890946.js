n.d(t, { q: () => N });
var i = n(855986),
    r = n(73153),
    a = n(260498),
    s = n(313537),
    l = n(746080);
let o = new Map();
class d extends i.Ay.Store {
    static displayName = "ConjureServerProjectRouteStore";
    initialize() {
        this.waitFor(a.Ay);
    }
    getReturnProjectId(e) {
        let t = o.get(e);
        return null == t ? null : (0, s.fL)(a.Ay.getProject(t)) === e ? t : null;
    }
}
let c = new d(r.h, {
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n, messageId: i } = e;
        return (
            null != t && (n === l.VV.CONJURE_PROJECT && null != i ? o.get(t) !== i && (o.set(t, i), !0) : o.delete(t))
        );
    },
    LOGOUT: function () {
        o = new Map();
    },
});
var u = n(246338),
    _ = n(713125),
    E = n(473529),
    A = n(313627),
    f = n(648787),
    h = n(871123),
    I = n(734057),
    p = n(808728),
    m = n(71393),
    g = n(309010);
n(645959);
var T = n(652215);
let S = l.VV.CONJURE;
function N(e) {
    if (e === T.GAA) return [null, null];
    let t = g.Ay.getChannelId(e),
        n = p.A.getDefaultChannel(e)?.id ?? void 0;
    if ((t === l.VV.GUILD_ONBOARDING && !_.Ay.shouldShowOnboarding(e)) || (t === l.VV.GUILD_HOME && !(0, E.K)(e)))
        return [n, null];
    if (t === l.VV.GUILD_SPACE)
        return (0, A.tT)(m.A.getGuild(e), "getChannelIdForGuildTransition") ? [t, null] : [n, null];
    if (t === l.VV.GAME_SHOP && (0, h.Ye)(e)) return [t, null];
    if (t === l.VV.CONJURE || t === l.VV.CONJURE_PROJECT) {
        var i;
        let r;
        if (((i = e), !(null != (r = m.A.getGuild(i)) && (0, u.N)(r, "getChannelIdForGuildTransition"))))
            return [n, null];
        let a = t === l.VV.CONJURE_PROJECT ? c.getReturnProjectId(e) : null;
        return null != a ? [l.VV.CONJURE_PROJECT, a] : [S, null];
    }
    let r = I.A.getChannel(t);
    if (null == r) return [n, null];
    let a = (0, f.Qp)(e);
    return null == a || a.channels.containsChannel(r) ? [t, null] : [n, null];
}
