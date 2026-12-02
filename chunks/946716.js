var a = e(620632),
    c = e(319400),
    n = e(39418),
    s = e(652215);
e.d(
    r,
    {},
    {
        $: async function (t) {
            let { timeout: r } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
                return (await a.Bo.get({ url: s.Rsh.COLLECTIBLES_SEARCH, query: t, rejectWithError: !0, timeout: r }))
                    .body;
            } catch (r) {
                let t = new c.LG(r);
                throw ((0, n.o)(t), t);
            }
        },
    },
);
