var r = n(975189),
    s = n(233470);
let i = new Map();
function o(e) {
    let t = i.get(e) ?? [];
    for (let n of (i.delete(e), t)) n();
}
n.d(
    t,
    {},
    {
        b: function (e) {
            return new Promise((t) => {
                (i.set(e, [...(i.get(e) ?? []), t]),
                    setTimeout(t, 2e4),
                    (0, r.b4)(e, "builder opened", (e) => e.sendBuilderOpened()) || o(e));
            });
        },
        g: async function (e) {
            try {
                await (0, s.U1)(e);
            } catch {}
            o(e);
        },
    },
);
