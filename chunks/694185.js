var p = e(951178),
    a = e(258576),
    i = e(146587);
let d = {
        [p.q7.APP_CHANNEL]: "app",
        [p.q7.VOICE_CHANNEL]: "app",
        [p.q7.ACTIVITY]: "app",
        [p.q7.OVERLAY]: "overlay",
        [p.q7.PROFILE_WIDGET]: "profile_widget",
        [p.q7.BOT]: "bot",
        [p.q7.APPLICATION_COMMANDS]: "bot",
        [p.q7.AUTOMOD]: "automod",
    },
    l = ["app", "bot", "profile_widget", "overlay", "automod"],
    r = {
        app: a.default.BM4Ymz,
        overlay: a.default["0mGHfU"],
        profile_widget: a.default.Jipr29,
        bot: a.default.EbvC13,
        automod: a.default.tiMvei,
    };
e.d(
    o,
    {},
    {
        T8: function (t) {
            return i.intl.string(r[t]);
        },
        bQ: function (t) {
            let o;
            return ((o = new Set(t.map((t) => d[t]))), l.filter((t) => o.has(t)))[0] ?? null;
        },
    },
);
