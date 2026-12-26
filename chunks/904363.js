var n = t(477900),
    r = t(582128),
    a = t(545442),
    i = t(644968),
    s = t(652215);
t.d(
    l,
    {},
    {
        A: function (e) {
            let l = (0, i.qm)(e);
            return r.useMemo(
                () =>
                    l.map((e) => ({
                        key: e.id,
                        id: e.id,
                        label: e.name,
                        value: e.id,
                        leading: () => (0, n.jsx)(a.R, { color: e.colorString ?? s.TpD, colors: e.colorStrings }),
                    })),
                [l],
            );
        },
    },
);
