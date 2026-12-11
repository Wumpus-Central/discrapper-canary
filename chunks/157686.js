var i = n(855986),
    r = n(73153);
let a = new Map();
function s(e, t) {
    var n;
    return (
        void 0 !== t &&
        ((n = a.get(e)),
        null == n || null == t
            ? n !== t
            : n.id !== t.id || n.name !== t.name || n.icon?.type !== t.icon?.type || n.icon?.value !== t.icon?.value) &&
        ((a = new Map(a)).set(e, t), !0)
    );
}
function l(e) {
    let { gameOrganization: t, game: n } = e;
    return s(t.applicationId, n);
}
class o extends i.Ay.Store {
    static displayName = "GameOrganizationGameStore";
    getGames() {
        return a;
    }
    getGame(e) {
        return (null == e ? void 0 : a.get(e)) ?? null;
    }
}
let d = new o(r.h, {
    GAME_ORGANIZATION_LINK_SUCCESS: l,
    GAME_ORGANIZATION_FETCH_SUCCESS: l,
    GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function (e) {
        let { invite: t } = e;
        return s(t.application.id, t.game);
    },
    INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { gameOrganizations: t } = e,
            n = !1;
        for (let e of t) s(e.application.id, e.game) && (n = !0);
        return n;
    },
});
n.d(t, {}, { A: d });
