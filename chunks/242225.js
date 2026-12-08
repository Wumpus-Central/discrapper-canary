t.d(
    n,
    {},
    {
        A: function (e, n, t) {
            return null != e && e.id !== n && !e.bot && !e.isSystemUser() && !t.isBlockedOrIgnored(e.id);
        },
    },
);
