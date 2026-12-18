var n = r(734057),
    a = r(576705),
    i = r(652215);
function o(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.A;
    return (
        (e.type === i.rbe.GUILD_TEXT || e.type === i.rbe.GUILD_ANNOUNCEMENT || e.type === i.rbe.GUILD_FORUM) &&
        t.can(i.xBc.VIEW_CHANNEL, e) &&
        t.can(i.xBc.SEND_MESSAGES, e)
    );
}
r.d(
    t,
    {},
    {
        C: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : n.A,
                r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : a.A;
            return t.getChannelIds(e).flatMap((e) => {
                let n = t.getChannel(e);
                return null != n && o(n, r) ? [n] : [];
            });
        },
        W: o,
    },
);
