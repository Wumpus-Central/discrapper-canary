n.d(
    t,
    {},
    {
        T: function (e, t) {
            let { personal: n = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (
                null != e &&
                null != t &&
                (t.activity !== e.mounts.activity || (!n && t.voiceChannel !== e.mounts.voiceChannel))
            );
        },
    },
);
