var a = o(951178),
    l = o(258576),
    r = o(792996);
let n = [
        [a.q7.APP_CHANNEL, l.default.bHLrO8],
        [a.q7.ACTIVITY, l.default["hp+8nc"]],
        [a.q7.VOICE_CHANNEL, l.default["4V2QWl"]],
        [a.q7.PROFILE_WIDGET, l.default.oJ06Po],
        [a.q7.OVERLAY, l.default.Qbnej2],
        [a.q7.APPLICATION_COMMANDS, l.default.pEwndv],
        [a.q7.BOT, l.default.HWOzBW],
        [a.q7.AUTOMOD, l.default.gsIXM9],
    ],
    u = {
        [a.q7.APP_CHANNEL]: "app",
        [a.q7.VOICE_CHANNEL]: "app",
        [a.q7.ACTIVITY]: "app",
        [a.q7.OVERLAY]: "overlay",
        [a.q7.PROFILE_WIDGET]: "profile_widget",
        [a.q7.BOT]: "bot",
        [a.q7.APPLICATION_COMMANDS]: "bot",
        [a.q7.AUTOMOD]: "automod",
    },
    d = ["app", "overlay", "profile_widget", "bot", "automod"],
    p = ["app", "bot", "profile_widget", "overlay", "automod"];
function i(t, e) {
    let o = new Set(t.map((t) => u[t]));
    return e.filter((t) => o.has(t));
}
let f = {
    app: l.default.BM4Ymz,
    overlay: l.default["0mGHfU"],
    profile_widget: l.default.Jipr29,
    bot: l.default.EbvC13,
    automod: l.default.tiMvei,
};
o.d(
    e,
    {},
    {
        T8: function (t) {
            return r.intl.string(f[t]);
        },
        Y$: function (t) {
            return i(t, d);
        },
        bQ: function (t) {
            return i(t, p)[0] ?? null;
        },
        nX: function (t) {
            return n
                .filter((e) => {
                    let [o] = e;
                    return t.includes(o);
                })
                .map((t) => {
                    let [, e] = t;
                    return r.intl.string(e);
                });
        },
    },
);
