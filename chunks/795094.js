var n = r(514912),
    i = r(652664),
    a = r(802649);
r.d(
    t,
    {},
    {
        M: function (e) {
            let { description: t, errorMessage: r, isInvalid: o, validationState: s } = e,
                { labelProps: l, fieldProps: u } = (0, n.M)(e),
                c = (0, a.X1)([!!t, !!r, o, s]),
                d = (0, a.X1)([!!t, !!r, o, s]);
            return {
                labelProps: l,
                fieldProps: (u = (0, i.v)(u, {
                    "aria-describedby": [c, d, e["aria-describedby"]].filter(Boolean).join(" ") || void 0,
                })),
                descriptionProps: { id: c },
                errorMessageProps: { id: d },
            };
        },
    },
);
