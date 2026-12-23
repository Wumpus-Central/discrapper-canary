t.d(
    n,
    {},
    {
        T: function (e, n) {
            let { personal: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (
                null != e &&
                null != n &&
                (n.activity !== e.mounts.activity || (!t && n.voiceChannel !== e.mounts.voiceChannel))
            );
        },
    },
);
