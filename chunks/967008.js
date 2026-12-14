var l = n(395592),
    r = n(517222),
    i = n(258576),
    u = n(146587);
let a = { ok: !1, code: "failed", message: "" };
async function o(t, e) {
    return (await (0, l.x)(t, () => e().catch(() => a))) ?? a;
}
n.d(
    e,
    {},
    {
        b: o,
        c: function (t, e) {
            return o(t, () => (0, r.$D)(t, e.id)).then((t) =>
                t.ok ? null : u.intl.string("unconfirmed" === t.code ? i.default.iqN7YA : i.default.Npmmnp),
            );
        },
    },
);
