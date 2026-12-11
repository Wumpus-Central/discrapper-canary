var n = i(639519),
    a = i(63248),
    e = i(233470),
    c = i(716594);
class h extends Error {
    importError;
    constructor(t) {
        (super("import failed"), (this.importError = t));
    }
}
i.d(
    r,
    {},
    {
        A: function (t) {
            let { guildId: r, modelSettings: i, archive: n, fileName: o } = t;
            return (0, a.A)({
                guildId: r,
                modelSettings: i,
                start: async (t) => {
                    try {
                        await (0, c.hs)(t, n, o);
                    } catch (r) {
                        try {
                            await (0, e.xx)(t);
                        } catch {}
                        throw new h(r);
                    }
                },
            });
        },
        y: function (t) {
            return t instanceof h ? (0, c.TX)(t.importError) : (0, n.mG)(t);
        },
    },
);
