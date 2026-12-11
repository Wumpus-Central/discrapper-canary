i.d(r, { A: () => c });
var n = i(596556),
    a = i(233470),
    e = i(391712);
async function c(t) {
    let { start: r, ...i } = t,
        c = await (async function (t) {
            let { guildId: r, modelSettings: i } = t,
                c = await (0, a.gA)(null != r ? { guild_id: r } : {});
            return ((0, n.ensureConnection)(c), (0, n.r2)(c, i ?? e.A4), c);
        })(i);
    return (await r(c), c);
}
