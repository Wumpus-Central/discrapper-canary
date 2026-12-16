var n = l(477900),
    i = l(582128),
    r = l(545442),
    a = l(644968),
    s = l(652215);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, a.qm)(e);
            return i.useMemo(
                () =>
                    t.map((e) => ({
                        key: e.id,
                        id: e.id,
                        label: e.name,
                        value: e.id,
                        leading: () => (0, n.jsx)(r.R, { color: e.colorString ?? s.TpD, colors: e.colorStrings }),
                    })),
                [t],
            );
        },
    },
);
