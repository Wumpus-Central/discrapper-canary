var n = r(620632),
    a = r(319400),
    i = r(39418),
    o = r(652215);
r.d(
    e,
    {},
    {
        $: async function (t) {
            let { timeout: e } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
                return (await n.Bo.get({ url: o.Rsh.COLLECTIBLES_SEARCH, query: t, rejectWithError: !0, timeout: e }))
                    .body;
            } catch (e) {
                let t = new a.LG(e);
                throw ((0, i.o)(t), t);
            }
        },
    },
);
