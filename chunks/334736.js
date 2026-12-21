(n.d(t, { A: () => W }), n(321073));
var r = n(164636),
    o = n(554146),
    a = n(855986),
    i = n(945810),
    l = n(576705),
    s = n(260498),
    _ = n(951178),
    c = n(246338),
    d = n(313537);
let p = "useGuildActionRows";
var u = n(41200),
    m = n(263775),
    g = n(831617),
    h = n(589603),
    x = n(496767),
    C = n(134413),
    f = n(202776),
    b = n(701785),
    v = n(101611),
    A = n(473529),
    I = n(978165),
    y = n(960253),
    k = n(71393),
    w = n(652215),
    S = n(770666),
    T = n(508654),
    L = n(313627),
    j = n(521427),
    D = n(395504),
    E = n(363487),
    R = n(267771),
    N = n(871123),
    B = n(281405);
function W(e) {
    var t;
    let n,
        W,
        G,
        M =
            ((t = e.id),
            (n = (0, S.A)(t)),
            (W = (0, T.Ay)(t)),
            !(0, a.bG)(
                [k.A],
                () => {
                    if (null == t) return !1;
                    let e = k.A.getGuild(t);
                    return e?.features.has(w.GuildFeatures.HUB) ?? !1;
                },
                [t],
            ) &&
                (n || W.length > 0)),
        P = (0, x.W)(e.id),
        F = (0, y.vz)(e.id),
        O = (0, u.r)(e),
        Q = (0, N.jz)(e),
        q = (0, A.d)(e.id),
        X = (0, r.bG)([b.h], () => b.h.getNewMemberActions(e.id), [e.id]),
        U =
            ((G = (0, a.bG)([s.Ay], () => s.Ay.getRailProjects().some((t) => (0, d.fL)(t) === e.id && (0, _.O8)(t)), [
                e.id,
            ])),
            (0, a.bG)([l.A, i.Bt], () => (G ? (0, c.N)(e, p) : (0, c.sM)(e, p)), [e, G])),
        V = (0, I.A)(e.id),
        H = (0, v.jY)(e.id),
        K = (0, C.fw)(e.id),
        z = (0, L.Uq)(e.id, "useGuildActionRows"),
        J = !0 === (0, f.A)(e),
        Z = (0, D.jN)(e.id),
        Y = [],
        $ = e.features.has(w.GuildFeatures.HUB),
        ee = e.features.has(w.GuildFeatures.COMMUNITY),
        et = e.features.has(w.GuildFeatures.ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY),
        en = (0, E.A)(e.id),
        er = (0, R.A)(e),
        eo = (0, j.bW)(e.id, "useGuildActionRows"),
        ea = (0, g.C$)(e.id, "useGuildActionRows"),
        ei = e.features.has(w.GuildFeatures.GAME_SERVERS),
        el = (0, h.N)("useGuildActionRows"),
        [es] = (0, m.kn)(ea && el && !ei ? [o.M.EMPTY_GAME_SERVER_TAB] : [], { bypassAutoDismiss: !0 });
    return (
        $ && Y.push(B.n.GUILD_HUB_HEADER_OPTIONS),
        !H && q && V && null != X && X.length > 0
            ? Y.push(B.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR)
            : e.premiumProgressBarEnabled && er > 0 && Y.push(B.n.GUILD_PREMIUM_PROGRESS_BAR),
        !$ && q && Y.push(B.n.GUILD_HOME),
        z && Y.push(B.n.GUILD_SPACE),
        M && Y.push(B.n.GUILD_SCHEDULED_EVENTS),
        !$ && ee && (J || Z) && Y.push(B.n.CHANNELS_AND_ROLES),
        F && Y.push(B.n.GUILD_ROLE_SUBSCRIPTIONS),
        O && Y.push(B.n.GUILD_SHOP),
        Q && Y.push(B.n.GUILD_GAME_SHOP),
        ((K && (ee || et)) || (P && e.features.has(w.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL))) &&
            Y.push(B.n.GUILD_MOD_DASH_MEMBER_SAFETY),
        en && Y.push(B.n.GUILD_BOOSTS),
        eo && Y.push(B.n.GUILD_OFFICIAL_MESSAGES),
        ea && (ei ? Y.push(B.n.GAME_SERVERS) : null != es && Y.push(B.n.GAME_SERVERS_EMPTY)),
        U && Y.push(B.n.GUILD_CONJURE),
        Y
    );
}
