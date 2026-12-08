let c = new Map();
e.d(
    a,
    {},
    {
        i: async function (t, a) {
            let e = c.get(t),
                i = (async () => (await e, a()))(),
                n = (async function (t) {
                    try {
                        await t;
                    } catch {}
                })(i);
            c.set(t, n);
            try {
                return await i;
            } finally {
                c.get(t) === n && c.delete(t);
            }
        },
    },
);
