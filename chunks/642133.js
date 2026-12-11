var i = n(855986),
    r = n(73153);
let a = {},
    s = {};
class l extends i.Ay.Store {
    static displayName = "GuildRoleMemberCountStore";
    getRoleMemberCount(e) {
        return null != e ? a[e] : null;
    }
    shouldFetch(e) {
        if (null == e) return !1;
        let t = s[e];
        return null == t || Date.now() - t > 12e4;
    }
}
let o = new l(r.h, {
    GUILD_ROLE_MEMBER_COUNT_FETCH_SUCCESS: function (e) {
        let { guildId: t, roleMemberCount: n } = e;
        ((a[t] = n), (s[t] = Date.now()));
    },
    GUILD_ROLE_MEMBER_COUNT_UPDATE: function (e) {
        let { guildId: t, roleId: n, count: i } = e,
            r = a[t];
        if (null == r) return !1;
        r[n] = i;
    },
    GUILD_ROLE_MEMBER_BULK_ADD: function (e) {
        let { guildId: t, roleId: n, added: i } = e,
            r = a[t];
        if (null == r || null == r[n]) return !1;
        let s = Object.keys(i).length;
        r[n] += s;
    },
    GUILD_ROLE_MEMBER_ADD: function (e) {
        let { guildId: t, roleId: n } = e,
            i = a[t];
        if (null == i || null == i[n]) return !1;
        i[n] = i[n] + 1;
    },
    GUILD_ROLE_MEMBER_REMOVE: function (e) {
        let { guildId: t, roleId: n } = e,
            i = a[t];
        if (null == i || null == i[n]) return !1;
        i[n] = Math.max(i[n] - 1, 0);
    },
    GUILD_ROLE_CREATE: function (e) {
        let { guildId: t, role: n } = e;
        (null == a[t] && (a[t] = {}), (a[t][n.id] = 0));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        (delete a[t.id], delete s[t.id]);
    },
});
n.d(t, {}, { A: o });
