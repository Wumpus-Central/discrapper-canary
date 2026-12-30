var n = l(477900),
    r = l(582128),
    a = l(545442),
    i = l(644968),
    s = l(652215);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.qm)(e);
            return r.useMemo(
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
