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
            let s = t.reduce((t, s) => {
                    var d;
                    let _, A, f, h, I, p;
                    return (
                        E(a, i?.id),
                        (t[s.soundId] =
                            ((d = e.toLocaleLowerCase()),
                            (_ = 0),
                            (A = (0, c._9)(s).toLocaleLowerCase()),
                            (f = null != s.emojiId ? l.Ay.getCustomEmojiById(s.emojiId) : null),
                            (I =
                                null != (h = null != s.emojiName ? o.Ay.convertSurrogateToName(s.emojiName, !1) : null)
                                    ? o.Ay.getByName(h)
                                    : null),
                            (p = null != f ? [f.name] : (I?.names ?? [])),
                            d === A && (_ += 8),
                            p.includes(d) && (_ += 7),
                            A.startsWith(d) && (_ += 6),
                            p.some((e) => e.startsWith(d)) && (_ += 5),
                            A.endsWith(d) && (_ += 4),
                            p.some((e) => e.endsWith(d)) && (_ += 3),
                            r()(d, A) && (_ += 2),
                            p.some((e) => r()(d, e)) && (_ += 1),
                            _ > 0 && (0, u.Ir)(n, s, i) && (_ += 100),
                            _)),
                        t
                    );
                }, {}),
                d = t.filter((e) => s[e.soundId] > 0).sort((e, t) => s[t.soundId] - s[e.soundId]);
            return (A(d, a, i?.id, e), d);
        },
    },
);
