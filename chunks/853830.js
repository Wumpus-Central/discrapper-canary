var n = r(802649);
r.d(
    t,
    {},
    {
        b: function (e, t) {
            let { id: r, "aria-label": i, "aria-labelledby": a } = e;
            return (
                (r = (0, n.Bi)(r)),
                a && i
                    ? (a = [...new Set([r, ...a.trim().split(/\s+/)])].join(" "))
                    : a && (a = a.trim().split(/\s+/).join(" ")),
                i || a || !t || (i = t),
                { id: r, "aria-label": i, "aria-labelledby": a }
            );
        },
    },
);
