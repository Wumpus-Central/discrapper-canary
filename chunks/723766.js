n.d(t, { A: () => E });
var i = n(991690),
    l = n(91242),
    s = n(284468),
    r = n(976860),
    a = n(309010),
    o = n(648787),
    d = n(431725),
    c = n(734057),
    u = n(808728),
    h = n(576705),
    g = n(652215);
function m(e) {
    return e.isPrivate() || h.A.can(g.xBc.VIEW_CHANNEL, e);
}
function p(e, t, n, i, l) {
    if (null == e || e === t) return null;
    let s = c.A.getChannel(e);
    return null != s &&
        (null != i ? i.channels.containsChannel(s) : s.guild_id === n) &&
        (l || s.type !== g.rbe.GUILD_APP) &&
        m(s)
        ? s
        : null;
}
function A(e, t, n) {
    let i = p(a.Ay.getLastSelectedChannelId(t), e.id, t, n, !1);
    if (null != i) return i.id;
    let l = p(a.Ay.getMostRecentSelectedTextChannelId(t), e.id, t, n, !1);
    if (null != l) return l.id;
    let s = u.A.getSelectableChannels(t),
        r = s.find((t) => {
            let { channel: n } = t;
            return n.id !== e.id && n.type !== g.rbe.GUILD_APP && m(n);
        });
    if (null != r) return r.channel.id;
    let o = s.find((t) => {
        let { channel: n } = t;
        return n.id !== e.id && m(n);
    });
    return o?.channel.id ?? null;
}
var C = n(41234),
    f = n(165610);
function E(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = (function (e, t) {
            if (null != t) return t;
            let n = { type: i.U.APP_CHANNEL, channelId: e.id, guildId: e.guild_id ?? void 0 },
                s = l.A.getFramesForSurface(n)[0];
            return null != s ? s.id : null != e.application_id ? (0, f.VA)(e.application_id, n) : null;
        })(e, t.frameId),
        c = !0 === t.exit || a.Ay.getChannelId() === e.id;
    if ((null != n && (c && (0, C.YO)(n), (0, s.A)(n)), !c)) return;
    let u = (function (e) {
        let t = (0, d.j0)(e);
        if (null == t) return { guildId: null, channelId: null };
        let n = (0, o.Qp)(t),
            i = A(e, t, n);
        if (null != i) return { guildId: t, channelId: i };
        if (null != n && null != e.guild_id && e.guild_id !== t) {
            let t = A(e, e.guild_id, void 0);
            if (null != t) return { guildId: e.guild_id, channelId: t };
        }
        return { guildId: null, channelId: null };
    })(e);
    null != u.guildId && null != u.channelId ? (0, r.uh)(u.guildId, u.channelId) : (0, r.pX)(g.BVt.ME);
}
