var n = r(275837),
    i = r(605327),
    a = r(168538),
    o = r(582128);
r.d(
    t,
    {},
    {
        y: function (e) {
            let {
                    selectionManager: t,
                    collection: r,
                    disabledKeys: s,
                    ref: l,
                    keyboardDelegate: u,
                    layoutDelegate: c,
                    orientation: d,
                } = e,
                f = (0, a.Q)({ usage: "search", sensitivity: "base" }),
                p = t.disabledBehavior,
                h = (0, o.useMemo)(
                    () =>
                        u ||
                        new (0, i.n)({
                            collection: r,
                            disabledKeys: s,
                            disabledBehavior: p,
                            ref: l,
                            collator: f,
                            layoutDelegate: c,
                            orientation: d,
                        }),
                    [u, c, r, s, l, f, p, d],
                ),
                { collectionProps: m } = (0, n.y)({ ...e, ref: l, selectionManager: t, keyboardDelegate: h });
            return { listProps: m };
        },
    },
);
