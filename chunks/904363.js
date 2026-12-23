var n = t(477900),
    r = t(582128),
    i = t(545442),
    a = t(644968),
    s = t(652215);
t.d(
    l,
    {},
    {
        A: function (e) {
            let l = (0, a.qm)(e);
            return r.useMemo(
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
