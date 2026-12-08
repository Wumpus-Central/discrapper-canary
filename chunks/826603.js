var n = e(855986),
    a = e(71393),
    r = e(927813),
    o = e(669610),
    l = e(988912),
    d = e(652215);
let A = 5 * r.A.Seconds.MINUTE,
    u = 15 * r.A.Seconds.SECOND,
    _ = (0, n.UT)(l.A, {
        getQueryId: d.fic.GAME_ORGANIZATION,
        get: (t) => l.A.getGameOrganizationByGuildId(t),
        load: (t) => {
            let i = a.A.getGuild(t);
            return null == i || null == i.linkedGameOrganization ? Promise.resolve(void 0) : (0, o.Gt)(t);
        },
        getIsLoading: (t) => l.A.isLoadingForGuild(t),
        getError: (t) => l.A.getErrorForGuild(t),
        staleAfter: A,
        failureStaleAfter: u,
    });
e.d(i, {}, { c: _ });
