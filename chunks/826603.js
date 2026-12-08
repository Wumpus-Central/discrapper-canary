var n = i(855986),
    r = i(71393),
    l = i(927813),
    a = i(669610),
    o = i(988912),
    d = i(652215);
let u = 5 * l.A.Seconds.MINUTE,
    c = 15 * l.A.Seconds.SECOND,
    A = (0, n.UT)(o.A, {
        getQueryId: d.fic.GAME_ORGANIZATION,
        get: (t) => o.A.getGameOrganizationByGuildId(t),
        load: (t) => {
            let e = r.A.getGuild(t);
            return null == e || null == e.linkedGameOrganization ? Promise.resolve(void 0) : (0, a.Gt)(t);
        },
        getIsLoading: (t) => o.A.isLoadingForGuild(t),
        getError: (t) => o.A.getErrorForGuild(t),
        staleAfter: u,
        failureStaleAfter: c,
    });
i.d(e, {}, { c: A });
