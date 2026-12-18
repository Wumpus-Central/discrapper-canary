var i = n(830845),
    r = n(463347),
    a = n(334465),
    s = n(652215),
    l = n(746080);
n(901123);
var o = n(146587),
    d = n(817784),
    u = n(629592),
    c = n(687718),
    _ = n(556406);
let E = s.BVt.CHANNEL(r.pv.guildId(), r.pv.channelId(), ":messageId?"),
    f = s.BVt.CHANNEL(r.pv.guildId()),
    A = s.BVt.CHANNEL(r.pv.guildId(), ":page"),
    h = [
        { page: "friends", path: s.BVt.FRIENDS, exact: !0 },
        { page: "collectibles_shop", path: s.BVt.COLLECTIBLES_SHOP },
        { page: "quests", path: s.BVt.QUEST_HOME },
        { page: "nitro", path: s.BVt.APPLICATION_STORE },
        { page: "discover", path: s.BVt.GLOBAL_DISCOVERY },
        { page: "discover", path: s.BVt.GUILD_DISCOVERY },
        { page: "message_requests", path: s.BVt.MESSAGE_REQUESTS },
        { page: "icymi", path: s.BVt.ICYMI },
        { page: "library", path: s.BVt.APPLICATION_LIBRARY },
        { page: "family_center", path: s.BVt.FAMILY_CENTER },
        { page: "my_projects", path: s.BVt.CONJURE },
        { page: "notifications", path: s.BVt.CHANNEL("@inbox"), exact: !0 },
    ],
    I = {
        friends: () => o.intl.string(o.t.TdEu5X),
        collectibles_shop: () => o.intl.string(o.t.pWG4ze),
        quests: () => o.intl.string(o.t.JALI2K),
        nitro: () => o.intl.string(o.t.Ipxkog),
        discover: () => o.intl.string(o.t["4nEZLk"]),
        message_requests: () => o.intl.string(o.t.e7GWjQ),
        icymi: () => o.intl.string(o.t["jnXV/V"]),
        library: () => o.intl.string(o.t.cw57ar),
        family_center: () => o.intl.string(c.default.RZqaJn),
        my_projects: () => o.intl.string(d.default.uk6jhJ),
        notifications: () => o.intl.string(o.t.HcoRu0),
        [l.VV.CONJURE]: () => o.intl.string(d.default.uk6jhJ),
        [l.VV.CONJURE_PROJECT]: () => o.intl.string(d.default.uk6jhJ),
        [l.VV.ROLE_SUBSCRIPTIONS]: () => o.intl.string(o.t["KzCF/6"]),
        [l.VV.GAME_SHOP]: () => o.intl.string(o.t.vyaWs7),
        [l.VV.GUILD_SHOP]: () => o.intl.string(o.t.al5EXL),
        [l.VV.MEMBER_APPLICATIONS]: () => o.intl.string(o.t.oclz3Z),
        [l.VV.MEMBER_SAFETY]: () => o.intl.string(o.t.oclz3Z),
        [l.VV.GUILD_HOME]: () => o.intl.string(o.t.VbpLyU),
        [l.VV.CHANNEL_BROWSER]: () => o.intl.string(o.t.et6wav),
        [l.VV.CUSTOMIZE_COMMUNITY]: () => o.intl.string(o.t.h9mGOP),
        [l.VV.GUILD_BOOSTS]: () => o.intl.string(_.default.yv3DJJ),
        [l.VV.GAME_SERVERS]: () => o.intl.string(u.default.vCzwM7),
        [l.VV.GUILD_OFFICIAL_MESSAGES]: () => o.intl.string(o.t.xHEzFh),
        [l.VV.GUILD_SPACE]: () => o.intl.string(o.t["04IVMq"]),
    };
function p(e) {
    let { pathname: t = "" } = (0, i.Rr)(e),
        n = (0, a.B)(t, { path: A });
    if (null != n && (0, l.jq)(n.params.page)) return { page: n.params.page, guildId: n.params.guildId };
    let r = h.find((e) => {
        let { path: n, exact: i } = e;
        return !0 === i ? t === n : t === n || t.startsWith(`${n}/`);
    });
    return { page: r?.page ?? "other", guildId: null };
}
function m(e) {
    let { pathname: t, search: n = "", hash: i = "" } = e;
    if (t === s.BVt.APP || t.startsWith(`${s.BVt.APP}/`)) return null;
    let r = `${t}${n}${i}`,
        { page: l } = p(r);
    return "other" === l && null != (0, a.B)(t, { path: f })
        ? null
        : { kind: "route", routePath: r, routeLabel: I[l]?.() ?? o.intl.string(o.t["/7xJCF"]) };
}
n.d(
    t,
    {},
    {
        C2: function () {
            return { kind: "route", routePath: s.BVt.FRIENDS, routeLabel: o.intl.string(o.t.TdEu5X) };
        },
        Pp: function (e, t) {
            return "route" === e.kind
                ? "route" === t.kind && e.routePath === t.routePath
                : "channel" === t.kind && e.channelId === t.channelId;
        },
        aZ: p,
        dR: function (e) {
            let { pathname: t, search: n, hash: r } = (0, i.Rr)(e),
                o = m({ pathname: t, search: n, hash: r });
            if (null != o) return o;
            let d = (0, a.B)(t, { path: E, exact: !0 });
            if (null == d || (0, l.jq)(d.params.channelId)) return null;
            let { guildId: u, channelId: c } = d.params;
            return { kind: "channel", channelId: c, guildId: u === s.ME ? null : u };
        },
        nd: function (e) {
            let { page: t } = p(e);
            switch (t) {
                case "friends":
                case "quests":
                case "nitro":
                    return t;
                case "collectibles_shop":
                    return "shop";
                case l.VV.CONJURE:
                    return "conjure";
                default:
                    return "other";
            }
        },
        rv: m,
    },
);
