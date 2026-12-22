n.d(t, { A: () => A, b: () => f });
var i = n(51906),
    r = n(803306),
    a = n(654107),
    s = n(969935),
    l = n(370480),
    o = n(734057),
    d = n(696451),
    u = n(851767),
    c = n(253932),
    _ = n(486020);
function E(e, t) {
    let n;
    if ("u" < typeof Image) return;
    let i = e.user?.id;
    null == i ||
        "" === i ||
        (null != t &&
            e.guild_member_profile?.banner != null &&
            (n = (0, _.ns)({
                id: i,
                guildId: t,
                banner: e.guild_member_profile.banner,
                canAnimate: c.kt.getSetting(),
                size: 600,
            })),
        e?.user_profile?.banner != null &&
            (n = (0, _.z)({ id: i, banner: e.user_profile.banner, canAnimate: c.kt.getSetting(), size: 600 })),
        null == n || (new Image().src = n));
}
function f(e) {
    return (
        (e?.fetchError?.status === 404 || e?.fetchError?.status === 429) && Date.now() - (e?.fetchEndedAt ?? 0) < 6e4
    );
}
function A(e, t) {
    let {
        type: n,
        withMutualGuilds: c = !1,
        withMutualFriendsCount: _ = !1,
        withMutualFriends: A = !1,
        waitForRefetch: h = !0,
        guildId: I,
        channelId: p,
        joinRequestId: m,
        abortSignal: g,
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if ("" === e || u.A.isFetchingProfile(e, I)) return Promise.resolve(!1);
    let T = u.A.getUserProfile(e),
        S = u.A.getGuildMemberProfile(e, I),
        N = null != I ? S : T,
        C = Date.now() - (N?.fetchEndedAt ?? 0) >= 6e4;
    if (f(N)) return Promise.resolve(!1);
    let O = u.A.getMutualGuilds(e),
        R = u.A.getMutualFriends(e),
        y = u.A.getMutualFriendsCount(e),
        L = null == I ? null == T : null == S,
        b = !L && (C || (null == O && c) || (null == R && A) || (null == y && _));
    if (!L && !b) return Promise.resolve(!1);
    let D = null != I ? S?.profileEffect : T?.profileEffect;
    null != D && (0, s.RE)(D.skuId);
    let v = null != I ? S?.profileFrame : T?.profileFrame;
    (null != v && (0, s.RE)(v.skuId), null != t && (0, a.l0)(t));
    let P = {
            type: n,
            withMutualGuilds: c,
            withMutualFriends: A,
            withMutualFriendsCount: _,
            guildId: I,
            joinRequestId: m,
            abortSignal: g,
            connectionsRoleId:
                null == I ? void 0 : (0, l._g)({ guildMember: d.Ay.getMember(I, e), channel: o.A.getChannel(p) })?.id,
        },
        M = (0, r.eO)(e, P, E);
    return b && !h
        ? ((0, i.yO)(M), Promise.resolve(!0))
        : (async function (e) {
              return (await e, !0);
          })(M);
}
