t.d(n, { Ay: () => N, sX: () => b, e$: () => p });
var i = t(855986),
    l = t(927813),
    r = t(664947),
    a = t(73153),
    u = t(951217),
    o = t(653868),
    A = t(652215);
let d = [],
    s = new Map(),
    g = null;
function c(e) {
    return { organization: (0, u.p)(e.game_organization), application: (0, o.Xw)(e.application) };
}
class f extends i.Ay.Store {
    static displayName = "InvitableGameOrganizationStore";
    getInvitableGameOrganizations(e) {
        let n = A.fic.INVITABLE_GAME_ORGANIZATIONS(e);
        return null == n ? d : (s.get(n) ?? g);
    }
}
let I = new f(a.h, {
    INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { guildIds: n, gameOrganizations: t } = e,
            i = A.fic.INVITABLE_GAME_ORGANIZATIONS(n);
        if (null == i) return !1;
        ((g = t.map(c)), s.set(i, g));
    },
    LOGOUT: function () {
        if (null == g) return !1;
        (s.clear(), (g = null));
    },
});
var m = t(489452),
    _ = t(931937),
    y = t(989683);
let G = 221552 == t.j ? [] : null,
    b = (0, i.UT)(I, {
        getQueryId: A.fic.INVITABLE_GAME_ORGANIZATIONS,
        staleAfter: l.A.Seconds.MINUTE,
        failureStaleAfter: l.A.Seconds.MINUTE,
        retryConfig: { retryableErrors: m.A },
        get: (e) => I.getInvitableGameOrganizations(e),
        load: async (e) => {
            await r.A.fetchInvitableGameOrganizations(e);
        },
    });
function N(e) {
    return b((0, _.A)(e));
}
function p(e, n) {
    let t = (0, y.Ay)(e, n),
        i = (0, _.A)(n),
        { data: l } = b(t ? i : G);
    return (
        t &&
        (null == l ||
            l.some((n) => {
                let { organization: t } = n;
                return t.guildId === e.id;
            }))
    );
}
