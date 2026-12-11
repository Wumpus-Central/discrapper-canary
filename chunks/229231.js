var i = n(540185),
    r = n(587895),
    a = n(146587),
    s = n(636107);
let l = [
        i.x.CLIPS_GALLERY,
        i.x.APPLICATION,
        i.x.FAVORITE_GAMES,
        i.x.PLAYED_GAMES,
        i.x.CURRENT_GAMES,
        i.x.WANT_TO_PLAY_GAMES,
    ],
    o = {
        [i.x.FAVORITE_GAMES]: () => a.intl.string(a.t.Rpf6Ak),
        [i.x.CURRENT_GAMES]: () => a.intl.string(a.t.zs6NsE),
        [i.x.WANT_TO_PLAY_GAMES]: () => a.intl.string(a.t.I509Dl),
        [i.x.PLAYED_GAMES]: () => a.intl.string(a.t.QTq6Pf),
        [i.x.APPLICATION]: (e) => r.A.getApplication(e.applicationId)?.name ?? "",
        [i.x.CLIPS_GALLERY]: () => a.intl.string(s.default.zY8Ghg),
    },
    d = [i.x.FAVORITE_GAMES],
    c = [i.x.CURRENT_GAMES, i.x.FAVORITE_GAMES, i.x.CLIPS_GALLERY];
n.d(
    t,
    {},
    {
        Ok: o,
        Zc: l,
        mS: function (e) {
            return c.includes(e);
        },
        y9: function (e) {
            return d.includes(e);
        },
    },
);
