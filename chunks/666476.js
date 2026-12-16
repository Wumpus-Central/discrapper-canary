var n = u(255438);
let t = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]),
    a = 221552 == u.j ? 36e5 : null;
function p(e) {
    return t.has(e) ? 5242880 : 0x3200000;
}
u.d(
    i,
    {},
    {
        Ju: p,
        Oq: function (e, i) {
            return e <= p(i);
        },
        XB: t,
        aI: 5242880,
        km: 0x3200000,
        o2: a,
        sM: function (e) {
            return (0, n.up)(e, { useKibibytes: !0, useSpace: !0 });
        },
    },
);
