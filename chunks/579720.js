n.d(t, { A: () => x });
var l = n(582128),
    r = n(690352),
    s = n(855986),
    a = n(287809),
    i = n(969935),
    o = n(506774),
    u = n(73153),
    c = n(46653),
    d = n(855554);
function m(e, t, n) {
    return `${e}:${t}:${n}`;
}
function g() {
    let e = o.w.get(d.L),
        t = e?._state?.revealedDayKeys ?? e?.revealedDayKeys;
    return Array.isArray(t) ? t.filter((e) => "string" == typeof e) : [];
}
function h() {
    if (c.default.isAuthenticated()) return !1;
}
class E extends s.Ay.Store {
    static displayName = "CollectiblesSequencedOfferRevealStore";
    initialize() {
        this.waitFor(c.default);
    }
    isDayRevealed(e, t, n) {
        return g().includes(m(e, t, n));
    }
}
let f = new E(u.h, {
    COLLECTIBLES_SEQUENCED_OFFER_REVEAL: function (e) {
        let { userId: t, collectionId: n, position: l } = e,
            r = m(t, n, l),
            s = g();
        if (s.includes(r)) return !1;
        let a = `${t}:`,
            i = `${t}:${n}:`,
            u = [...s.filter((e) => !e.startsWith(a) || e.startsWith(i)), r];
        o.w.set(d.L, { _state: { revealedDayKeys: u }, _version: 0 });
    },
    LOGOUT: function (e) {
        let { isSwitchingAccount: t } = e;
        if (t) return !1;
    },
    CONNECTION_CLOSED: h,
    AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: h,
    CLOSE_SUSPENDED_USER: h,
});
var p = n(198329);
function x(e, t, n) {
    let o = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        { collectionId: u, promotions: c, startsAt: d } = e,
        m = (0, s.bG)([a.default], () => a.default.getCurrentUser()?.id),
        g = (0, s.bG)([f], () => null != m && null != u && null != n && f.isDayRevealed(m, u, n)),
        h = l.useCallback(() => {
            null != u && null != n && (0, i.cb)(u, n);
        }, [u, n]);
    return l.useMemo(() => {
        let e = (0, p.d)({
            positions: c.map((e) => {
                let { position: t } = e;
                return t;
            }),
            openPosition: n,
        });
        return [...c]
            .sort((e, t) => e.position - t.position)
            .map((l) => {
                let { position: s, cardShape: a, assets: i } = l;
                return {
                    cardShape: a,
                    tileProps: {
                        day: s,
                        collectionId: u,
                        cardShape: o || a === r.G.LARGE_SQUARE ? a : r.G.SMALL_SQUARE,
                        isHintCentered: o && (a === r.G.TALL || a === r.G.WIDE),
                        state: (0, p.q9)({ position: s, openPosition: n, hintPosition: e, isOpenPositionRevealed: g }),
                        skuId: t?.[s - 1]?.skuId ?? null,
                        lockedAssetUrl: o ? (i.calendarLocked ?? i.locked) : i.locked,
                        hintAssetUrl: o ? (i.calendarHint ?? i.hint) : i.hint,
                        idleAnimationUrl: o ? (i.calendarIdleAnimation ?? i.idleAnimation) : i.idleAnimation,
                        revealAnimationUrl: o ? (i.calendarRevealAnimation ?? i.revealAnimation) : i.revealAnimation,
                        tilePosition: s - 1,
                        revealDate: (0, p.KH)(d, s),
                        onReveal: h,
                    },
                };
            });
    }, [c, u, t, n, g, h, o, d]);
}
