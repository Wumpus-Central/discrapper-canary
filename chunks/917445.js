n.d(t, { A: () => f, b: () => A });
var i = n(51906),
    r = n(803306),
    a = n(654107),
    s = n(969935),
    l = n(370480),
    o = n(734057),
    d = n(696451),
    c = n(851767),
    u = n(253932),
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
                canAnimate: u.kt.getSetting(),
                size: 600,
            })),
        e?.user_profile?.banner != null &&
            (n = (0, _.z)({ id: i, banner: e.user_profile.banner, canAnimate: u.kt.getSetting(), size: 600 })),
        null == n || (new Image().src = n));
}
function A(e) {
    return (
        (e?.fetchError?.status === 404 || e?.fetchError?.status === 429) && Date.now() - (e?.fetchEndedAt ?? 0) < 6e4
    );
}
function f(e, t) {
    let {
        type: n,
        withMutualGuilds: u = !1,
        withMutualFriendsCount: _ = !1,
        withMutualFriends: f = !1,
        waitForRefetch: h = !0,
        guildId: I,
        channelId: p,
        joinRequestId: m,
        abortSignal: g,
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if ("" === e || c.A.isFetchingProfile(e, I)) return Promise.resolve(!1);
    let T = c.A.getUserProfile(e),
        S = c.A.getGuildMemberProfile(e, I),
        N = null != I ? S : T,
        C = Date.now() - (N?.fetchEndedAt ?? 0) >= 6e4;
    if (A(N)) return Promise.resolve(!1);
    let O = c.A.getMutualGuilds(e),
        R = c.A.getMutualFriends(e),
        y = c.A.getMutualFriendsCount(e),
        L = null == I ? null == T : null == S,
        b = !L && (C || (null == O && u) || (null == R && f) || (null == y && _));
    if (!L && !b) return Promise.resolve(!1);
    let D = null != I ? S?.profileEffect : T?.profileEffect;
    null != D && (0, s.RE)(D.skuId);
    let v = null != I ? S?.profileFrame : T?.profileFrame;
    (null != v && (0, s.RE)(v.skuId), null != t && (0, a.l0)(t));
    let P = {
            type: n,
            withMutualGuilds: u,
            withMutualFriends: f,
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
