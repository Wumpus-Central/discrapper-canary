n.d(t, { Ay: () => R, q8: () => N, Cz: () => C, Sm: () => O });
var i = n(51906),
    r = n(855986),
    a = n(47167),
    s = n(173912),
    l = n(734057),
    o = n(71393),
    d = n(576705),
    c = n(994500),
    u = n(287809),
    _ = n(722701),
    E = n(991690),
    f = n(366430),
    A = n(260509),
    h = n(951178),
    I = n(811587),
    p = n(693241);
function m(e, t, n) {
    let i,
        r = t.id,
        a = "guild" === e.install_scope ? e.guild_id : null;
    if (
        (null != (i = _.A.getPublishStatus(e.id)?.publishState ?? null)
            ? !(0, I.lE)(i)
            : !((e.supported_surfaces?.length ?? 0) > 0)) ||
        null == a ||
        e.application_id !== r
    )
        return null;
    let s = o.A.getGuild(a);
    if (null == s || (0, A.DG)(s)) return null;
    let l = (0, f.It)(t);
    if (e.supported_surfaces?.includes(h.q7.APP_CHANNEL) && l.has(E.U.APP_CHANNEL)) {
        let e = (0, p.A)(a, r, n.channelId)?.channelId ?? null;
        if (null != e) return { guildId: a, channelId: e };
    }
    return e.supported_surfaces?.includes(h.q7.ACTIVITY) && l.has(E.U.MAIN) ? { guildId: a, channelId: null } : null;
}
var g = n(334414),
    T = n(146587);
function S(e, t) {
    return e?.guildId === t?.guildId && e?.channelId === t?.channelId;
}
function N(e, t, n) {
    let r = m(e, t, n);
    if (null == r) return !1;
    let { guildId: a, channelId: l } = r,
        { launched: o } = (0, s.A)({
            applicationId: t.id,
            channel: null == l ? null : { guildId: a, channelId: l },
            launch: { entry: "share", sourceChannelId: n.channelId ?? void 0, sourceGuildId: n.guildId },
        });
    return ((0, i.yO)(o), !0);
}
function C(e, t, n) {
    let { guildId: i, channelId: a } = n;
    return (0, r.bG)([_.A, o.A, l.A, d.A], () => m(e, t, { guildId: i, channelId: a }), [e, t, i, a], S);
}
function O(e, t, n) {
    let i = C(e, t, n),
        s = i?.channelId ?? null,
        o = (0, r.bG)(
            [l.A, u.default, c.A],
            () => {
                if (null == s) return null;
                let e = l.A.getChannel(s);
                return null == e ? null : (0, a.m1)(e, u.default, c.A);
            },
            [s],
        );
    if (null == i) return null;
    if (null != i.channelId && null != o && "" !== o.trim()) {
        let e = o.length > 20 ? `${o.slice(0, 19)}\u{2026}` : o;
        return T.intl.formatToPlainString(g.default.nGJWhR, { channel: e });
    }
    return null == i.channelId ? T.intl.string(g.default["M+VBRg"]) : null;
}
function R(e, t, n) {
    let r = C(e, t, n);
    if (null == r) return null;
    let { channelId: a, guildId: l } = r;
    return () => {
        let { launched: e } = (0, s.A)({
            applicationId: t.id,
            channel: null == a ? null : { guildId: l, channelId: a },
            launch: { entry: "share", sourceChannelId: n.channelId ?? void 0, sourceGuildId: n.guildId },
        });
        (0, i.yO)(e);
    };
}
