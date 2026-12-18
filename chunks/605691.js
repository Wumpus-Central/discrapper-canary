var i = a(477900),
    e = a(582128),
    l = a(192308),
    r = a(477782),
    o = a(308528),
    s = a(994500),
    d = a(287809),
    u = a(47167),
    c = a(146587);
a.d(
    n,
    {},
    {
        A: function (t, n) {
            let h = e.useCallback(() => {
                let e = (0, u.m1)(t, d.default, s.A),
                    r = c.intl.formatToPlainString(c.t.hJ5Ap4, { name: e }),
                    h = c.intl.format(c.t.SSIVOu, { name: e });
                function f(a) {
                    let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    o.default.closePrivateChannel(t.id, n, i);
                }
                (t.isManaged() &&
                    ((r = c.intl.formatToPlainString(c.t.hVGjEW, { name: e })),
                    (h = c.intl.format(c.t.IK1Qvs, { name: e }))),
                    (0, l.mM)(async () => {
                        let { default: t } = await Promise.all([a.e(446215), a.e(137803)]).then(a.bind(a, 925785));
                        return (n) => (0, i.jsx)(t, { title: r, body: h, onSubmit: f, ...n });
                    }));
            }, [t, n]);
            return (0, i.jsx)(r.Dr, {
                id: "leave-channel",
                label: c.intl.string(c.t["26C4oi"]),
                action: h,
                color: "danger",
            });
        },
    },
);
