var l = n(855986),
    s = n(52133),
    a = n(49491),
    i = n(311043),
    r = n(243264),
    o = n(287809);
function c(e) {
    let { gameId: t, user: n, game: l, autocompleteGame: s } = e;
    if (null != l) {
        if ((0, a.b)(l, n?.nsfwAllowed)) return;
        return { gameId: t, gameName: l.name, gameIcon: l.media?.icon };
    }
    if (null != s) return { gameId: t, gameName: s.name, gameIcon: s.icon };
}
n.d(
    t,
    {},
    {
        K: function (e) {
            return (0, l.bG)(
                [i.A, r.A, o.default],
                () =>
                    c({
                        gameId: e,
                        user: o.default.getCurrentUser(),
                        game: i.A.getGame(e),
                        autocompleteGame: r.A.getGameById(e),
                    }),
                [e],
                s.A,
            );
        },
        v: function (e) {
            return c({
                gameId: e,
                user: o.default.getCurrentUser(),
                game: i.A.getGame(e),
                autocompleteGame: r.A.getGameById(e),
            });
        },
    },
);
