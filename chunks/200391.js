var u = t(855986),
    n = t(722701);
t.d(
    l,
    {},
    {
        A: function (e) {
            return (0, u.bG)(
                [n.A],
                () => {
                    let l = null == e ? null : n.A.getPublishStatus(e);
                    return l?.externalApp != null && !0 !== l.externalAppDisabled;
                },
                [e],
            );
        },
    },
);
