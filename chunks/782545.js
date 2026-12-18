var a = s(477900);
s(582128);
var i = s(682163),
    t = s(817784),
    n = s(146587);
s.d(
    l,
    {},
    {
        A: function (e, l) {
            return [
                ...(null != e
                    ? [
                          {
                              label: n.intl.string(t.default.Bz4S5B),
                              options: [{ id: e.value, label: e.label, value: e.value, leading: e.leading }],
                          },
                      ]
                    : []),
                {
                    label: n.intl.string(t.default.Uugfhl),
                    options: l.map((e) => ({
                        id: e.id,
                        label: e.name,
                        value: e.id,
                        leading: (0, a.jsx)(i.Ay, { guild: e, size: i.Ay.Sizes.MINI, active: !0 }),
                    })),
                },
            ];
        },
    },
);
