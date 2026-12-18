var i = n(582128),
    l = n(855986),
    s = n(73153),
    r = n(554375),
    o = n(775602),
    a = n(121681),
    c = n(256449),
    u = n(403362),
    d = n(355097);
let m = -1 / 0,
    f = !1;
function g(e) {
    if (!0 !== e.local || e.settings.type !== d.oD.FRECENCY_AND_FAVORITES_SETTINGS) return;
    let { proto: t } = e.settings;
    (null != t.favoriteEmojis || null != t.favoriteStickers) && (m = performance.now());
}
function h() {
    i.useEffect(() => {
        f ||
            ((f = !0),
            s.h.subscribe("USER_SETTINGS_PROTO_UPDATE", g),
            s.h.subscribe("USER_SETTINGS_PROTO_ENQUEUE_UPDATE", g));
    }, []);
}
function E() {
    return performance.now() - m < 1e3;
}
n.d(
    t,
    {},
    {
        S5: function (e, t) {
            let n = (0, l.bG)([o.Ay], () => o.Ay.useReducedMotion, []),
                s = e.map(t).filter(u.Vq),
                r = s.join("\n");
            h();
            let [a, c] = i.useState({ keysId: r, keys: s, added: null });
            if (a.keysId !== r) {
                let n = new Set(a.keys),
                    i = s.length === a.keys.length + 1 && E() ? s.findIndex((e) => !n.has(e)) : -1,
                    l = -1 === i ? null : (e.find((e) => t(e) === s[i]) ?? null);
                c({ keysId: r, keys: s, added: l ?? a.added });
            }
            let { added: d } = a;
            return (
                i.useEffect(() => {
                    if (null == d) return;
                    let e = setTimeout(() => c((e) => ({ ...e, added: null })), 2050);
                    return () => clearTimeout(e);
                }, [d]),
                n ? null : d
            );
        },
        cc: function (e) {
            let t,
                n,
                s = (0, l.bG)([o.Ay], () => o.Ay.useReducedMotion, []),
                d =
                    ((t = (0, l.yK)([a.Ay], () =>
                        a.Ay.getDisambiguatedEmojiContext().favoriteEmojisWithoutFetchingLatest.map(r.oF).filter(u.Vq),
                    )),
                    (n = (0, c.ln)()),
                    i.useMemo(() => [...t, ...n], [t, n]));
            h();
            let [m, f] = i.useState({ favoriteKeys: d, cards: null != e ? [e] : [], lastProps: e }),
                [g, p] = i.useState(null);
            if (m.lastProps !== e || m.favoriteKeys !== d) {
                let { cards: t } = m;
                if (
                    (e?.favoriteKey != null &&
                        m.lastProps !== e &&
                        (t = [e, ...t.filter((t) => t.favoriteKey !== e.favoriteKey)].slice(0, 8)),
                    m.favoriteKeys !== d && !s && E())
                ) {
                    let e = new Set(m.favoriteKeys),
                        n = d.find((t) => !e.has(t)),
                        i = null != n ? t.find((e) => e.favoriteKey === n) : null;
                    null != i && p({ ...i, isFavorite: !0, isFavoritePopping: !0 });
                }
                f({ favoriteKeys: d, cards: t, lastProps: e });
            }
            return (i.useEffect(() => {
                if (null == g) return;
                let e = setTimeout(() => p(null), 1550);
                return () => clearTimeout(e);
            }, [g]),
            null == g)
                ? e
                : null != e && e.favoriteKey === g.favoriteKey
                  ? { ...e, isFavorite: !0, isFavoritePopping: !0 }
                  : g;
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
