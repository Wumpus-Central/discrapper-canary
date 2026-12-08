var n = t(477900),
    a = t(582128),
    i = t(545442),
    r = t(644968),
    s = t(652215);
t.d(
    l,
    {},
    {
        A: function (e) {
            let l = (0, r.qm)(e);
            return a.useMemo(
                () =>
                    l.map((e) => ({
                        key: e.id,
                        id: e.id,
                        label: e.name,
                        value: e.id,
                        leading: () => (0, n.jsx)(i.R, { color: e.colorString ?? s.TpD, colors: e.colorStrings }),
                    })),
                [l],
            );
        },
    },
);
