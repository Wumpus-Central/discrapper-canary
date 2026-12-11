var l = n(395592),
    r = n(503922),
    a = n(258576),
    i = n(146587);
let s = { ok: !1, code: "failed", message: "" };
async function u(e, t) {
    return (await (0, l.x)(e, () => t().catch(() => s))) ?? s;
}
n.d(
    t,
    {},
    {
        b: u,
        c: function (e, t) {
            return u(e, () => (0, r.$D)(e, t.id)).then((e) =>
                e.ok ? null : i.intl.string("unconfirmed" === e.code ? a.default.iqN7YA : a.default.Npmmnp),
            );
        },
    },
);
