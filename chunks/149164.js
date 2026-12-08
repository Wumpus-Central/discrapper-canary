t.d(n, { A: () => y, s: () => p });
var l = t(855986),
    i = t(927813),
    r = t(664947),
    a = t(73153),
    u = t(951217),
    o = t(653868),
    A = t(652215);
let s = [],
    d = new Map(),
    c = null;
function f(e) {
    return {
        organization: (0, u.p)(e.game_organization),
        application: (0, o.Xw)(e.application),
        displayNoun: e.application_config.display_noun ?? null,
    };
}
class g extends l.Ay.Store {
    static displayName = "InvitableGameOrganizationStore";
    getInvitableGameOrganizations(e) {
        let n = A.fic.INVITABLE_GAME_ORGANIZATIONS(e);
        return null == n ? s : (d.get(n) ?? c);
    }
}
let I = new g(a.h, {
    INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { guildIds: n, gameOrganizations: t } = e,
            l = A.fic.INVITABLE_GAME_ORGANIZATIONS(n);
        if (null == l) return !1;
        ((c = t.map(f)), d.set(l, c));
    },
    LOGOUT: function () {
        if (null == c) return !1;
        (d.clear(), (c = null));
    },
});
var _ = t(489452),
    m = t(931937);
let p = (0, l.UT)(I, {
    getQueryId: A.fic.INVITABLE_GAME_ORGANIZATIONS,
    staleAfter: i.A.Seconds.MINUTE,
    failureStaleAfter: i.A.Seconds.MINUTE,
    retryConfig: { retryableErrors: _.A },
    get: (e) => I.getInvitableGameOrganizations(e),
    load: async (e) => {
        await r.A.fetchInvitableGameOrganizations(e);
    },
});
function y(e) {
    return p((0, m.A)(e));
}
