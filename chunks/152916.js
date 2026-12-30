var l = n(625180),
    r = n(620999),
    i = n(165610),
    a = n(215380),
    s = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            if (!(0, i.x1)(e) || !(0, r.v)(e)) return null;
            let { userMuted: t } = e.data;
            return {
                muted: t,
                label: s.intl.string(t ? a.default.bd0Ufh : a.default.dxBzpe),
                toggle: () => l.A.setFrameUserMuted(e.id, !t),
            };
        },
    },
);
