var i,
    r = n(991690),
    a = n(366430),
    s = n(723702),
    l = n(170148),
    o = n(454292),
    d = n(550151),
    c = n(206589),
    u = n(125017),
    _ = n(55730),
    E = n(287613),
    A = n(874546),
    f = n(702631),
    h = n(652215),
    I = (((i = {}).CAN_JOIN = "can_join"), (i.CANNOT_JOIN = "cannot_join"), (i.JOINED = "joined"), i);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                n,
                {
                    user: i,
                    activity: I,
                    application: p,
                    channelId: m,
                    currentUser: g,
                    isContentGated: T,
                    isEmbedded: S,
                    ChannelStore: N,
                    GuildStore: C,
                    GuildMemberCountStore: O,
                    RelationshipStore: R,
                    SelectedChannelStore: y,
                    VoiceStateStore: L,
                    PermissionStore: b,
                    LocalActivityStore: D,
                    SelfPresenceStore: v,
                    EmbeddedActivitiesStore: P,
                } = e;
            if (
                (!S && null != (t = (0, o.A)(D, v, I?.application_id)) && (0, c.w)(t, I)) ||
                (S && null != (n = P.getCurrentEmbeddedActivity()) && n.applicationId === I?.application_id)
            )
                return "joined";
            if (
                null == i ||
                (S &&
                    null != p &&
                    (0, a.It)(p).has(r.U.VOICE_CHANNEL) &&
                    !(0, a.U4)(p) &&
                    !(function (e, t, n, i, r) {
                        let a = i.getVoiceStateForUser(e)?.channelId;
                        if (null == a) return !1;
                        let s = n.getChannel(a);
                        return (
                            null == s ||
                            (s.type === h.rbe.GUILD_VOICE && s.application_id === t.id && r.can(h.xBc.CONNECT, s))
                        );
                    })(i.id, p, N, L, b))
            )
                return "cannot_join";
            if (S && null != m && !(0, a.VS)(p))
                return (0, d.Ay)({
                    userId: i.id,
                    activity: I,
                    channelId: m,
                    currentUser: g,
                    application: p,
                    isContentGated: T,
                    isActivitiesEnabledForCurrentPlatform: (0, l.A)(),
                    ChannelStore: N,
                    VoiceStateStore: L,
                    PermissionStore: b,
                    GuildStore: C,
                }) === d.Gy.CAN_JOIN
                    ? "can_join"
                    : "cannot_join";
            if (
                (S && null == m && !(0, _.A)(I, h.jUm.CONTEXTLESS) && !(0, a.VS)(p)) ||
                (!S && (!(0, A.Ay)(I) || !(0, s.Ls)()))
            )
                return "cannot_join";
            let M = (0, u._)(I);
            if (!(0, E.A)(M) || (0, f.U)(M)) return "cannot_join";
            if ((0, _.A)(I, h.jUm.PARTY_PRIVACY_FRIENDS) && R.isFriend(i.id)) return "can_join";
            if ((0, _.A)(I, h.jUm.PARTY_PRIVACY_VOICE_CHANNEL)) {
                let e = N.getChannel(y.getVoiceChannelId());
                if (null == e || !L.isInChannel(e.id, i.id)) return "cannot_join";
                switch (e.type) {
                    case h.rbe.DM:
                    case h.rbe.GROUP_DM:
                        return "can_join";
                }
                let t = C.getGuild(e.getGuildId());
                if (null == t || t.features.has(h.GuildFeatures.COMMUNITY)) return "cannot_join";
                let n = O.getMemberCount(t.id);
                if (null != n && n < 100) return "can_join";
            }
            return "cannot_join";
        },
        o: I,
    },
);
