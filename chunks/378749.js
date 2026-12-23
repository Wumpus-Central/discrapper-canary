var r = n(975189),
    l = n(233470);
let s = new Map();
function i(e) {
    let t = s.get(e) ?? [];
    for (let n of (s.delete(e), t)) n();
}
n.d(
    t,
    {},
    {
        b: function (e) {
            return new Promise((t) => {
                (s.set(e, [...(s.get(e) ?? []), t]),
                    setTimeout(t, 2e4),
                    (0, r.b4)(e, "builder opened", (e) => e.sendBuilderOpened()) || i(e));
            });
        },
        g: async function (e) {
            try {
                await (0, l.U1)(e);
            } catch {}
            i(e);
        },
    },
);
