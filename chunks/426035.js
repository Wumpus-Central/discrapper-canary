var i = n(136722),
    r = n(803306),
    a = n(587895),
    s = n(851767),
    l = n(808728),
    o = n(317525),
    d = n(71393),
    c = n(576705),
    u = n(814662),
    _ = n(246338),
    E = n(951178),
    A = n(652215);
function f(e) {
    return a.A.getApplication(e.application_id)?.bot?.id ?? e.application_id;
}
function h(e) {
    let t = e.preview_application_id;
    return null == t ? null : (a.A.getApplication(t)?.bot?.id ?? t);
}
function I(e, t) {
    if (null == t) return null;
    let n = s.A.getMutualGuilds(f(e));
    return null == n
        ? null
        : n.some((e) => {
              let { guild: n } = e;
              return n.id === t;
          });
}
function p(e, t) {
    if (!c.A.can(A.xBc.MANAGE_GUILD, t) || !c.A.can(A.xBc.MANAGE_ROLES, t)) return !1;
    let n = (function (e, t) {
        let n = o.A.getSortedRoles(t.id);
        function i(e) {
            return null == e ? void 0 : n.find((t) => t.tags?.bot_id === e);
        }
        return i(f(e)) ?? i(h(e));
    })(e, t);
    return null == n || c.A.isRoleHigher(t, c.A.getHighestRole(t), n);
}
function m(e, t, n) {
    if (!p(e, t)) return null;
    let r = c.A.getGuildPermissions(t) ?? i.BY;
    return (0, u.JV)(n, r.toString());
}
function g(e, t) {
    return l.A.getChannels(e)
        [l.I].map((e) => {
            let { channel: t } = e;
            return t;
        })
        .filter((e) => (0, _.us)(e) === t);
}
n.d(
    t,
    {},
    {
        AS: I,
        Du: f,
        P8: function (e, t, n) {
            let i = (0, u.Zu)(n);
            return null == i || null == t ? null : m(e, t, i);
        },
        cC: async function (e, t) {
            let n = [f(e), h(e)],
                i = await Promise.all(
                    n.map(async (e) => {
                        if (null == e) return !1;
                        try {
                            await (0, r.eO)(e, { withMutualGuilds: !0 });
                        } catch {
                            return null;
                        }
                        let n = s.A.getMutualGuilds(e);
                        return null == n
                            ? null
                            : n.some((e) => {
                                  let { guild: n } = e;
                                  return n.id === t;
                              });
                    }),
                );
            return !!i.includes(!0) || (!!i.includes(null) && null);
        },
        k5: p,
        kF: function (e) {
            if ("guild" !== e.install_scope || null == e.guild_id || null == d.A.getGuild(e.guild_id)) return null;
            let t = I(e, e.guild_id);
            return !0 === t || g(e.guild_id, e.application_id).length > 0
                ? "in_server"
                : (e.supported_surfaces?.length ?? 0) > 0 && ((0, E.Hv)(e) || !1 === t)
                  ? "not_in_server"
                  : null;
        },
        sD: m,
        ug: h,
        wv: function (e, t) {
            return (null != t && c.A.canManageUser(A.xBc.KICK_MEMBERS, t, e)) || c.A.can(A.xBc.MANAGE_GUILD, e);
        },
        xI: g,
    },
);
