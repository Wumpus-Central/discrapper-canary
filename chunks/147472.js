var i = n(91871),
    r = n.n(i),
    a = n(649852),
    s = n.n(a),
    l = n(121681),
    o = n(7584),
    d = n(129230),
    c = n(942875),
    u = n(458976),
    _ = n(652215);
let E = s()(function (e, t) {
        d.default.track(_.HAw.SEARCH_STARTED, { channel_id: t, search_type: _.I4_.SOUNDBOARD, location_stack: e });
    }, 350),
    A = s()(function (e, t, n, i) {
        d.default.track(_.HAw.SEARCH_RESULT_VIEWED, {
            search_type: _.I4_.SOUNDBOARD,
            channel_id: n,
            query: i,
            total_results: e.length,
            location_stack: t,
        });
    }, 350);
n.d(
    t,
    {},
    {
        lG: function (e, t, n, i, a) {
            let s,
                d =
                    ((s = t.reduce((t, a) => {
                        var s;
                        let d, _, E, A, f, h;
                        return (
                            (t[a.soundId] =
                                ((s = e.toLocaleLowerCase()),
                                (d = 0),
                                (_ = (0, c._9)(a).toLocaleLowerCase()),
                                (E = null != a.emojiId ? l.Ay.getCustomEmojiById(a.emojiId) : null),
                                (f =
                                    null !=
                                    (A = null != a.emojiName ? o.Ay.convertSurrogateToName(a.emojiName, !1) : null)
                                        ? o.Ay.getByName(A)
                                        : null),
                                (h = null != E ? [E.name] : (f?.names ?? [])),
                                s === _ && (d += 8),
                                h.includes(s) && (d += 7),
                                _.startsWith(s) && (d += 6),
                                h.some((e) => e.startsWith(s)) && (d += 5),
                                _.endsWith(s) && (d += 4),
                                h.some((e) => e.endsWith(s)) && (d += 3),
                                r()(s, _) && (d += 2),
                                h.some((e) => r()(s, e)) && (d += 1),
                                d > 0 && (0, u.Ir)(n, a, i) && (d += 100),
                                d)),
                            t
                        );
                    }, {})),
                    t.filter((e) => s[e.soundId] > 0).sort((e, t) => s[t.soundId] - s[e.soundId]));
            return (t.length > 0 && E(a, i?.id), A(d, a, i?.id, e), d);
        },
    },
);
