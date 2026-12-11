var n = e(855986),
    a = e(73153),
    r = e(951217);
let o = {},
    l = {},
    d = {},
    A = {};
function u(t) {
    ((d[t.id] = t), (A[t.guildId] = t), delete l[t.guildId], delete o[t.guildId]);
}
function _(t) {
    (delete d[t.id], delete A[t.guildId], delete l[t.guildId], delete o[t.guildId]);
}
function c(t) {
    let { gameOrganization: i } = t;
    u(i);
}
class g extends n.Ay.Store {
    static displayName = "GameOrganizationStore";
    getGameOrganization(t) {
        return d[t];
    }
    getGameOrganizationByGuildId(t) {
        return null == t ? null : (A[t] ?? null);
    }
    isLoadingForGuild(t) {
        return null != t && (o[t] ?? !1);
    }
    getErrorForGuild(t) {
        return null == t ? null : (l[t] ?? null);
    }
}
let I = new g(a.h, {
    GAME_ORGANIZATION_FETCH_START: function (t) {
        let { guildId: i } = t;
        o[i] = !0;
    },
    GAME_ORGANIZATION_FETCH_SUCCESS: c,
    GAME_ORGANIZATION_LINK_SUCCESS: c,
    GAME_ORGANIZATION_FETCH_FAILURE: function (t) {
        let { guildId: i, error: e } = t;
        (delete o[i], (l[i] = e));
    },
    GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function (t) {
        let {
                invite: { game_organization: i },
            } = t,
            e = (0, r.p)(i);
        (u(e), delete l[e.guildId]);
    },
    GUILD_UPDATE: function (t) {
        let { guild: i } = t,
            e = A[i.id];
        return (
            null != e &&
            (i.linked_game_organization?.application_id !== e.applicationId ||
                i.linked_game_organization?.game_organization_id !== e?.id) &&
            (_(e), !0)
        );
    },
    GUILD_DELETE: function (t) {
        let { guild: i } = t,
            e = A[i.id];
        return null != e && (_(e), !0);
    },
});
e.d(i, {}, { A: I });
