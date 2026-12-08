t.d(
    n,
    {},
    {
        A: function (e) {
            let { memberCount: n, maxMembers: t } = e;
            return null != n && null != t && n >= t;
        },
    },
);
