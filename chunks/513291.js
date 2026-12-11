(n.d(t, { BD: () => w, X8: () => G, mH: () => P, US: () => M }), n(667532));
var i = n(477900);
n(582128);
var r = n(435558),
    a = n.n(r),
    s = n(192308),
    l = n(310953),
    o = n(749884),
    d = n(366811),
    c = n(808728),
    u = n(967198),
    _ = n(711014),
    E = n(645959),
    A = n(203982),
    f = n(265422),
    h = n(652215),
    I = n(790782);
function p(e, t) {
    return [
        { resourceId: e, type: I.P.GUILD_EVENT },
        ...(e === h.ME
            ? E.A.getPrivateChannelIds()
            : (0, l.A)(e, { withVoiceChannels: t, withCurrentVoiceChannel: !0 }).map((e) => e.id)),
    ];
}
let m = a().throttle(function (e, t) {
    var r;
    let a,
        l,
        E,
        {
            channelPredicate: I = () => !0,
            guildPredicate: m = () => !0,
            guildFeaturePredicate: g = () => !1,
            ensureChatIsVisible: T = () => !1,
            withVoiceChannels: S = !1,
        } = t,
        N = d.A.getState().guildId ?? h.ME,
        C = d.A.getState().channelId,
        O =
            ((r = N),
            (a = [...((0, o.J)() ? [h.YYv] : []), h.ME, ..._.Ay.getFlattenedGuildIds()]).includes(r) || a.unshift(r),
            (l = a.indexOf(r)),
            e > 0
                ? a.slice(l).concat(a.slice(0, l), r)
                : (a.splice(l, 0, r), a.slice(l + 1).concat(a.slice(0, l + 1)))),
        R = e > 0 ? 0 : O.length - 1,
        y = p(N, S),
        L = y.indexOf(C) + e;
    for (; null != N && "" !== N;) {
        if (((E = y[L]), m(N)))
            for (; null != E && "" !== E;) {
                if ("string" == typeof E) {
                    if (I(N, E)) return (0, f.i)(N, E, !1, T(N, E));
                } else if ("object" == typeof E && g(E.resourceId, E.type))
                    return (
                        N !== u.A.getGuildId() && (0, f.i)(N, c.A.getDefaultChannel(N)?.id),
                        (0, s.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(670870),
                                n.e(684231),
                                n.e(570690),
                                n.e(886631),
                                n.e(884841),
                                n.e(998835),
                                n.e(435860),
                                n.e(694303),
                                n.e(123216),
                                n.e(592028),
                                n.e(425906),
                                n.e(182408),
                                n.e(121435),
                                n.e(317225),
                                n.e(124060),
                                n.e(146566),
                                n.e(32661),
                                n.e(696123),
                                n.e(147626),
                                n.e(459414),
                                n.e(73500),
                                n.e(632756),
                                n.e(237834),
                                n.e(858337),
                                n.e(349644),
                                n.e(901922),
                                n.e(940248),
                                n.e(256373),
                                n.e(908170),
                                n.e(752695),
                                n.e(449347),
                                n.e(853934),
                                n.e(402076),
                                n.e(469647),
                                n.e(543267),
                                n.e(798354),
                                n.e(18181),
                                n.e(675506),
                            ]).then(n.bind(n, 568036));
                            return (t) => (0, i.jsx)(e, { ...t, guildId: N });
                        })
                    );
                ((L += e), (E = y[L]));
            }
        if (((R += e), null == (N = O[R]) || "" === N)) break;
        ((y = p(N, S)), (L = e < 0 ? y.length - 1 : 0));
    }
    A._.dispatch(h.jej.SHAKE_APP, { duration: 200, intensity: 2 });
}, 50);
var g = n(181079),
    T = n(5180),
    S = n(455234),
    N = n(95701),
    C = n(734057),
    O = n(217366),
    R = n(309010),
    y = n(543465);
let L = (e, t) => {
        let n = C.A.getChannel(t);
        return (
            null != n &&
            ((0, N.Gw)(n.type) || h.kvI.GUILD_VOCAL_PRIMARY.has(n.type)
                ? O.Ay.getMentionCount(t) > 0 || R.Ay.getVoiceChannelId() === t
                : (!y.Ay.isChannelMuted(e, t) || O.Ay.getMentionCount(t) > 0) && (0, S.Y)(n))
        );
    },
    b = (e, t) =>
        t === I.P.GUILD_EVENT ? !y.Ay.isMuteScheduledEventsEnabled(e) && O.Ay.hasUnread(e, t) : O.Ay.hasUnread(e, t);
function D(e) {
    return (0, T.ai)(e) ? g.A.favoriteGuildMuted : y.Ay.isMuted(e);
}
let v = (e, t) => {
        let n = C.A.getChannel(t);
        return (
            null != n &&
            !!h.kvI.GUILD_VOCAL.has(n.type) &&
            (O.Ay.getMentionCount(t) > 0 || (R.Ay.getVoiceChannelId() === t && O.Ay.getUnreadCount(t) > 0))
        );
    },
    P = {
        binds: ["alt+shift+down"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.A.getState().guildId ?? h.ME;
            return (
                m(1, {
                    channelPredicate: L,
                    guildPredicate: (t) => t === e || !D(t),
                    guildFeaturePredicate: b,
                    ensureChatIsVisible: v,
                    withVoiceChannels: !0,
                }),
                !1
            );
        },
    },
    M = {
        binds: ["alt+shift+up"],
        comboKeysBindGlobal: !0,
        action() {
            let e = d.A.getState().guildId ?? h.ME;
            return (
                m(-1, {
                    channelPredicate: L,
                    guildPredicate: (t) => t === e || !D(t),
                    guildFeaturePredicate: b,
                    ensureChatIsVisible: v,
                    withVoiceChannels: !0,
                }),
                !1
            );
        },
    },
    U = (e, t) => O.Ay.getMentionCount(t) > 0,
    w = {
        binds: ["mod+shift+alt+down"],
        comboKeysBindGlobal: !0,
        action: () => (m(1, { channelPredicate: U, ensureChatIsVisible: v, withVoiceChannels: !0 }), !1),
    },
    G = {
        binds: ["mod+shift+alt+up"],
        comboKeysBindGlobal: !0,
        action: () => (m(-1, { channelPredicate: U, ensureChatIsVisible: v, withVoiceChannels: !0 }), !1),
    };
