var n = i(855986),
    r = i(73153),
    l = i(951217);
let a = {},
    o = {},
    d = {},
    u = {},
    c = {};
function A(t) {
    ((d[t.id] = t), (u[t.guildId] = t), delete o[t.guildId], delete a[t.guildId]);
}
function _(t) {
    (delete d[t.id], delete u[t.guildId], delete c[t.guildId], delete o[t.guildId], delete a[t.guildId]);
}
class I extends n.Ay.Store {
    static displayName = "GameOrganizationStore";
    getGameOrganization(t) {
        return d[t];
    }
    getGameOrganizationByGuildId(t) {
        return null == t ? null : (u[t] ?? null);
    }
    getDisplayNounByGuildId(t) {
        return null == t ? null : (c[t] ?? null);
    }
    isLoadingForGuild(t) {
        return null != t && (a[t] ?? !1);
    }
    getErrorForGuild(t) {
        return null == t ? null : (o[t] ?? null);
    }
}
let g = new I(r.h, {
    GAME_ORGANIZATION_FETCH_START: function (t) {
        let { guildId: e } = t;
        a[e] = !0;
    },
    GAME_ORGANIZATION_FETCH_SUCCESS: function (t) {
        let { gameOrganization: e, displayNoun: i } = t;
        (A(e), (c[e.guildId] = i));
    },
    GAME_ORGANIZATION_FETCH_FAILURE: function (t) {
        let { guildId: e, error: i } = t;
        (delete a[e], (o[e] = i));
    },
    GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function (t) {
        let {
                invite: { game_organization: e, application_config: i },
            } = t,
            n = (0, l.p)(e);
        (A(n), null != i && (c[n.guildId] = i.display_noun), delete o[n.guildId]);
    },
    GUILD_UPDATE: function (t) {
        let { guild: e } = t,
            i = u[e.id];
        return (
            null != i &&
            (e.linked_game_organization?.application_id !== i.applicationId ||
                e.linked_game_organization?.game_organization_id !== i?.id) &&
            (_(i), !0)
        );
    },
    GUILD_DELETE: function (t) {
        let { guild: e } = t,
            i = u[e.id];
        return null != i && (_(i), !0);
    },
});
i.d(e, {}, { A: g });
