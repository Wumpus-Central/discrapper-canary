var i = n(855986),
    r = n(138298),
    a = n(940382),
    s = n(799704);
n.d(
    t,
    {},
    {
        HP: function (e) {
            return (0, i.bG)([s.Ay], () => null != e && s.Ay.getCurrentSidebarChannelId(e) === e, [e]);
        },
        ci: function (e, t) {
            r.A.openChannelAsSidebar({ guildId: e, channelId: t, baseChannelId: t, details: { type: a.kk.CHAT } });
        },
        m: function (e) {
            r.A.closeChannelSidebar(e);
        },
    },
);
