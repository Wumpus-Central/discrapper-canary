var r = n(975189),
    s = n(233470);
let l = new Map();
function i(e) {
    let t = l.get(e) ?? [];
    for (let n of (l.delete(e), t)) n();
}
n.d(
    t,
    {},
    {
        b: function (e) {
            return new Promise((t) => {
                (l.set(e, [...(l.get(e) ?? []), t]),
                    setTimeout(t, 2e4),
                    (0, r.b4)(e, "builder opened", (e) => e.sendBuilderOpened()) || i(e));
            });
        },
        g: async function (e) {
            try {
                await (0, s.U1)(e);
            } catch {}
            i(e);
        },
    },
);
