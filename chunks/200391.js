var u = t(855986),
    n = t(722701);
t.d(
    e,
    {},
    {
        A: function (l) {
            return (0, u.bG)(
                [n.A],
                () => {
                    let e = null == l ? null : n.A.getPublishStatus(l);
                    return e?.externalApp != null && !0 !== e.externalAppDisabled;
                },
                [l],
            );
        },
    },
);
