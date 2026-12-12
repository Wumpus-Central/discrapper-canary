var l = u(855986),
    n = u(722701);
u.d(
    e,
    {},
    {
        A: function (t) {
            return (0, l.bG)(
                [n.A],
                () => {
                    let e = null == t ? null : n.A.getPublishStatus(t);
                    return e?.externalApp != null && !0 !== e.externalAppDisabled;
                },
                [t],
            );
        },
    },
);
