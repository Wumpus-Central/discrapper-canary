var n = e(582128),
    t = e(855986),
    r = e(627363),
    i = e(587895),
    d = e(945810),
    o = e(696451),
    c = e(71393),
    a = e(576705),
    s = e(287809),
    A = e(661191),
    p = e(499466),
    f = e(781105),
    g = e(233470),
    y = e(260498),
    I = e(652215);
function b(l, u) {
    let { autoTrackExposure: e = !0 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if (null == l) return !1;
    if ((0, y.PV)(l)) return !0;
    if ("user" === l.install_scope || !(0, y.jf)(l) || null == l.guild_id) return !1;
    let n = c.A.getGuild(l.guild_id);
    if (null == n || !(e ? (0, p.L0)({ guildId: n.id, location: u }) : (0, p.cx)(n.id, u))) return !1;
    let t = l.collaborator_role_ids ?? [];
    if (t.length > 0) {
        let l = A.default.castGuildIdAsEveryoneGuildRoleId(n.id),
            u = o.Ay.getSelfMember(n.id)?.roles ?? [];
        return t.some((e) => e === l || u.includes(e));
    }
    return a.A.can(I.xBc.MANAGE_GUILD, n);
}
e.d(
    u,
    {},
    {
        A: b,
        h: function (l) {
            let { applicationId: u, projectId: e, botUser: A, shouldFetch: I = !1, location: h } = l,
                j = (0, p.TW)(h, { autoTrackExposure: !1 });
            (0, f.NJ)(!1, h, { autoTrackExposure: !1 });
            let G = j && !0,
                _ = null != A && A.bot && !A.isNonUserBot() ? A.id : null,
                k = (0, t.bG)(
                    [i.A],
                    () => (G ? (null != u ? u : null == _ ? null : (i.A.getAppIdForBotUserId(_) ?? _)) : null),
                    [G, u, _],
                ),
                B = (0, t.bG)(
                    [y.Ay, i.A],
                    () =>
                        G
                            ? null != e
                                ? e
                                : null == k
                                  ? null
                                  : (i.A.getApplication(k)?.conjureProjectId ??
                                    y.Ay.findProjectByApplicationId(k)?.id ??
                                    null)
                            : null,
                    [G, e, k],
                ),
                E = (0, r.YY)(I && G && null == B ? k : null).data,
                P = B ?? E?.conjureProjectId ?? null;
            return (
                (0, p.TW)(h, { autoTrackExposure: j && null != P }),
                (0, f.NJ)(!1, h),
                n.useEffect(() => {
                    I && G && null != P && (0, g.tF)([P]);
                }, [I, G, P]),
                (0, t.bG)(
                    [y.Ay, c.A, o.Ay, a.A, s.default, d.Bt],
                    () => {
                        if (!G) return null;
                        let l = null != P ? y.Ay.getProject(P) : null != k ? y.Ay.findProjectByApplicationId(k) : null;
                        return b(l, h) ? l : null;
                    },
                    [G, P, k, h],
                )
            );
        },
    },
);
