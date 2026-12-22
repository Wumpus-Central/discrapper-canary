n(321073);
var i = n(73153);
function r(e, t, n) {
    i.h.dispatch({ type: "GUILD_SUBSCRIPTIONS_CHANNEL", guildId: e, channelId: t, ranges: n });
}
(n(36124),
    n.d(
        t,
        {},
        {
            Cf: function (e) {
                i.h.dispatch({ type: "GUILD_SUBSCRIPTIONS_ADD_MEMBER_UPDATES", guildId: e });
            },
            Ey: r,
            G9: function (e) {
                i.h.dispatch({ type: "GUILD_SUBSCRIPTIONS_REMOVE_MEMBER_UPDATES", guildId: e });
            },
            NE: function (e, t) {
                i.h.dispatch({ type: "GUILD_SUBSCRIPTIONS_MEMBERS_REMOVE", guildId: e, userIds: t });
            },
            NJ: function (e) {
                let { guildId: t, channelId: n, y: i, height: a, rowHeight: s } = e;
                function l(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return Math.max(0, Math.ceil(Math.ceil(e / s)) + t);
                }
                let o = [];
                function d(e) {
                    let t = e + 99;
                    return (o.push([e, t]), t + 1);
                }
                let u = l(0.5 * a),
                    c = l(i, -u),
                    _ = l(i + a, u);
                for (c > 0 && (c = Math.max(d(0), c)), c = 100 * Math.floor(c / 100); c <= _;) c = d(c);
                r(t, n, o);
            },
            un: function (e, t) {
                i.h.dispatch({ type: "GUILD_SUBSCRIPTIONS_MEMBERS_ADD", guildId: e, userIds: t });
            },
        },
    ));
