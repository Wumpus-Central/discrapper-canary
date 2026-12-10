var i = n(255438);
let t = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]),
    a = 221552 == n.j ? 5242880 : null,
    p = 221552 == n.j ? 0x3200000 : null,
    s = 221552 == n.j ? 36e5 : null;
function r(e) {
    return t.has(e) ? a : p;
}
n.d(
    u,
    {},
    {
        Ju: r,
        Oq: function (e, u) {
            return e <= r(u);
        },
        XB: t,
        aI: a,
        km: p,
        o2: s,
        sM: function (e) {
            return (0, i.up)(e, { useKibibytes: !0, useSpace: !0 });
        },
    },
);
