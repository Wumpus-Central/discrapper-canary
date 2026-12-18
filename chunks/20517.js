var i = n(830845),
    r = n(648787),
    a = n(463347),
    s = n(334465),
    l = n(652215),
    o = n(746080);
n(901123);
var d = n(146587),
    u = n(817784),
    c = n(629592),
    _ = n(687718),
    E = n(556406);
let f = l.BVt.CHANNEL(a.pv.guildId(), a.pv.channelId(), ":messageId?"),
    A = l.BVt.CHANNEL(a.pv.guildId()),
    h = l.BVt.CHANNEL(a.pv.guildId(), ":page"),
    I = [
        { page: "friends", path: l.BVt.FRIENDS, exact: !0 },
        { page: "collectibles_shop", path: l.BVt.COLLECTIBLES_SHOP },
        { page: "quests", path: l.BVt.QUEST_HOME },
        { page: "nitro", path: l.BVt.APPLICATION_STORE },
        { page: "discover", path: l.BVt.GLOBAL_DISCOVERY },
        { page: "discover", path: l.BVt.GUILD_DISCOVERY },
        { page: "message_requests", path: l.BVt.MESSAGE_REQUESTS },
        { page: "icymi", path: l.BVt.ICYMI },
        { page: "library", path: l.BVt.APPLICATION_LIBRARY },
        { page: "family_center", path: l.BVt.FAMILY_CENTER },
        { page: "my_projects", path: l.BVt.CONJURE },
        { page: "notifications", path: l.BVt.CHANNEL("@inbox"), exact: !0 },
    ],
    p = {
        friends: () => d.intl.string(d.t.TdEu5X),
        collectibles_shop: () => d.intl.string(d.t.pWG4ze),
        quests: () => d.intl.string(d.t.JALI2K),
        nitro: () => d.intl.string(d.t.Ipxkog),
        discover: () => d.intl.string(d.t["4nEZLk"]),
        message_requests: () => d.intl.string(d.t.e7GWjQ),
        icymi: () => d.intl.string(d.t["jnXV/V"]),
        library: () => d.intl.string(d.t.cw57ar),
        family_center: () => d.intl.string(_.default.RZqaJn),
        my_projects: () => d.intl.string(u.default.uk6jhJ),
        notifications: () => d.intl.string(d.t.HcoRu0),
        [o.VV.CONJURE]: () => d.intl.string(u.default.uk6jhJ),
        [o.VV.CONJURE_PROJECT]: () => d.intl.string(u.default.uk6jhJ),
        [o.VV.ROLE_SUBSCRIPTIONS]: () => d.intl.string(d.t["KzCF/6"]),
        [o.VV.GAME_SHOP]: () => d.intl.string(d.t.vyaWs7),
        [o.VV.GUILD_SHOP]: () => d.intl.string(d.t.al5EXL),
        [o.VV.MEMBER_APPLICATIONS]: () => d.intl.string(d.t.oclz3Z),
        [o.VV.MEMBER_SAFETY]: () => d.intl.string(d.t.oclz3Z),
        [o.VV.GUILD_HOME]: () => d.intl.string(d.t.VbpLyU),
        [o.VV.CHANNEL_BROWSER]: () => d.intl.string(d.t.et6wav),
        [o.VV.CUSTOMIZE_COMMUNITY]: () => d.intl.string(d.t.h9mGOP),
        [o.VV.GUILD_BOOSTS]: () => d.intl.string(E.default.yv3DJJ),
        [o.VV.GAME_SERVERS]: () => d.intl.string(c.default.vCzwM7),
        [o.VV.GUILD_OFFICIAL_MESSAGES]: () => d.intl.string(d.t.xHEzFh),
        [o.VV.GUILD_SPACE]: () => d.intl.string(d.t["04IVMq"]),
    };
function m(e) {
    let { pathname: t = "" } = (0, i.Rr)(e),
        n = (0, s.B)(t, { path: h });
    if (null != n && (0, o.jq)(n.params.page)) return { page: n.params.page, guildId: n.params.guildId };
    let r = I.find((e) => {
        let { path: n, exact: i } = e;
        return !0 === i ? t === n : t === n || t.startsWith(`${n}/`);
    });
    return { page: r?.page ?? "other", guildId: null };
}
function g(e) {
    let { pathname: t, search: n = "", hash: i = "" } = e;
    if (t === l.BVt.APP || t.startsWith(`${l.BVt.APP}/`)) return null;
    let a = `${t}${n}${i}`,
        { page: o } = m(a);
    if ("other" === o && null != (0, s.B)(t, { path: A })) {
        let e = (0, s.B)(t, { path: A, exact: !0 }),
            n = null == e ? void 0 : (0, r.Qp)(e.params.guildId);
        return null == n || n.navigation.remembersSelection
            ? null
            : { kind: "route", routePath: a, routeLabel: n.identity.getDisplayName() };
    }
    return { kind: "route", routePath: a, routeLabel: p[o]?.() ?? d.intl.string(d.t["/7xJCF"]) };
}
n.d(
    t,
    {},
    {
        C2: function () {
            return { kind: "route", routePath: l.BVt.FRIENDS, routeLabel: d.intl.string(d.t.TdEu5X) };
        },
        Pp: function (e, t) {
            return "route" === e.kind
                ? "route" === t.kind && e.routePath === t.routePath
                : "channel" === t.kind && e.channelId === t.channelId;
        },
        aZ: m,
        dR: function (e) {
            let { pathname: t, search: n, hash: r } = (0, i.Rr)(e),
                a = g({ pathname: t, search: n, hash: r });
            if (null != a) return a;
            let d = (0, s.B)(t, { path: f, exact: !0 });
            if (null == d || (0, o.jq)(d.params.channelId)) return null;
            let { guildId: u, channelId: c } = d.params;
            return { kind: "channel", channelId: c, guildId: u === l.ME ? null : u };
        },
        nd: function (e) {
            let { page: t } = m(e);
            switch (t) {
                case "friends":
                case "quests":
                case "nitro":
                    return t;
                case "collectibles_shop":
                    return "shop";
                case o.VV.CONJURE:
                    return "conjure";
                default:
                    return "other";
            }
        },
        rv: g,
    },
);
