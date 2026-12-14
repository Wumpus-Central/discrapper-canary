var n = l(582128),
    i = l(136722),
    a = l(855986),
    r = l(778858),
    u = l(587895);
l(47167);
var s = l(734057);
l(808728);
var o = l(696451),
    d = l(317525),
    c = l(71393);
(l(994500), l(351906), l(287809), l(562153));
var f = l(488926);
l(644968);
var m = l(260498),
    p = l(246338),
    h = l(652215);
let g = i.kg(h.xBc.VIEW_CHANNEL, h.xBc.SEND_MESSAGES);
function v(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
l.d(
    t,
    {},
    {
        Q_: function (e, t, l, p) {
            let v = (0, a.bG)(
                    [m.Ay, u.A],
                    () => {
                        let t = m.Ay.getProject(e);
                        if (null == t) return null;
                        let n = (l ? t.preview_application_id : null) ?? t.application_id;
                        return u.A.getApplication(n)?.bot?.id ?? n;
                    },
                    [l, e],
                ),
                b = p.length > 0;
            return (
                n.useEffect(() => {
                    b && null != t && null != v && !o.Ay.isMember(t, v) && r.A.requestMembersById(t, [v]);
                }, [v, t, b]),
                (0, a.bG)(
                    [s.A, o.Ay, d.A, c.A],
                    () => {
                        if (null == t || 0 === p.length) return !1;
                        (c.A.getGuild(t), d.A.getSortedRoles(t));
                        let e = null != v && o.Ay.isMember(t, v);
                        return p.some((l) => {
                            let n = s.A.getChannel(l);
                            return (
                                null != n &&
                                !(function (e, t, l, n) {
                                    let a =
                                        e.type === h.rbe.GUILD_VOICE || e.type === h.rbe.GUILD_STAGE_VOICE
                                            ? h.xBc.VIEW_CHANNEL
                                            : g;
                                    if (null != l && n) return f.$3({ permission: a, user: l, context: e });
                                    let r = e.permissionOverwrites[t]?.deny ?? i.BY;
                                    return !i.X8(r, a);
                                })(n, t, v, e)
                            );
                        });
                    },
                    [v, p, t],
                )
            );
        },
        Sj: function (e, t, l) {
            let n = v(t);
            return 0 === n.length
                ? [...e]
                : [...n.map((t) => e.find((e) => e.id === t) ?? l(t)), ...e.filter((e) => !n.includes(e.id))];
        },
        TN: v,
        Tj: function (e, t) {
            return (0, a.bG)([m.Ay], () => (0, p.Ux)(m.Ay.getProject(e), t), [t, e]);
        },
        U5: function (e, t) {
            return t.length < 25 ? [...e] : e.map((e) => (t.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
