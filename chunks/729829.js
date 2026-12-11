n.d(t, { u: () => g });
var i = n(582128),
    r = n(855986),
    a = n(308368),
    s = n(627363),
    l = n(616356),
    o = n(46653),
    d = n(486350),
    c = n(208284),
    u = n(435558),
    _ = n.n(u),
    E = n(734057),
    A = n(696451),
    f = n(317525),
    h = n(576705),
    I = n(488926),
    p = n(652215),
    m = n(25528);
function g(e, t) {
    var n;
    let { enabled: u } = c.A.useConfig({ guildId: t?.guild_id ?? "", location: "useRequestToStreamData" }),
        g = (0, r.bG)([o.default], () => o.default.getId()),
        T = (0, m.Ay)(e, t?.guild_id)[0],
        S = (0, r.bG)([l.A], () => null != l.A.getStreamForUser(e, t?.getGuildId())),
        N = (0, s.YY)(T?.application_id).data,
        C =
            ((n = t?.id),
            (0, r.bG)([h.A, E.A, A.Ay, f.A], () => {
                if (null == n) return !1;
                let t = E.A.getChannel(n);
                if (null == t || t.isGuildStageVoice()) return !1;
                let i = h.A.can(p.xBc.SEND_MESSAGES, t),
                    r = A.Ay.getMember(t.guild_id, e),
                    a = _().keyBy(f.A.getManyRoles(t.guild_id, r?.roles ?? []), "id"),
                    s = I.$3({ permission: p.xBc.STREAM, user: e, context: t, roles: a });
                return i && s;
            })),
        O = i.useCallback(
            (n) => {
                let { analyticsLocation: i } = n;
                null != t &&
                    (a.A.sendActivityInvite({
                        type: p.xL.STREAM_REQUEST,
                        channelId: t.id,
                        activity: T,
                        content: `<@${e}>`,
                        location: i,
                        targetUserId: e,
                    }),
                    (0, d.p)(e));
            },
            [t, T, e],
        ),
        R = g !== e && (null != T || u) && (null != N || u) && C && !S;
    return i.useMemo(() => (R ? { playingApplication: N, handleRequestToStream: O } : null), [R, N, O]);
}
