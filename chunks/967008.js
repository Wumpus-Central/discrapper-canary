var i = e(395592),
    l = e(517222),
    r = e(817784),
    a = e(146587);
let u = { ok: !1, code: "failed", message: "" };
async function o(t, n) {
    return (await (0, i.x)(t, () => n().catch(() => u))) ?? u;
}
e.d(
    n,
    {},
    {
        b: o,
        c: function (t, n) {
            return o(t, () => (0, l.$D)(t, n.id)).then((t) =>
                t.ok ? null : a.intl.string("unconfirmed" === t.code ? r.default.iqN7YA : r.default.Npmmnp),
            );
        },
    },
);
