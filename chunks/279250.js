n(321073);
var i,
    r = n(855986),
    a = n(323073),
    s = n(597306),
    l = n(890615),
    o = n(643501),
    d = n(95701);
n(808728);
var u = n(71393),
    c = n(576705),
    _ = n(977997),
    E = n(147036),
    f = n(652215),
    A =
        (((i = {})[(i.REMOTE_MODE = 0)] = "REMOTE_MODE"),
        (i[(i.CHANNEL_FULL = 1)] = "CHANNEL_FULL"),
        (i[(i.NO_PERMISSION = 2)] = "NO_PERMISSION"),
        (i[(i.AGE_RESTRICTED = 3)] = "AGE_RESTRICTED"),
        i);
function h(e, t, n, i, r) {
    let o;
    if (null == e) return [!1, 2];
    let u = t.isInChannel(e.id),
        c = e instanceof d.YB && (0, E.Pd)(e, t, n),
        _ = (0, l.A)(e, i),
        f = null != r.getAwaitingRemoteSessionInfo() || null != r.getRemoteSessionId(),
        A = (0, s.r)() && (0, a.UK)(e.id);
    return (
        f ? (o = 0) : A ? (o = 3) : _ || u ? c && !u && (o = 1) : (o = 2),
        [!__OVERLAY__ && !f && !A && (u || (_ && !c)), o]
    );
}
n.d(
    t,
    {},
    {
        OT: A,
        eo: h,
        vz: function (e, t, n) {
            let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
            if (e.isPrivate()) return !0;
            let r = t.getGuild(e.getGuildId()),
                a = r?.maxStageVideoChannelUsers ?? 0;
            return (
                (!e.isGuildStageVoice() || !(a <= 0)) &&
                (!i || !!(0, l.A)(e, n)) &&
                !!n.can(f.xBc.STREAM, e) &&
                null != r &&
                r.afkChannelId !== e.id
            );
        },
        zP: function (e) {
            return (0, r.yK)([_.A, u.A, c.A, o.default], () => h(e, _.A, u.A, c.A, o.default));
        },
    },
);
