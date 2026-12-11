var i = n(582128),
    r = n(855986),
    a = n(714114),
    s = n(87664),
    l = n(616356),
    o = n(46653),
    d = n(734057),
    c = n(24898),
    u = n(576705),
    _ = n(290863),
    E = n(994500),
    A = n(894768),
    f = n(977997),
    h = n(851767),
    I = n(343129),
    p = n(489379),
    m = n(818348),
    g = n(731854);
let T = Object.freeze([]),
    S = {
        ApplicationStreamingStore: l.A,
        MediaEngineStore: c.Ay,
        PresenceStore: _.A,
        RelationshipStore: E.A,
        SelfPresenceStore: A.A,
        UserProfileStore: h.A,
    },
    N = { ChannelStore: d.A, PermissionStore: u.A, PresenceStore: _.A, VoiceStateStore: f.A },
    C = { ...S, ...N },
    O = Object.freeze({ voiceActivity: void 0, voiceChannel: void 0, voiceState: void 0 });
function R(e) {
    let { userId: t, currentUserId: n, guildId: i } = e,
        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : S,
        a = null != t ? r.PresenceStore.getActivities(t) : T,
        l = (function (e) {
            let { userId: t, currentUserId: n, guildId: i } = e,
                r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : S;
            return null == t
                ? m.cl.OFFLINE
                : t === n
                  ? r.SelfPresenceStore.getStatus()
                  : r.PresenceStore.getStatus(t, i);
        })({ userId: t, currentUserId: n, guildId: i }, r);
    return {
        activities: a,
        isOffline: l === m.cl.OFFLINE || l === m.cl.INVISIBLE,
        isPrivate: null != t && r.UserProfileStore.getUserProfile(t)?.private === !0,
        stream: r.MediaEngineStore.supports(g.O5.VIDEO)
            ? (0, s.M)(t, [r.ApplicationStreamingStore, r.RelationshipStore])
            : null,
    };
}
function y(e) {
    let { userId: t, guildId: n } = e,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : N,
        r = (0, a.t$)({ userId: t, guildId: n }, i);
    return null == r.voiceChannel
        ? O
        : {
              ...r,
              voiceActivity: (function (e, t) {
                  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : N;
                  if (null != e && null != t)
                      return (
                          n.PresenceStore.findActivity(e, (i) =>
                              (0, p.c)({
                                  activity: i,
                                  voiceChannelId: t,
                                  voiceStateForSession: n.VoiceStateStore.getVoiceStateForSession(e, i.session_id),
                              }),
                          ) ?? void 0
                      );
              })(t, r.voiceChannel.id, i),
          };
}
function L(e, t) {
    let { activities: n, isOffline: i, isPrivate: r, stream: a } = e,
        { voiceActivity: s, voiceChannel: l, voiceState: o } = t,
        d = (0, I.U)(n);
    return {
        cards: i ? [] : (0, I.I)({ stream: a, live: d, voiceChannel: l, voiceActivity: s, isPrivate: r }),
        isOffline: i,
        isPrivate: r,
        live: d,
        stream: a,
        voiceActivity: s,
        voiceChannel: l,
        voiceState: o,
    };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { userId: t, currentUserId: n, guildId: a } = e,
                s = (0, r.bG)([o.default], () => n ?? o.default.getId()),
                I = (0, r.cf)(
                    [l.A, c.Ay, _.A, E.A, A.A, h.A],
                    () =>
                        R(
                            { userId: t, currentUserId: s, guildId: a },
                            {
                                ApplicationStreamingStore: l.A,
                                MediaEngineStore: c.Ay,
                                PresenceStore: _.A,
                                RelationshipStore: E.A,
                                SelfPresenceStore: A.A,
                                UserProfileStore: h.A,
                            },
                        ),
                    [s, a, t],
                ),
                p = (0, r.cf)(
                    [d.A, u.A, _.A, f.A],
                    () =>
                        y(
                            { userId: t, guildId: a },
                            { ChannelStore: d.A, PermissionStore: u.A, PresenceStore: _.A, VoiceStateStore: f.A },
                        ),
                    [a, t],
                );
            return i.useMemo(() => L(I, p), [I, p]);
        },
        G: function (e) {
            let { userId: t, currentUserId: n, guildId: i } = e,
                r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : C;
            return L(
                R({ userId: t, currentUserId: n ?? o.default.getId(), guildId: i }, r),
                y({ userId: t, guildId: i }, r),
            );
        },
    },
);
