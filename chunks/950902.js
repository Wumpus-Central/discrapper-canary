var l = n(582128),
    r = n(136722),
    i = n(855986),
    a = n(778858),
    u = n(587895);
n(47167);
var s = n(734057);
n(808728);
var o = n(696451),
    c = n(317525),
    d = n(71393);
(n(576705), n(994500), n(351906));
var f = n(287809);
n(562153);
var h = n(488926);
n(644968);
var p = n(260498),
    g = n(246338),
    m = n(652215),
    b = n(215380),
    v = n(146587);
let A = r.kg(m.xBc.VIEW_CHANNEL, m.xBc.SEND_MESSAGES);
function y(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
n.d(
    t,
    {},
    {
        Q_: function (e, t, n, g) {
            let y,
                x = (0, i.bG)(
                    [p.Ay, u.A],
                    () => {
                        let t = p.Ay.getProject(e);
                        if (null == t) return null;
                        let l = (n ? t.preview_application_id : null) ?? t.application_id;
                        return u.A.getApplication(l)?.bot?.id ?? l;
                    },
                    [n, e],
                ),
                _ = g.length > 0;
            l.useEffect(() => {
                _ && null != t && null != x && !o.Ay.isMember(t, x) && a.A.requestMembersById(t, [x]);
            }, [x, t, _]);
            let j = (0, i.bG)(
                    [s.A, o.Ay, c.A, d.A],
                    () => {
                        if (null == t || 0 === g.length) return !1;
                        (d.A.getGuild(t), c.A.getSortedRoles(t));
                        let e = null != x && o.Ay.isMember(t, x);
                        return g.some((n) => {
                            let l = s.A.getChannel(n);
                            return (
                                null != l &&
                                !(function (e, t, n, l) {
                                    let i =
                                        e.type === m.rbe.GUILD_VOICE ||
                                        e.type === m.rbe.GUILD_STAGE_VOICE ||
                                        e.type === m.rbe.GUILD_CATEGORY
                                            ? m.xBc.VIEW_CHANNEL
                                            : A;
                                    if (null != n && l) return h.$3({ permission: i, user: n, context: e });
                                    let a = e.permissionOverwrites[t]?.deny ?? r.BY;
                                    return !r.X8(a, i);
                                })(l, t, x, e)
                            );
                        });
                    },
                    [x, g, t],
                ),
                k = (0, i.bG)(
                    [p.Ay, u.A, f.default],
                    () => {
                        if (!j) return null;
                        let t = p.Ay.getProject(e);
                        if (null == t) return null;
                        let l = n ? t.preview_application_id : null,
                            r = l ?? t.application_id,
                            i = u.A.getApplication(r),
                            a = null != x ? f.default.getUser(x) : null,
                            s = t.name.trim(),
                            o = "" !== s ? (null != l && l !== t.application_id ? `${s} (Preview)` : s) : null;
                        return a?.username ?? i?.bot?.username ?? i?.name ?? o;
                    },
                    [x, n, j, e],
                );
            return j
                ? null != (y = k?.trim()) && "" !== y
                    ? v.intl.formatToPlainString(b.default["6u+3yl"], { botName: y })
                    : v.intl.string(b.default.BudgU2)
                : void 0;
        },
        Sj: function (e, t, n) {
            let l = y(t);
            return 0 === l.length
                ? [...e]
                : [...l.map((t) => e.find((e) => e.id === t) ?? n(t)), ...e.filter((e) => !l.includes(e.id))];
        },
        TN: y,
        Tj: function (e, t) {
            return (0, i.bG)([p.Ay], () => (0, g.Ux)(p.Ay.getProject(e), t), [t, e]);
        },
        U5: function (e, t) {
            return t.length < 25 ? [...e] : e.map((e) => (t.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
