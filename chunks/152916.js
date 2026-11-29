var l = n(625180),
    u = n(620999),
    a = n(165610),
    d = n(258576),
    i = n(792996);
n.d(
    t,
    {},
    {
        A: function (e) {
            if (!(0, a.x1)(e) || !(0, u.v)(e)) return null;
            let { userMuted: t } = e.data;
            return {
                muted: t,
                label: i.intl.string(t ? d.default.bd0Ufh : d.default.dxBzpe),
                toggle: () => l.A.setFrameUserMuted(e.id, !t),
            };
        },
    },
);
