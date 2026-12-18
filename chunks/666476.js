var u = t(255438);
let i = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]),
    a = 221552 == t.j ? 36e5 : null;
function p(e) {
    return i.has(e) ? 5242880 : 0x3200000;
}
t.d(
    n,
    {},
    {
        Ju: p,
        Oq: function (e, n) {
            return e <= p(n);
        },
        X9: function (e) {
            return null != e.id && i.has(e.content_type);
        },
        XB: i,
        aI: 5242880,
        km: 0x3200000,
        o2: a,
        sM: function (e) {
            return (0, u.up)(e, { useKibibytes: !0, useSpace: !0 });
        },
    },
);
