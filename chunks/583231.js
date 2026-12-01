var r = n(988665),
    s = n(822382),
    u = n(743175);
n(160963);
var l = n(967778);
n(163839);
var i = n(652215),
    a = n(768570);
let c = new Set([i.LWr.FILTER_IN, i.LWr.ANSWER_IN]);
function d(e) {
    return e.type !== r.dL && !c.has(e.type);
}
n.d(
    t,
    {},
    {
        E2: function (e) {
            return /\/(\d+)$/.exec(e)?.[1] ?? e;
        },
        Ij: function (e) {
            return e.split("|");
        },
        Ty: function (e) {
            return [...e].sort().join("|");
        },
        Vw: function (e, t, n) {
            let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : u.A,
                l = (0, s.mt)(e);
            if (null == l) return 0;
            let i = r.getAnswer(l, (0, s.T4)(e, a.$H.MESSAGES, t))?.citations.length ?? 0;
            return n ? Math.min(i, 3) : i;
        },
        qi: function (e, t) {
            if (!(0, l.y)(e)) return null;
            let n = (0, s.mt)(e);
            if (null == n) return null;
            let r = (0, s.T4)(e, a.$H.MESSAGES, t),
                u = (0, s._o)(t),
                i = (0, s.Zf)(u),
                c = (0, s.Pp)(u);
            return u.some(d)
                ? null
                : {
                      queryText: c,
                      requestKey: r,
                      guildId: n,
                      channelIds: i.channel_id ?? [],
                      searchContext: e,
                      searchQueryString: t,
                  };
        },
    },
);
