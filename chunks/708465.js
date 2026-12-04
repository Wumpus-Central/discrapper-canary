var i = n(855986),
    r = n(927813),
    a = n(664947),
    s = n(580583),
    l = n(489452),
    o = n(673383),
    d = n(652215);
let c = (0, i.UT)(s.A, {
    getQueryId: d.fic.GAME_ORGANIZATION_INVITE,
    staleAfter: 5 * r.A.Seconds.MINUTE,
    failureStaleAfter: 5 * r.A.Seconds.MINUTE,
    retryConfig: { retryableErrors: l.A },
    get: (e) => {
        if (null == e) return null;
        let t = s.A.getInvite(e);
        return t?.state === o.Zb.RESOLVED ? t : null;
    },
    load: async (e) => {
        null != e && (await a.A.resolveGameOrganizationInvite(e));
    },
});
n.d(t, {}, { i: c });
