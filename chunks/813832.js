l.d(t, { Y: () => h, S: () => f });
var n = l(582128),
    i = l(855986),
    a = l(311043),
    s = l(454908),
    r = l(958805),
    d = l(61881),
    c = l(435558),
    o = l(196765),
    u = l(540185),
    m = l(282435);
let g = (0, c.sampleSize)(m.sx, m.sx.length),
    x = (0, o.v)((e, t) => ({
        stack: [],
        wishlistStack: [],
        gameIds: {},
        peekedGameIds: {},
        onLoad: (l, n, i) => {
            let a = new Set(i.map((e) => e.gameId)),
                s = l.filter((e) => !a.has(e)),
                r = n.filter((e) => !a.has(e));
            for (let l of (e({ stack: [...s, ...g], wishlistStack: [...r, ...g] }), Object.values(u.x)))
                t().setNext(6, l);
        },
        setNext: (e, l) => {
            let n = t().getNext(e, l);
            t()._setGameIds(l, n);
            let i = t().peekNext(7, l);
            t()._setPeekedGameIds(l, i);
        },
        getNext: (e, l) => {
            let n = l === u.x.WANT_TO_PLAY_GAMES ? t().wishlistStack : t().stack,
                i = n.slice(0, e),
                a = n.slice(e);
            return (t()._setStack(l, a), i);
        },
        peekNext: (e, l) => (l === u.x.WANT_TO_PLAY_GAMES ? t().wishlistStack : t().stack).slice(0, e),
        bump: (e, l) => {
            let n = t().gameIds[l] ?? [],
                i = n.indexOf(e);
            if (-1 === i) return;
            let a = [...n];
            a.splice(i, 1);
            let s = t().getNext(1, l),
                r = t().peekNext(7, l);
            (t()._setGameIds(l, [...a, ...s]), t()._setPeekedGameIds(l, [...r, ...s]));
        },
        bumpMultiple: (e, l) => {
            let n = (t().gameIds[l] ?? []).filter((t) => !e.includes(t)),
                i = t().getNext(6 - n.length, l),
                a = t().peekNext(7, l);
            (t()._setGameIds(l, [...n, ...i]), t()._setPeekedGameIds(l, [...a, ...i]));
        },
        remove: (e, l) => {
            let n = (l === u.x.WANT_TO_PLAY_GAMES ? t().wishlistStack : t().stack).filter((t) => t !== e);
            (t()._setStack(l, n), t()._setPeekedGameIds(l, t().peekNext(7, l)));
        },
        _setGameIds: (t, l) => {
            e((e) => ({ gameIds: { ...e.gameIds, [t]: l } }));
        },
        _setStack: (t, l) => {
            t === u.x.WANT_TO_PLAY_GAMES ? e({ wishlistStack: l }) : e({ stack: l });
        },
        _setPeekedGameIds: (t, l) => {
            e((e) => ({ peekedGameIds: { ...e.peekedGameIds, [t]: l } }));
        },
    }));
function f(e) {
    let { bump: t, bumpMultiple: l, gameIds: r } = x();
    !(function (e) {
        let { remove: t, peekedGameIds: l } = x(),
            r = n.useMemo(() => l[e] ?? [], [l, e]);
        (0, s.x)(r);
        let d = (0, i.yK)([a.A], () => r.map((e) => a.A.isFetching(e)));
        n.useEffect(() => {
            for (let l of r) {
                let n = a.A.didFetchingFail(l),
                    i = a.A.hasNoData(l),
                    s = !!a.A.getGame(l),
                    r = null != a.A.getCoverImageUrl(l);
                (n || i || (s && !r)) && t(l, e);
            }
        }, [r, t, e, d]);
    })(e);
    let d = n.useMemo(() => r[e] ?? [], [r, e]),
        c = n.useCallback(
            (l) => {
                t(l, e);
            },
            [t, e],
        ),
        o = (0, i.yK)([a.A], () => d.map((e) => a.A.isFetching(e)));
    n.useEffect(() => {
        let t = d.filter((e) => {
            let t = a.A.didFetchingFail(e),
                l = a.A.hasNoData(e),
                n = !!a.A.getGame(e),
                i = null != a.A.getCoverImageUrl(e);
            return t || l || (n && !i);
        });
        t.length > 0 && l(t, e);
    }, [d, e, l, o]);
    let u = n.useMemo(() => d.map((e) => ({ gameId: e })), [d]);
    return { gameIds: d, games: u, onAddGame: c };
}
function h(e, t) {
    let [l, a, s, c] = (0, i.yK)([d.A], () => [
            d.A.suggestedFetchAttempted,
            d.A.suggestedFetchError,
            d.A.suggestedGameIds,
            d.A.suggestedFetchIsLoading,
        ]),
        { onLoad: o } = x();
    n.useEffect(() => {
        !l && e && r.A.fetchSuggestedGames();
    }, [l, e]);
    let u = l && !c;
    n.useEffect(() => {
        if (!u) return;
        let e = t.map((e) => e.games).flat();
        a || o(s.suggestedGamesIds ?? [], s.suggestedWishlistGamesIds ?? [], e);
    }, [u]);
}
