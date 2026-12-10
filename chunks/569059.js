var t = l(582128),
    i = l(688810),
    r = l(468450),
    a = l(339984);
let s = [{ name: "gif, webp", extensions: ["gif", "webp"] }];
function u(e) {
    let { uploadType: n, guildId: l, isPremiumTryItOut: a = !1, returnRef: s, filters: u } = e,
        { newestAnalyticsLocation: o } = (0, i.Ay)();
    return t.useCallback(
        () =>
            (0, r.XD)({
                uploadType: n,
                analyticsSource: o,
                filters: u,
                guildId: l ?? void 0,
                isTryItOut: a,
                stackingBehavior: "stack",
                returnRef: s,
            }),
        [n, l, a, o, s, u],
    );
}
l.d(
    n,
    {},
    {
        P: function (e) {
            return u({ ...e, uploadType: a.HL.BANNER });
        },
        _: function (e) {
            let { isPremiumTryItOut: n, ...l } = e;
            return u({ ...l, uploadType: a.HL.AVATAR, isPremiumTryItOut: n, filters: n ? s : void 0 });
        },
    },
);
