var i = n(855986),
    r = n(73153),
    a = n(673383);
let s = { displayNoun: a.XG.GUILD, characterMode: a.Wy.SINGLE },
    l = new Map();
function o(e, t) {
    let n = l.get(e);
    return (
        (n?.displayNoun !== t.display_noun || n?.characterMode !== t.character_mode) &&
        ((l = new Map(l)).set(e, { displayNoun: t.display_noun, characterMode: t.character_mode }), !0)
    );
}
function d(e) {
    let { gameOrganization: t, applicationConfig: n } = e;
    return o(t.applicationId, n);
}
class u extends i.Ay.OfflineCacheStore {
    static displayName = "GameOrganizationApplicationConfigStore";
    static persistKey = "GameOrganizationApplicationConfigStore";
    initialize(e) {
        l = new Map(Object.entries(e ?? {}));
    }
    getUserAgnosticState() {
        return Object.fromEntries(l);
    }
    getConfigs() {
        return l;
    }
    getConfig(e) {
        return (null == e ? void 0 : l.get(e)) ?? s;
    }
}
let c = new u(r.h, {
    GAME_ORGANIZATION_LINK_SUCCESS: d,
    GAME_ORGANIZATION_FETCH_SUCCESS: d,
    LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { applicationId: t, applicationConfig: n } = e;
        return o(t, n);
    },
    GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function (e) {
        let { invite: t } = e;
        return o(t.application.id, t.application_config);
    },
    INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS: function (e) {
        let { gameOrganizations: t } = e,
            n = !1;
        for (let e of t) o(e.application.id, e.application_config) && (n = !0);
        return n;
    },
});
n.d(t, {}, { A: c });
