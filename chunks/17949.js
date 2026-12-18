var i = n(690814);
n(886707);
var r = n(652215);
let a = {
    identity: {
        id: "@cap",
        aliases: [],
        getGuildRecord: () => i.A.getModel()?.getGuildRecord(),
        getDisplayName: () => "Cap",
    },
    availability: { isAvailable: () => i.A.canAccess(), stores: [i.A] },
    navigation: {
        getEntryRoute: () => [void 0, null],
        remembersSelection: !1,
        resolveRoute: (e) => {
            let { channelId: t } = e;
            return i.A.resolveRoute(t);
        },
    },
    channels: {
        stores: [i.A],
        getChannelList: () => i.A.getChannelList(),
        containsChannel: (e) => i.A.getModel()?.containsChannel(e) ?? !1,
        getChannelRecords: () => [],
        getCategoryRecords: () => [],
        getChannelRouteGuildId: (e) => e.getGuildId(),
        getSearchContext: (e) =>
            null != e && e.isThread() && null != e.guild_id
                ? { type: r.I4_.GUILD_CHANNEL, guildId: e.guild_id, channelId: e.id }
                : null,
    },
    subscriptions: { getExtraGuildIds: () => i.A.getModel()?.getSubscriptionGuildIds() ?? [] },
};
n.d(t, {}, { w: a });
