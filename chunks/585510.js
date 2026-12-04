var i = n(136722),
    r = n(164636),
    l = n(617617),
    u = n(71393),
    s = n(576705),
    a = n(967198),
    o = n(287809),
    d = n(488926),
    E = n(661191),
    c = n(974103),
    _ = n(903093),
    R = n(610136),
    A = n(218113);
(n(652215),
    n.d(
        e,
        {},
        {
            Li: function (t) {
                let e = (0, r.bG)([u.A, s.A], () => {
                        let e = u.A.getGuild(t);
                        if (null == e) return !1;
                        let n = s.A.getGuildPermissions(e);
                        return null != n && i.X8(n, A.Sz);
                    }),
                    n = (0, r.bG)([R.A], () => (null != t ? R.A.getGuildIncident(t) : null)),
                    l = null != n && (0, _._J)(n);
                return { shouldShowIncidentActions: e, incidentData: n, isUnderLockdown: l };
            },
            _g: function (t) {
                return (0, r.bG)([s.A, u.A], () => {
                    let e = u.A.getGuild(t);
                    return (0, c.nc)(e, s.A);
                });
            },
            dj: function () {
                let t = (function (t) {
                        let e = o.default.getCurrentUser(),
                            n = R.A.getIncidentsByGuild();
                        for (let r of E.default.keys(n).map((t) => u.A.getGuild(t))) {
                            if (null == r) continue;
                            let l = n[r.id];
                            if (
                                !(null == l || (!(0, _.k$)(l) && !(0, _._J)(l)) || ((0, _._J)(l) && r.id !== t)) &&
                                i.X8(d.cc({ user: e, context: r, checkElevated: !1 }), A.Sz)
                            )
                                return r.id;
                        }
                        return null;
                    })(a.A.getGuildId()),
                    e = l.A.getGuildsProto() ?? {},
                    n = null != t ? e[t] : null,
                    r = null != n && n.disableRaidAlertNag;
                return { show: null != t && !r, guildId: t };
            },
        },
    ));
