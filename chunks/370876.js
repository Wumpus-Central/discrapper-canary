var i = n(284009),
    l = n.n(i),
    s = n(435558),
    r = n.n(s),
    a = n(946116);
function o(e) {
    return r().orderBy(e, [(e) => e.approximateMemberCount], ["desc"]);
}
n.d(
    t,
    {},
    {
        A3: function (e) {
            var t;
            return ((t = e.filter((e) => e.featurableInDirectory)),
            r().orderBy(t, [(e) => e.createdAt], ["desc"])).slice(0, 5);
        },
        DN: o,
        _t: function (e) {
            return o(e);
        },
        mR: function (e) {
            if (e.type === a.fx.GUILD)
                return {
                    channelId: e.directory_channel_id,
                    guildId: e.entity_id,
                    type: e.type,
                    authorId: e.author_id,
                    createdAt: e.created_at,
                    description: e.description,
                    primaryCategoryId: e.primary_category_id,
                    name: e.guild?.name,
                    icon: e.guild?.icon,
                    splash: e.guild?.splash,
                    features: new Set(e.guild?.features),
                    approximateMemberCount: e.guild?.approximate_member_count,
                    approximatePresenceCount: e.guild?.approximate_presence_count,
                    featurableInDirectory: e.guild?.featurable_in_directory,
                };
            (e.type, l()(!1, "Directory entries must be connected to a guild!"));
        },
    },
);
