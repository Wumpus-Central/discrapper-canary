var i = n(435558);
function l(e) {
    return Number.isFinite(e) ? (0, i.clamp)(e, 0, 1) : 0.1;
}
n.d(
    t,
    {},
    {
        HC: function (e, t, n) {
            let i = Math.max(1, Math.min(480, t - 160, (n - 212) * e));
            return { minWidth: Math.min(200, i), maxWidth: i };
        },
        LI: function (e, t) {
            return t.maxWidth === t.minWidth ? 0 : l((e - t.minWidth) / (t.maxWidth - t.minWidth));
        },
        Us: l,
        ce: function (e, t) {
            return t.minWidth + l(e) * (t.maxWidth - t.minWidth);
        },
    },
);
