var i = n(582128),
    l = n(855986),
    s = n(73153),
    r = n(554375),
    o = n(775602),
    a = n(7584),
    c = n(256449),
    u = n(617617),
    d = n(403362),
    m = n(355097);
let f = -1 / 0,
    g = !1;
function h(e) {
    if (!0 !== e.local || e.settings.type !== m.oD.FRECENCY_AND_FAVORITES_SETTINGS) return;
    let { proto: t } = e.settings;
    (null != t.favoriteEmojis || null != t.favoriteStickers) && (f = performance.now());
}
function E() {
    i.useEffect(() => {
        g ||
            ((g = !0),
            s.h.subscribe("USER_SETTINGS_PROTO_UPDATE", h),
            s.h.subscribe("USER_SETTINGS_PROTO_ENQUEUE_UPDATE", h));
    }, []);
}
function p() {
    return performance.now() - f < 1e3;
}
function I(e) {
    return (0, r.oF)(a.Ay.getByName(e)) ?? e;
}
n.d(
    t,
    {},
    {
        S5: function (e, t) {
            let n = (0, l.bG)([o.Ay], () => o.Ay.useReducedMotion, []),
                s = e.map(t).filter(d.Vq),
                r = s.join("\n");
            E();
            let [a, c] = i.useState({ keysId: r, keys: s, added: null });
            if (a.keysId !== r) {
                let n = new Set(a.keys),
                    i = s.length === a.keys.length + 1 && p() ? s.findIndex((e) => !n.has(e)) : -1,
                    l = -1 === i ? null : (e.find((e) => t(e) === s[i]) ?? null);
                c({ keysId: r, keys: s, added: l ?? a.added });
            }
            let { added: u } = a;
            return (
                i.useEffect(() => {
                    if (null == u) return;
                    let e = setTimeout(() => c((e) => ({ ...e, added: null })), 2050);
                    return () => clearTimeout(e);
                }, [u]),
                n ? null : u
            );
        },
        cc: function (e) {
            let t,
                n,
                s = (0, l.bG)([o.Ay], () => o.Ay.useReducedMotion, []),
                r =
                    ((t = (0, l.yK)([u.A], () =>
                        (u.A.frecencyWithoutFetchingLatest.favoriteEmojis?.emojis ?? []).map(I),
                    )),
                    (n = (0, c.ln)()),
                    i.useMemo(() => [...t, ...n], [t, n]));
            E();
            let [a, d] = i.useState({ favoriteKeys: r, cards: null != e ? [e] : [], lastProps: e }),
                [m, f] = i.useState(null);
            if (a.lastProps !== e || a.favoriteKeys !== r) {
                let { cards: t } = a;
                if (
                    (e?.favoriteKey != null &&
                        a.lastProps !== e &&
                        (t = [e, ...t.filter((t) => t.favoriteKey !== e.favoriteKey)].slice(0, 8)),
                    a.favoriteKeys !== r && !s && p())
                ) {
                    let e = new Set(a.favoriteKeys),
                        n = r.find((t) => !e.has(t)),
                        i = null != n ? t.find((e) => e.favoriteKey === n) : null;
                    null != i && f({ ...i, isFavorite: !0, isFavoritePopping: !0 });
                }
                d({ favoriteKeys: r, cards: t, lastProps: e });
            }
            return (i.useEffect(() => {
                if (null == m) return;
                let e = setTimeout(() => f(null), 1550);
                return () => clearTimeout(e);
            }, [m]),
            null == m)
                ? e
                : null != e && e.favoriteKey === m.favoriteKey
                  ? { ...e, isFavorite: !0, isFavoritePopping: !0 }
                  : m;
        },
        qN: function (e, t) {
            let [n, l] = i.useState({ itemKey: e, isFavorite: t, isJustFavorited: !1 });
            if (n.itemKey !== e || n.isFavorite !== t) {
                let i = n.itemKey === e;
                l({ itemKey: e, isFavorite: t, isJustFavorited: i && !n.isFavorite && t });
            }
            return n.isJustFavorited;
        },
    },
);
