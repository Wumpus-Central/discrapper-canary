var n = l(582128),
    i = l(136722),
    r = l(855986),
    a = l(778858),
    s = l(587895);
l(47167);
var u = l(734057);
l(808728);
var o = l(696451),
    d = l(317525),
    c = l(71393);
(l(576705), l(994500), l(351906), l(287809), l(562153));
var f = l(488926);
l(644968);
var p = l(260498),
    h = l(246338),
    m = l(652215);
let g = i.kg(m.xBc.VIEW_CHANNEL, m.xBc.SEND_MESSAGES);
function v(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
l.d(
    t,
    {},
    {
        Q_: function (e, t, l, h) {
            let v = (0, r.bG)(
                    [p.Ay, s.A],
                    () => {
                        let t = p.Ay.getProject(e);
                        if (null == t) return null;
                        let n = (l ? t.preview_application_id : null) ?? t.application_id;
                        return s.A.getApplication(n)?.bot?.id ?? n;
                    },
                    [l, e],
                ),
                b = h.length > 0;
            return (
                n.useEffect(() => {
                    b && null != t && null != v && !o.Ay.isMember(t, v) && a.A.requestMembersById(t, [v]);
                }, [v, t, b]),
                (0, r.bG)(
                    [u.A, o.Ay, d.A, c.A],
                    () => {
                        if (null == t || 0 === h.length) return !1;
                        (c.A.getGuild(t), d.A.getSortedRoles(t));
                        let e = null != v && o.Ay.isMember(t, v);
                        return h.some((l) => {
                            let n = u.A.getChannel(l);
                            return (
                                null != n &&
                                !(function (e, t, l, n) {
                                    let r =
                                        e.type === m.rbe.GUILD_VOICE ||
                                        e.type === m.rbe.GUILD_STAGE_VOICE ||
                                        e.type === m.rbe.GUILD_CATEGORY
                                            ? m.xBc.VIEW_CHANNEL
                                            : g;
                                    if (null != l && n) return f.$3({ permission: r, user: l, context: e });
                                    let a = e.permissionOverwrites[t]?.deny ?? i.BY;
                                    return !i.X8(a, r);
                                })(n, t, v, e)
                            );
                        });
                    },
                    [v, h, t],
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
            return (0, r.bG)([p.Ay], () => (0, h.Ux)(p.Ay.getProject(e), t), [t, e]);
        },
        U5: function (e, t) {
            return t.length < 25 ? [...e] : e.map((e) => (t.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
