var n = l(582128),
    r = l(136722),
    i = l(855986),
    a = l(778858),
    s = l(587895);
l(47167);
var u = l(734057);
l(808728);
var o = l(696451),
    d = l(317525),
    c = l(71393);
(l(576705), l(994500), l(351906));
var f = l(287809);
l(562153);
var h = l(488926);
l(644968);
var g = l(260498),
    m = l(246338),
    p = l(652215),
    v = l(215380),
    b = l(146587);
let x = r.kg(p.xBc.VIEW_CHANNEL, p.xBc.SEND_MESSAGES);
function y(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
l.d(
    t,
    {},
    {
        Q_: function (e, t, l, m) {
            let y,
                j = (0, i.bG)(
                    [g.Ay, s.A],
                    () => {
                        let t = g.Ay.getProject(e);
                        if (null == t) return null;
                        let n = (l ? t.preview_application_id : null) ?? t.application_id;
                        return s.A.getApplication(n)?.bot?.id ?? n;
                    },
                    [l, e],
                ),
                k = m.length > 0;
            n.useEffect(() => {
                k && null != t && null != j && !o.Ay.isMember(t, j) && a.A.requestMembersById(t, [j]);
            }, [j, t, k]);
            let A = (0, i.bG)(
                    [u.A, o.Ay, d.A, c.A],
                    () => {
                        if (null == t || 0 === m.length) return !1;
                        (c.A.getGuild(t), d.A.getSortedRoles(t));
                        let e = null != j && o.Ay.isMember(t, j);
                        return m.some((l) => {
                            let n = u.A.getChannel(l);
                            return (
                                null != n &&
                                !(function (e, t, l, n) {
                                    let i =
                                        e.type === p.rbe.GUILD_VOICE ||
                                        e.type === p.rbe.GUILD_STAGE_VOICE ||
                                        e.type === p.rbe.GUILD_CATEGORY
                                            ? p.xBc.VIEW_CHANNEL
                                            : x;
                                    if (null != l && n) return h.$3({ permission: i, user: l, context: e });
                                    let a = e.permissionOverwrites[t]?.deny ?? r.BY;
                                    return !r.X8(a, i);
                                })(n, t, j, e)
                            );
                        });
                    },
                    [j, m, t],
                ),
                w = (0, i.bG)(
                    [g.Ay, s.A, f.default],
                    () => {
                        if (!A) return null;
                        let t = g.Ay.getProject(e);
                        if (null == t) return null;
                        let n = l ? t.preview_application_id : null,
                            r = n ?? t.application_id,
                            i = s.A.getApplication(r),
                            a = null != j ? f.default.getUser(j) : null,
                            u = t.name.trim(),
                            o = "" !== u ? (null != n && n !== t.application_id ? `${u} (Preview)` : u) : null;
                        return a?.username ?? i?.bot?.username ?? i?.name ?? o;
                    },
                    [j, l, A, e],
                );
            return A
                ? null != (y = w?.trim()) && "" !== y
                    ? b.intl.formatToPlainString(v.default["6u+3yl"], { botName: y })
                    : b.intl.string(v.default.BudgU2)
                : void 0;
        },
        Sj: function (e, t, l) {
            let n = y(t);
            return 0 === n.length
                ? [...e]
                : [...n.map((t) => e.find((e) => e.id === t) ?? l(t)), ...e.filter((e) => !n.includes(e.id))];
        },
        TN: y,
        Tj: function (e, t) {
            return (0, i.bG)([g.Ay], () => (0, m.Ux)(g.Ay.getProject(e), t), [t, e]);
        },
        U5: function (e, t) {
            return t.length < 25 ? [...e] : e.map((e) => (t.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
