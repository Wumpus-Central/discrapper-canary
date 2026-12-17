var i = n(787763),
    r = n(253400);
let a = new Set([
    "1402418648332898466",
    "1124354435896848434",
    "1199745463918788740",
    "1225535693791432814",
    "443159611479031808",
    "1124351832454615120",
    "1124352319740457091",
    "452295596917784577",
    "1402418491272986635",
    "1410791091501928458",
    "1501058387645825165",
    "1439435363859828908",
    "1227770132994986035",
    "693016355007496202",
    "1371653252600430622",
]);
function s(e) {
    if (null == e || !a.has(e)) return !1;
    try {
        return r.Ay.getVoiceEngine().hasDxgiCaptureThrottle?.() !== !0;
    } catch {
        return !0;
    }
}
function l(e) {
    return !s(e.id);
}
n.d(
    t,
    {},
    {
        IR: function () {
            return i.Ay.getRunningGames().filter(l);
        },
        SN: s,
        Ys: function () {
            return i.Ay.getVisibleRunningGames().filter(l);
        },
        av: function () {
            let e = i.Ay.getVisibleGame();
            return null != e && s(e.id) ? (i.Ay.getVisibleRunningGames().find(l) ?? null) : (e ?? null);
        },
    },
);
