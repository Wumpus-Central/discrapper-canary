t.d(n, { A: () => b, s: () => G });
var i = t(855986),
    r = t(927813),
    l = t(664947),
    a = t(73153),
    u = t(951217),
    o = t(653868),
    A = t(652215);
let s = [],
    d = new Map(),
    g = null;
function c(e) {
    return { organization: (0, u.p)(e.game_organization), application: (0, o.Xw)(e.application) };
}
class f extends i.Ay.Store {
    static displayName = "InvitableGameOrganizationStore";
    getInvitableGameOrganizations(e) {
        let n = A.fic.INVITABLE_GAME_ORGANIZATIONS(e);
        return null == n ? s : (d.get(n) ?? g);
    }
}
let I = new f(a.h, {
    INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { guildIds: n, gameOrganizations: t } = e,
            i = A.fic.INVITABLE_GAME_ORGANIZATIONS(n);
        if (null == i) return !1;
        ((g = t.map(c)), d.set(i, g));
    },
    LOGOUT: function () {
        if (null == g) return !1;
        (d.clear(), (g = null));
    },
});
var m = t(489452),
    _ = t(931937);
let G = (0, i.UT)(I, {
    getQueryId: A.fic.INVITABLE_GAME_ORGANIZATIONS,
    staleAfter: r.A.Seconds.MINUTE,
    failureStaleAfter: r.A.Seconds.MINUTE,
    retryConfig: { retryableErrors: m.A },
    get: (e) => I.getInvitableGameOrganizations(e),
    load: async (e) => {
        await l.A.fetchInvitableGameOrganizations(e);
    },
});
function b(e) {
    return G((0, _.A)(e));
}
