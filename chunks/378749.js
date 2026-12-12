var r = n(975189),
    l = n(233470);
let i = new Map();
function s(e) {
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
                    (0, r.b4)(e, "builder opened", (e) => e.sendBuilderOpened()) || s(e));
            });
        },
        g: async function (e) {
            try {
                await (0, l.U1)(e);
            } catch {}
            s(e);
        },
    },
);
