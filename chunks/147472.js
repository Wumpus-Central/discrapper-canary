var i = n(91871),
    r = n.n(i),
    a = n(649852),
    s = n.n(a),
    l = n(121681),
    o = n(7584),
    d = n(607180),
    c = n(129230),
    u = n(942875),
    _ = n(458976),
    E = n(652215);
let A = s()(function (e, t) {
        c.default.track(E.HAw.SEARCH_STARTED, {
            ...(0, d.v9)(),
            channel_id: t,
            search_type: E.I4_.SOUNDBOARD,
            location_stack: e,
        });
    }, 350),
    f = s()(function (e, t, n, i) {
        c.default.track(E.HAw.SEARCH_RESULT_VIEWED, {
            ...(0, d.v9)(),
            search_type: E.I4_.SOUNDBOARD,
            channel_id: n,
            query: i,
            total_results: e.length,
            location_stack: t,
        });
    }, 350);
function h(e, t, n, i) {
    let a = t.reduce((t, a) => {
        var s;
        let d, c, E, A, f, h;
        return (
            (t[a.soundId] =
                ((s = e.toLocaleLowerCase()),
                (d = 0),
                (c = (0, u._9)(a).toLocaleLowerCase()),
                (E = null != a.emojiId ? l.Ay.getCustomEmojiById(a.emojiId) : null),
                (f =
                    null != (A = null != a.emojiName ? o.Ay.convertSurrogateToName(a.emojiName, !1) : null)
                        ? o.Ay.getByName(A)
                        : null),
                (h = null != E ? [E.name] : (f?.names ?? [])),
                s === c && (d += 8),
                h.includes(s) && (d += 7),
                c.startsWith(s) && (d += 6),
                h.some((e) => e.startsWith(s)) && (d += 5),
                c.endsWith(s) && (d += 4),
                h.some((e) => e.endsWith(s)) && (d += 3),
                r()(s, c) && (d += 2),
                h.some((e) => r()(s, e)) && (d += 1),
                d > 0 && (0, _.Ir)(n, a, i) && (d += 100),
                d)),
            t
        );
    }, {});
    return t.filter((e) => a[e.soundId] > 0).sort((e, t) => a[t.soundId] - a[e.soundId]);
}
function I(e, t, n, i, r) {
    (t.length > 0 && A(r, i?.id), f(n, r, i?.id, e));
}
n.d(
    t,
    {},
    {
        D8: h,
        by: I,
        lG: function (e, t, n, i, r) {
            let a = h(e, t, n, i);
            return (I(e, t, a, i, r), a);
        },
    },
);
