var e = l(515718),
    r = l(688954),
    a = l(463660);
l.d(
    n,
    {},
    {
        A: async function (t) {
            let n = await (0, a.jb)(t),
                l = await (0, r.h)(t, "/agent/cover-screenshot", null == n ? {} : { query: { id: n } });
            if (404 === l.status) return null;
            if (!l.ok) throw Error(`cover screenshot failed (${l.status})`);
            return (0, e.We)(await l.blob());
        },
    },
);
