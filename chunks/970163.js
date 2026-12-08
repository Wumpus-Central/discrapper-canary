var i = n(613412),
    r = n(294630),
    a = n(620632),
    s = n(933681),
    l = n(46653),
    o = n(71393),
    d = n(129230),
    c = n(4274),
    u = n(499785),
    _ = n(21599),
    E = n(346542),
    A = n(555456),
    f = n(172799),
    h = n(652215);
function I(e) {
    if (null == e) return null;
    if (e.target_type === r.y.STREAM) return h.G2g.STREAM;
    if (e.target_type === r.y.EMBEDDED_APPLICATION) return h.G2g.APPLICATION;
    let t = (0, E.On)(e);
    switch (t) {
        case f.Xd.FRIEND:
            return h.G2g.FRIEND_INVITE;
        case f.Xd.GROUP_DM:
            return h.G2g.GDM_INVITE;
        case f.Xd.GUILD:
            return h.G2g.SERVER_INVITE;
        default:
            return String(t);
    }
}
let p = new Map();
function m(e, t) {
    let n = { signal: t, stop: () => t?.removeEventListener("abort", i) };
    function i() {
        (e.consumers.delete(n), n.stop(), e.started || 0 !== e.consumers.size || e.cancel());
    }
    (e.consumers.add(n), t?.addEventListener("abort", i, { once: !0 }));
}
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            let { baseCode: r, targetChannelId: E, targetMessageId: f, guildScheduledEventId: g } = (0, _.y$)(e);
            if (
                (d.default.track(h.HAw.INVITE_OPENED, { invite_code: r, invite_instance_id: n?.inviteInstanceId }),
                n?.signal?.aborted || (n?.failImmediatelyWhenRateLimited === !0 && Date.now() < (0, A.z)()))
            )
                return Promise.resolve({ invite: null, code: e, cancelled: !0 });
            let T = p.get(e);
            if (null != T) return (m(T, n?.signal), T.promise);
            let S = new AbortController(),
                N = () => {},
                C = new Promise((e) => {
                    N = e;
                }),
                O = {
                    promise: C,
                    consumers: new Set(),
                    started: !1,
                    cancel: () => {
                        (S.abort(), p.get(e) === O && p.delete(e), N({ invite: null, code: e, cancelled: !0 }));
                    },
                };
            m(O, n?.signal);
            let R = {
                    inputValue: n?.inputValue,
                    with_counts: !0,
                    with_expiration: !0,
                    guild_scheduled_event_id: g,
                    target_channel_id: E,
                    target_message_id: f,
                    with_permissions: !0,
                    with_games: !!n?.withGames || void 0,
                    with_guild_experiments: !!n?.withGuildExperiments || void 0,
                },
                y = u.A.get({
                    url: h.Rsh.INVITE(r),
                    signal: S.signal,
                    onRequestCreated: () => {
                        O.started = !0;
                    },
                    failImmediatelyWhenRateLimited: n?.failImmediatelyWhenRateLimited,
                    query: R,
                    oldFormErrors: !0,
                    trackedActionData: {
                        event: i.NetworkActionNames.INVITE_RESOLVE,
                        properties: (e) => {
                            let i = e.ok ? e.body : null,
                                a = e.body?.code === h.t02.USER_BANNED;
                            return (0, s.e0)({
                                resolved: e.ok,
                                guild_id: i?.guild?.id,
                                channel_id: i?.channel?.id,
                                channel_type: i?.channel?.type,
                                inviter_id: i?.inviter?.id,
                                code: r,
                                input_value: n?.inputValue,
                                location: t,
                                authenticated: l.default.isAuthenticated(),
                                size_total: i?.approximate_member_count,
                                size_online: i?.approximate_presence_count,
                                destination_user_id: i?.target_user?.id,
                                invite_type: I(i),
                                user_banned: a,
                                user_is_member: null != o.A.getGuild(i?.guild?.id),
                            });
                        },
                    },
                    rejectWithError: !1,
                }).then(
                    (i) => {
                        let a = i.body;
                        return (
                            null != t &&
                                d.default.track(
                                    h.HAw.INVITE_RESOLVED,
                                    {
                                        resolved: !0,
                                        guild_id: null != a.guild ? a.guild.id : null,
                                        channel_id: null != a.channel ? a.channel.id : null,
                                        channel_type: null != a.channel ? a.channel.type : null,
                                        inviter_id: a.inviter ? a.inviter.id : null,
                                        code: r,
                                        input_value: n?.inputValue,
                                        location: t,
                                        authenticated: l.default.isAuthenticated(),
                                        size_total: a.approximate_member_count,
                                        size_online: a.approximate_presence_count,
                                        destination_user_id: null != a.target_user ? a.target_user.id : null,
                                        invite_type: I(a),
                                        user_is_member: null != o.A.getGuild(a?.guild?.id),
                                        invite_instance_id: n?.inviteInstanceId ?? null,
                                    },
                                    { flush: !0 },
                                ),
                            { invite: a, code: e }
                        );
                    },
                    (i) => {
                        let s = null != i.body && i.body.code === h.t02.USER_BANNED,
                            o = (0, c.MU)(i.status),
                            u = !O.started;
                        return (
                            429 === i.status && O.started && (0, A.R)((0, a.Cp)(i.headers, i.body)),
                            null != t &&
                                d.default.track(
                                    h.HAw.INVITE_RESOLVED,
                                    {
                                        resolved: !1,
                                        code: r,
                                        input_value: n?.inputValue,
                                        location: t,
                                        authenticated: l.default.isAuthenticated(),
                                        user_banned: s,
                                        error_code: i.body?.code,
                                        error_message: i.body?.message,
                                    },
                                    { flush: !0 },
                                ),
                            { invite: null, code: e, banned: s, transient: o, status: i.status, rateLimitedLocally: u }
                        );
                    },
                );
            return (
                (O.promise = Promise.race([y, C]).finally(() => {
                    for (let t of (p.get(e) === O && p.delete(e), O.consumers)) t.stop();
                    O.consumers.clear();
                })),
                p.set(e, O),
                O.promise
            );
        },
    },
);
