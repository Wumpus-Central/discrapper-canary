var u = l(951178),
    a = l(258576),
    r = l(792996);
let n = [
        [u.q7.APP_CHANNEL, a.default.bHLrO8],
        [u.q7.ACTIVITY, a.default["hp+8nc"]],
        [u.q7.VOICE_CHANNEL, a.default["4V2QWl"]],
        [u.q7.PROFILE_WIDGET, a.default.oJ06Po],
        [u.q7.OVERLAY, a.default.Qbnej2],
        [u.q7.APPLICATION_COMMANDS, a.default.pEwndv],
        [u.q7.BOT, a.default.HWOzBW],
        [u.q7.AUTOMOD, a.default.gsIXM9],
    ],
    o = {
        [u.q7.APP_CHANNEL]: "app",
        [u.q7.VOICE_CHANNEL]: "app",
        [u.q7.ACTIVITY]: "app",
        [u.q7.OVERLAY]: "overlay",
        [u.q7.PROFILE_WIDGET]: "profile_widget",
        [u.q7.BOT]: "bot",
        [u.q7.APPLICATION_COMMANDS]: "bot",
        [u.q7.AUTOMOD]: "automod",
    },
    d = ["app", "overlay", "profile_widget", "bot", "automod"],
    i = 221552 == l.j ? ["app", "bot", "profile_widget", "overlay", "automod"] : null;
function p(t, e) {
    let l = new Set(t.map((t) => o[t]));
    return e.filter((t) => l.has(t));
}
let f = {
    app: a.default.BM4Ymz,
    overlay: a.default["0mGHfU"],
    profile_widget: a.default.Jipr29,
    bot: a.default.EbvC13,
    automod: a.default.tiMvei,
};
l.d(
    e,
    {},
    {
        T8: function (t) {
            return r.intl.string(f[t]);
        },
        Y$: function (t) {
            return p(t, d);
        },
        bQ: function (t) {
            return p(t, i)[0] ?? null;
        },
        nX: function (t) {
            return n
                .filter((e) => {
                    let [l] = e;
                    return t.includes(l);
                })
                .map((t) => {
                    let [, e] = t;
                    return r.intl.string(e);
                });
        },
    },
);
