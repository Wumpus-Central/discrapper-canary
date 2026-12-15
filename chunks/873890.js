var s = i(477900),
    e = i(404938),
    a = i(627784),
    r = i(652180),
    l = i(146587);
i.d(
    n,
    {},
    {
        default: function (t) {
            let { error: n, transitionState: i, onClose: o } = t;
            return (0, s.jsx)(e.a, {
                transitionState: i,
                onClose: o,
                title: l.intl.string(r.default["qt/+EX"]),
                subtitle:
                    (n instanceof a.LG && n.code > 0 ? n.getAnyErrorMessage() : null) ?? l.intl.string(l.t.ZUEGFn),
                actions: [{ text: l.intl.string(l.t["NX+WJN"]), variant: "primary", onClick: o }],
            });
        },
    },
);
