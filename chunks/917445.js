n.d(t, { A: () => A });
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
function A(e, t) {
    let {
        type: n,
        withMutualGuilds: u = !1,
        withMutualFriendsCount: _ = !1,
        withMutualFriends: A = !1,
        waitForRefetch: f = !0,
        guildId: h,
        channelId: I,
        joinRequestId: p,
        abortSignal: m,
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if ("" === e || c.A.isFetchingProfile(e, h)) return Promise.resolve();
    let g = c.A.getUserProfile(e),
        T = c.A.getGuildMemberProfile(e, h),
        S = null != h ? T : g,
        N = Date.now() - (S?.fetchEndedAt ?? 0) >= 6e4;
    if ((S?.fetchError?.status === 404 || S?.fetchError?.status === 429) && !N) return Promise.resolve();
    let C = c.A.getMutualGuilds(e),
        O = c.A.getMutualFriends(e),
        R = c.A.getMutualFriendsCount(e),
        L = null == h ? null == g : null == T,
        y = !L && (N || (null == C && u) || (null == O && A) || (null == R && _));
    if (!L && !y) return Promise.resolve();
    let D = null != h ? T?.profileEffect : g?.profileEffect;
    null != D && (0, s.RE)(D.skuId);
    let b = null != h ? T?.profileFrame : g?.profileFrame;
    (null != b && (0, s.RE)(b.skuId), null != t && (0, a.l0)(t));
    let v = {
            type: n,
            withMutualGuilds: u,
            withMutualFriends: A,
            withMutualFriendsCount: _,
            guildId: h,
            joinRequestId: p,
            abortSignal: m,
            connectionsRoleId:
                null == h ? void 0 : (0, l._g)({ guildMember: d.Ay.getMember(h, e), channel: o.A.getChannel(I) })?.id,
        },
        P = (0, r.eO)(e, v, E);
    return y && !f ? ((0, i.yO)(P), Promise.resolve()) : P;
}
