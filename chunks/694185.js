var p = e(951178),
    a = e(258576),
    i = e(792996);
let r = {
        [p.q7.APP_CHANNEL]: "app",
        [p.q7.VOICE_CHANNEL]: "app",
        [p.q7.ACTIVITY]: "app",
        [p.q7.OVERLAY]: "overlay",
        [p.q7.PROFILE_WIDGET]: "profile_widget",
        [p.q7.BOT]: "bot",
        [p.q7.APPLICATION_COMMANDS]: "bot",
        [p.q7.AUTOMOD]: "automod",
    },
    l = ["app", "overlay", "profile_widget", "bot", "automod"],
    n = 221552 == e.j ? ["app", "bot", "profile_widget", "overlay", "automod"] : null;
function d(t, o) {
    let e = new Set(t.map((t) => r[t]));
    return o.filter((t) => e.has(t));
}
let u = {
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
            return i.intl.string(u[t]);
        },
        Y$: function (t) {
            return d(t, l);
        },
        bQ: function (t) {
            return d(t, n)[0] ?? null;
        },
    },
);
