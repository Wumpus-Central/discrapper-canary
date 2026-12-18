var c = _(73153);
_.d(
    t,
    {},
    {
        O: function () {
            c.h.dispatch({ type: "APPLIED_GUILD_BOOST_COUNT_RESET" });
        },
        u: function (p, t) {
            c.h.dispatch({ type: "APPLIED_GUILD_BOOST_COUNT_UPDATE", guildId: p, premiumCount: t });
        },
    },
);
