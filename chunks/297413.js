var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(855986),
    l = n(866665),
    o = n(709066),
    d = n(824994),
    u = n(922301),
    c = n(16371),
    _ = n(534400),
    E = n(270574),
    f = n(351906),
    A = n(427262),
    h = n(146587),
    I = n(386151);
function p(e) {
    let { user: t } = e;
    return (0, i.jsx)(_.Ay, {
        primaryGuild: t.primaryGuild,
        userId: t.id,
        inline: !1,
        disableGuildProfile: !0,
        className: I.Mp,
    });
}
function m(e) {
    let {
            primary: t,
            secondary: n,
            guildTag: r,
            botType: s,
            botVerified: u,
            discriminatorClass: _,
            className: E,
            usernameClass: f,
            botClass: A,
            showStreamerModeTooltip: p,
            displayNameStyles: m,
            displayNameStylesType: g,
        } = e,
        T = (0, d.W)({ location: "DiscordTag" }),
        S = (0, i.jsx)("span", {
            className: a()(I.__invalid_username, f),
            children: null != m ? (0, i.jsx)(c.A, { userName: t, displayNameStyles: m, effectDisplayType: g }) : t,
        });
    return (0, i.jsxs)("div", {
        className: a()(I.pq, { [I.e8]: T && null != m }, E),
        children: [
            p ? (0, i.jsx)(l.m, { text: h.intl.string(h.t.Br1ls3), children: S }) : S,
            r,
            null != n ? (0, i.jsx)("span", { className: a()(I.ok, _), children: n }) : void 0,
            null != s && (0, i.jsx)(o.A, { type: s, className: a()(I.ok, A), verified: u }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    user: t,
                    nick: n,
                    forceUsername: r,
                    showGuildTag: a = !1,
                    showAccountIdentifier: l,
                    overrideDiscriminator: o,
                    hideBotTag: d = !1,
                    hideDiscriminator: c = !1,
                    displayNameStylesType: _ = u.G.PLAIN,
                    ...h
                } = e,
                I = (0, s.bG)([f.A], () => f.A.hidePersonalInformation),
                g = I || c || t.isNonUserBot(),
                T = t.toString(),
                S = d ? null : t.isSystemUser() ? E.v.SYSTEM_DM : t.bot ? E.v.BOT : null,
                N = t.isVerifiedBot(),
                C = A.Ay.getName(t),
                O = r ? T : (n ?? C),
                R = t.hasUniqueUsername(),
                y = a ? (0, i.jsx)(p, { user: t }) : null;
            if (R || O !== T) {
                let e = O === T && R && r ? A.Ay.getUserTag(t) : O,
                    n = l && e !== `@${T}` ? A.Ay.getUserTag(t) : void 0;
                return (0, i.jsx)(m, {
                    primary: e,
                    secondary: n,
                    guildTag: y,
                    botType: S,
                    botVerified: N,
                    showStreamerModeTooltip: I && A.Ay.isNameConcealed(e),
                    displayNameStyles: O !== T ? t.displayNameStyles : null,
                    displayNameStylesType: _,
                    ...h,
                });
            }
            return (0, i.jsx)(E.A, {
                name: O,
                guildTag: y,
                botType: S,
                botVerified: N,
                discriminator: g || O !== T ? null : (o ?? t.discriminator),
                ...h,
            });
        },
    },
);
