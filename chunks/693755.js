var i = n(435558),
    s = n(646514);
let l = parseFloat(s.A.space.PX_32) + parseFloat(s.A.space.PX_8);
function r(e) {
    return Number.isFinite(e) ? (0, i.clamp)(e, 0, 1) : 0.1;
}
n.d(
    t,
    {},
    {
        Di: l,
        HC: function (e, t, n) {
            let i = Math.max(1, Math.min(480, t - 160 - l, (n - 212) * e));
            return { minWidth: Math.min(200, i), maxWidth: i };
        },
        LI: function (e, t) {
            return t.maxWidth === t.minWidth ? 0 : r((e - t.minWidth) / (t.maxWidth - t.minWidth));
        },
        Us: r,
        ce: function (e, t) {
            return t.minWidth + r(e) * (t.maxWidth - t.minWidth);
        },
    },
);
