var n = r(802649),
    i = r(853830);
r.d(
    t,
    {},
    {
        M: function (e) {
            let { id: t, label: r, "aria-labelledby": a, "aria-label": o, labelElementType: s = "label" } = e;
            t = (0, n.Bi)(t);
            let l = (0, n.Bi)(),
                u = {};
            return (
                r && ((a = a ? `${l} ${a}` : l), (u = { id: l, htmlFor: "label" === s ? t : void 0 })),
                { labelProps: u, fieldProps: (0, i.b)({ id: t, "aria-label": o, "aria-labelledby": a }) }
            );
        },
    },
);
