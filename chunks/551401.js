var n = e(855986),
    a = e(71393),
    r = e(993304),
    o = e(988912);
e.d(
    i,
    {},
    {
        A: function (t) {
            return (0, n.bG)(
                [a.A, o.A, r.A],
                () =>
                    r.A.getConfig(
                        a.A.getGuild(t)?.linkedGameOrganization?.applicationId ??
                            o.A.getGameOrganizationByGuildId(t)?.applicationId,
                    ).displayNoun,
                [t],
            );
        },
    },
);
