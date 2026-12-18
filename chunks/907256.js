n(321073);
var i = n(181079),
    r = n(774452),
    a = n(349828),
    s = n(652215),
    l = n(901123),
    o = n(146587);
let d = {
    identity: {
        id: l.YY,
        aliases: ["373"],
        getGuildRecord: () => a._z,
        getDisplayName: () => o.intl.string(o.t.wMWyci),
    },
    availability: { isAvailable: () => !0, stores: [] },
    navigation: { getEntryRoute: () => void 0, remembersSelection: !0, resolveRoute: null },
    channels: {
        stores: [i.A],
        containsChannel: (e) => i.A.isChannelOrParentFavorited(e),
        getChannelList: function () {
            return n(796637).computeFavoritesState();
        },
        getChannelRecords: function (e) {
            let t = [],
                n = i.A.getFavoriteChannels();
            for (let i in n) {
                let a = e(i);
                if (null == a) continue;
                let s = n[i];
                t.push((0, r.R)(n, s, a));
            }
            return t;
        },
        getCategoryRecords: function () {
            let e = [];
            for (let t in i.A.getFavoriteChannels()) {
                let n = i.A.getCategoryRecord(t);
                null != n && e.push(n);
            }
            return e;
        },
        getSearchContext: function (e) {
            if (null == e) return null;
            if (e.isPrivate()) return { type: s.I4_.CHANNEL, channelId: e.id };
            let t = e.getGuildId();
            return null == t ? null : { type: s.I4_.GUILD_CHANNEL, guildId: t, channelId: e.id };
        },
        getChannelRouteGuildId: () => void 0,
    },
    subscriptions: null,
};
n.d(t, {}, { V: d });
