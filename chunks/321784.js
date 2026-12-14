(n.d(t, { Qp: () => d, IY: () => _, VK: () => u, s8: () => c }), n(321073));
var i = n(181079),
    r = n(774452),
    a = n(349828),
    s = n(652215);
let l = [
        {
            id: n(901123).YY,
            aliases: ["373"],
            stores: [i.A],
            getGuildRecord: () => a._z,
            containsChannel: (e) => i.A.isChannelOrParentFavorited(e),
            getSearchContext: function (e) {
                if (null == e) return null;
                if (e.isPrivate()) return { type: s.I4_.CHANNEL, channelId: e.id };
                let t = e.getGuildId();
                return null == t ? null : { type: s.I4_.GUILD_CHANNEL, guildId: t, channelId: e.id };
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
        },
    ],
    o = new Map();
for (let e of l) for (let t of (o.set(e.id, e), e.aliases ?? [])) o.set(t, e);
function d(e) {
    if (null != e) return o.get(e);
}
function c(e) {
    return null != d(e);
}
function u() {
    return l;
}
function _() {
    return Array.from(new Set(l.flatMap((e) => e.stores)));
}
