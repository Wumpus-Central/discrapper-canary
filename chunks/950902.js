var n = t(582128),
    a = t(136722),
    r = t(855986),
    i = t(778858),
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
var m = t(260498),
    h = t(246338),
    p = t(652215);
let v = a.kg(p.xBc.VIEW_CHANNEL, p.xBc.SEND_MESSAGES);
function g(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
t.d(
    l,
    {},
    {
        Q_: function (e, l, t, h) {
            let g = (0, r.bG)(
                    [m.Ay, s.A],
                    () => {
                        let l = m.Ay.getProject(e);
                        if (null == l) return null;
                        let n = (t ? l.preview_application_id : null) ?? l.application_id;
                        return s.A.getApplication(n)?.bot?.id ?? n;
                    },
                    [t, e],
                ),
                x = h.length > 0;
            return (
                n.useEffect(() => {
                    x && null != l && null != g && !o.Ay.isMember(l, g) && i.A.requestMembersById(l, [g]);
                }, [g, l, x]),
                (0, r.bG)(
                    [u.A, o.Ay, d.A, c.A],
                    () => {
                        if (null == l || 0 === h.length) return !1;
                        (c.A.getGuild(l), d.A.getSortedRoles(l));
                        let e = null != g && o.Ay.isMember(l, g);
                        return h.some((t) => {
                            let n = u.A.getChannel(t);
                            return (
                                null != n &&
                                !(function (e, l, t, n) {
                                    let r =
                                        e.type === p.rbe.GUILD_VOICE || e.type === p.rbe.GUILD_STAGE_VOICE
                                            ? p.xBc.VIEW_CHANNEL
                                            : v;
                                    if (null != t && n) return f.$3({ permission: r, user: t, context: e });
                                    let i = e.permissionOverwrites[l]?.deny ?? a.BY;
                                    return !a.X8(i, r);
                                })(n, l, g, e)
                            );
                        });
                    },
                    [g, h, l],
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
            return (0, r.bG)([m.Ay], () => (0, h.Ux)(m.Ay.getProject(e), l), [l, e]);
        },
        U5: function (e, l) {
            return l.length < 25 ? [...e] : e.map((e) => (l.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
