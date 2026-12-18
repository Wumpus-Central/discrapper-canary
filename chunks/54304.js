var i = n(855986),
    r = n(50268),
    a = n(317525),
    s = n(71393),
    l = n(576705),
    o = n(120747),
    d = n(652215),
    u = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { guildId: t, roleId: n, targetChannelId: c } = e,
                _ = (0, r.A)({ id: n, label: u.intl.string(u.t.sMsaLg) }),
                { role: E, canManageRoles: f } = (0, i.cf)(
                    [a.A, s.A, l.A],
                    () => {
                        let e = s.A.getGuild(t);
                        return {
                            role: null != t && null != n ? a.A.getRole(t, n) : void 0,
                            canManageRoles: null != e && l.A.can(d.xBc.MANAGE_ROLES, e),
                        };
                    },
                    [t, n],
                ),
                A = (0, o.A)({
                    targetChannelId: c,
                    mention: null != E && null != n ? { display: `@${E.name}`, raw: `<@&${n}>` } : null,
                });
            return {
                role: E,
                copyIdItem: _,
                mentionItem: A,
                canManageRoles: f,
                hasItems: null != E && (null != A || f || null != _),
            };
        },
    },
);
