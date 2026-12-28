(n.d(t, { A: () => G }), n(321073));
var r = n(164636),
    o = n(554146),
    a = n(855986),
    i = n(945810),
    l = n(576705),
    s = n(260498),
    _ = n(951178),
    c = n(246338),
    d = n(313537);
let u = "useGuildActionRows";
var p = n(41200),
    m = n(263775),
    g = n(831617),
    h = n(589603),
    x = n(496767),
    f = n(134413),
    C = n(202776),
    v = n(701785),
    b = n(101611),
    A = n(473529),
    I = n(978165),
    y = n(960253),
    k = n(71393),
    w = n(652215),
    S = n(770666),
    T = n(508654),
    L = n(313627),
    j = n(521427),
    E = n(395504),
    D = n(363487),
    R = n(267771),
    N = n(871123),
    B = n(281405);
function G(e) {
    var t;
    let n,
        G,
        W,
        P =
            ((t = e.id),
            (n = (0, S.A)(t)),
            (G = (0, T.Ay)(t)),
            !(0, a.bG)(
                [k.A],
                () => {
                    if (null == t) return !1;
                    let e = k.A.getGuild(t);
                    return e?.features.has(w.GuildFeatures.HUB) ?? !1;
                },
                [t],
            ) &&
                (n || G.length > 0)),
        M = (0, x.W)(e.id),
        O = (0, y.vz)(e.id),
        F = (0, p.r)(e),
        Q = (0, N.jz)(e),
        q = (0, A.d)(e.id),
        U = (0, r.bG)([v.h], () => v.h.getNewMemberActions(e.id), [e.id]),
        X =
            ((W = (0, a.bG)([s.Ay], () => s.Ay.getRailProjects().some((t) => (0, d.fL)(t) === e.id && (0, _.O8)(t)), [
                e.id,
            ])),
            (0, a.bG)([l.A, i.Bt], () => (W ? (0, c.N)(e, u) : (0, c.sM)(e, u)), [e, W])),
        H = (0, I.A)(e.id),
        V = (0, b.jY)(e.id),
        K = (0, f.fw)(e.id),
        z = (0, L.Uq)(e.id, "useGuildActionRows"),
        J = !0 === (0, C.A)(e),
        Z = (0, E.jN)(e.id),
        Y = [],
        $ = e.features.has(w.GuildFeatures.HUB),
        ee = e.features.has(w.GuildFeatures.COMMUNITY),
        et = e.features.has(w.GuildFeatures.ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY),
        en = (0, D.A)(e.id),
        er = (0, R.A)(e),
        eo = (0, j.bW)(e.id, "useGuildActionRows"),
        ea = (0, g.C$)(e.id, "useGuildActionRows"),
        ei = e.features.has(w.GuildFeatures.GAME_SERVERS),
        el = (0, h.N)("useGuildActionRows"),
        [es] = (0, m.kn)(ea && el && !ei ? [o.M.EMPTY_GAME_SERVER_TAB] : [], { bypassAutoDismiss: !0 });
    return (
        $ && Y.push(B.n.GUILD_HUB_HEADER_OPTIONS),
        !V && q && H && null != U && U.length > 0
            ? Y.push(B.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR)
            : e.premiumProgressBarEnabled && er > 0 && Y.push(B.n.GUILD_PREMIUM_PROGRESS_BAR),
        !$ && q && Y.push(B.n.GUILD_HOME),
        z && Y.push(B.n.GUILD_SPACE),
        P && Y.push(B.n.GUILD_SCHEDULED_EVENTS),
        !$ && ee && (J || Z) && Y.push(B.n.CHANNELS_AND_ROLES),
        O && Y.push(B.n.GUILD_ROLE_SUBSCRIPTIONS),
        F && Y.push(B.n.GUILD_SHOP),
        Q && Y.push(B.n.GUILD_GAME_SHOP),
        ((K && (ee || et)) || (M && e.features.has(w.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL))) &&
            Y.push(B.n.GUILD_MOD_DASH_MEMBER_SAFETY),
        en && Y.push(B.n.GUILD_BOOSTS),
        eo && Y.push(B.n.GUILD_OFFICIAL_MESSAGES),
        ea && (ei ? Y.push(B.n.GAME_SERVERS) : null != es && Y.push(B.n.GAME_SERVERS_EMPTY)),
        X && Y.push(B.n.GUILD_CONJURE),
        Y
    );
}
