var n = t(582128),
    a = t(136722),
    i = t(855986),
    r = t(778858),
    s = t(587895);
t(47167);
var u = t(734057);
t(808728);
var o = t(696451),
    d = t(317525),
    c = t(71393);
(t(994500), t(351906), t(287809), t(562153));
var f = t(488926);
t(644968);
var p = t(260498),
    m = t(246338),
    v = t(652215);
let h = a.kg(v.xBc.VIEW_CHANNEL, v.xBc.SEND_MESSAGES);
function g(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
t.d(
    l,
    {},
    {
        Q_: function (e, l, t, m) {
            let g = (0, i.bG)(
                    [p.Ay, s.A],
                    () => {
                        let l = p.Ay.getProject(e);
                        if (null == l) return null;
                        let n = (t ? l.preview_application_id : null) ?? l.application_id;
                        return s.A.getApplication(n)?.bot?.id ?? n;
                    },
                    [t, e],
                ),
                b = m.length > 0;
            return (
                n.useEffect(() => {
                    b && null != l && null != g && !o.Ay.isMember(l, g) && r.A.requestMembersById(l, [g]);
                }, [g, l, b]),
                (0, i.bG)(
                    [u.A, o.Ay, d.A, c.A],
                    () => {
                        if (null == l || 0 === m.length) return !1;
                        (c.A.getGuild(l), d.A.getSortedRoles(l));
                        let e = null != g && o.Ay.isMember(l, g);
                        return m.some((t) => {
                            let n = u.A.getChannel(t);
                            return (
                                null != n &&
                                !(function (e, l, t, n) {
                                    let i =
                                        e.type === v.rbe.GUILD_VOICE || e.type === v.rbe.GUILD_STAGE_VOICE
                                            ? v.xBc.VIEW_CHANNEL
                                            : h;
                                    if (null != t && n) return f.$3({ permission: i, user: t, context: e });
                                    let r = e.permissionOverwrites[l]?.deny ?? a.BY;
                                    return !a.X8(r, i);
                                })(n, l, g, e)
                            );
                        });
                    },
                    [g, m, l],
                )
            );
        },
        Sj: function (e, l, t) {
            let n = g(l);
            return 0 === n.length
                ? [...e]
                : [...n.map((l) => e.find((e) => e.id === l) ?? t(l)), ...e.filter((e) => !n.includes(e.id))];
        },
        TN: g,
        Tj: function (e, l) {
            return (0, i.bG)([p.Ay], () => (0, m.Ux)(p.Ay.getProject(e), l), [l, e]);
        },
        U5: function (e, l) {
            return l.length < 25 ? [...e] : e.map((e) => (l.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
