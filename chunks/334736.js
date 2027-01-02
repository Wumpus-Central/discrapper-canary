(n.d(t, { A: () => L }), n(321073));
var s = n(164636),
    l = n(554146),
    r = n(855986),
    i = n(945810),
    u = n(576705),
    a = n(260498),
    o = n(951178),
    c = n(246338),
    d = n(313537);
let f = "useGuildActionRows";
var h = n(41200),
    A = n(263775),
    m = n(831617),
    E = n(589603),
    x = n(496767),
    _ = n(134413),
    j = n(202776),
    p = n(701785),
    g = n(101611),
    I = n(473529),
    N = n(978165),
    R = n(960253),
    S = n(71393),
    b = n(652215),
    G = n(770666),
    v = n(508654),
    M = n(313627),
    y = n(521427),
    C = n(395504),
    D = n(363487),
    O = n(267771),
    U = n(871123),
    T = n(281405);
function L(e) {
    var t;
    let n,
        L,
        w,
        P =
            ((t = e.id),
            (n = (0, G.A)(t)),
            (L = (0, v.Ay)(t)),
            !(0, r.bG)(
                [S.A],
                () => {
                    if (null == t) return !1;
                    let e = S.A.getGuild(t);
                    return e?.features.has(b.GuildFeatures.HUB) ?? !1;
                },
                [t],
            ) &&
                (n || L.length > 0)),
        F = (0, x.W)(e.id),
        k = (0, R.vz)(e.id),
        B = (0, h.r)(e),
        V = (0, U.jz)(e),
        z = (0, I.d)(e.id),
        H = (0, s.bG)([p.h], () => p.h.getNewMemberActions(e.id), [e.id]),
        Y =
            ((w = (0, r.bG)([a.Ay], () => a.Ay.getRailProjects().some((t) => (0, d.fL)(t) === e.id && (0, o.O8)(t)), [
                e.id,
            ])),
            (0, r.bG)([u.A, i.Bt], () => (w ? (0, c.N)(e, f) : (0, c.sM)(e, f)), [e, w])),
        X = (0, N.A)(e.id),
        K = (0, g.jY)(e.id),
        W = (0, _.fw)(e.id),
        $ = (0, M.Uq)(e.id, "useGuildActionRows"),
        J = !0 === (0, j.A)(e),
        Q = (0, C.jN)(e.id),
        Z = [],
        q = e.features.has(b.GuildFeatures.HUB),
        ee = e.features.has(b.GuildFeatures.COMMUNITY),
        et = e.features.has(b.GuildFeatures.ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY),
        en = (0, D.A)(e.id),
        es = (0, O.A)(e),
        el = (0, y.bW)(e.id, "useGuildActionRows"),
        er = (0, m.C$)(e.id, "useGuildActionRows"),
        ei = e.features.has(b.GuildFeatures.GAME_SERVERS),
        eu = (0, E.N)("useGuildActionRows"),
        [ea] = (0, A.kn)(er && eu && !ei ? [l.M.EMPTY_GAME_SERVER_TAB] : [], { bypassAutoDismiss: !0 });
    return (
        q && Z.push(T.n.GUILD_HUB_HEADER_OPTIONS),
        !K && z && X && null != H && H.length > 0
            ? Z.push(T.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR)
            : e.premiumProgressBarEnabled && es > 0 && Z.push(T.n.GUILD_PREMIUM_PROGRESS_BAR),
        !q && z && Z.push(T.n.GUILD_HOME),
        $ && Z.push(T.n.GUILD_SPACE),
        P && Z.push(T.n.GUILD_SCHEDULED_EVENTS),
        !q && ee && (J || Q) && Z.push(T.n.CHANNELS_AND_ROLES),
        k && Z.push(T.n.GUILD_ROLE_SUBSCRIPTIONS),
        B && Z.push(T.n.GUILD_SHOP),
        V && Z.push(T.n.GUILD_GAME_SHOP),
        ((W && (ee || et)) || (F && e.features.has(b.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL))) &&
            Z.push(T.n.GUILD_MOD_DASH_MEMBER_SAFETY),
        en && Z.push(T.n.GUILD_BOOSTS),
        el && Z.push(T.n.GUILD_OFFICIAL_MESSAGES),
        er && (ei ? Z.push(T.n.GAME_SERVERS) : null != ea && Z.push(T.n.GAME_SERVERS_EMPTY)),
        Y && Z.push(T.n.GUILD_CONJURE),
        Z
    );
}
