n(321073);
var i = n(582128),
    r = n(855986),
    a = n(960755),
    s = n(648787),
    l = n(95701),
    o = n(924985),
    d = n(458294),
    u = n(309010);
function c(e, t) {
    let { currentVoiceChannelId: n, selectedChannelId: i } = t,
        { withVoiceChannels: r, withCurrentVoiceChannel: a } =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        s = arguments.length > 3 ? arguments[3] : void 0,
        o = [];
    return (
        e.forEachShownChannel((e) => {
            ((0, l.tr)(e.type) || (r && (0, l.ay)(e.type)) || (a && (e.id === n || e.id === i))) && o.push(e);
        }, s),
        o
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { withVoiceChannels: t = !1, withCurrentVoiceChannel: n = !1 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                i = arguments.length > 2 ? arguments[2] : void 0,
                r = (0, s.s8)(e)
                    ? (0, s.Qp)(e)?.channels.getChannelList()
                    : a.A.getGuildWithoutChangingGuildActionRows(e).guildChannels;
            return null == r
                ? []
                : c(
                      r,
                      { currentVoiceChannelId: u.Ay.getVoiceChannelId(), selectedChannelId: u.Ay.getChannelId() },
                      { withVoiceChannels: t, withCurrentVoiceChannel: n },
                      i,
                  );
        },
        W: function (e, t, n) {
            let { withVoiceChannels: a = !1, withCurrentVoiceChannel: s = !1 } =
                    arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                l = arguments.length > 4 ? arguments[4] : void 0,
                _ = (0, r.bG)([d.default], () => d.default.getGuildChangeSentinel(e)),
                E = (0, r.bG)([o.A], () => o.A.version),
                { currentVoiceChannelId: f, selectedChannelId: A } = (0, r.cf)([u.Ay], () => ({
                    currentVoiceChannelId: u.Ay.getVoiceChannelId(),
                    selectedChannelId: u.Ay.getChannelId(),
                }));
            return (0, i.useMemo)(
                () =>
                    c(
                        t,
                        { currentVoiceChannelId: f, selectedChannelId: A },
                        { withVoiceChannels: a, withCurrentVoiceChannel: s },
                        l,
                    ).map((e) => e.id),
                [t, n, _, E],
            );
        },
    },
);
