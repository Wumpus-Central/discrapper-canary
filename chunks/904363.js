var n = l(477900),
    i = l(582128),
    a = l(545442),
    r = l(644968),
    s = l(652215);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.qm)(e);
            return i.useMemo(
                () =>
                    t.map((e) => ({
                        key: e.id,
                        id: e.id,
                        label: e.name,
                        value: e.id,
                        leading: () => (0, n.jsx)(a.R, { color: e.colorString ?? s.TpD, colors: e.colorStrings }),
                    })),
                [t],
            );
        },
    },
);
