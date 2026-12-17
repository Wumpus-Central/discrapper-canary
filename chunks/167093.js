var i = n(371444),
    r = n(847490);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            return e.isGameInvitesChannel()
                ? (0, r.$)()
                    ? (t ?? (e.defaultForumLayout === i.C.LIST ? i.C.LIST : i.C.GRID))
                    : i.C.GRID
                : (t ?? e.getDefaultLayout());
        },
    },
);
