var l = n(582128),
    r = n(136722),
    i = n(855986),
    a = n(778858),
    s = n(587895);
n(47167);
var u = n(734057);
n(808728);
var o = n(696451),
    c = n(317525),
    d = n(71393);
(n(576705), n(994500), n(351906), n(287809), n(562153));
var f = n(488926);
n(644968);
var h = n(260498),
    p = n(722701),
    g = n(533835),
    m = n(246338),
    b = n(652215),
    v = n(215380),
    A = n(146587);
let y = r.kg(b.xBc.VIEW_CHANNEL, b.xBc.SEND_MESSAGES);
function x(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
n.d(
    t,
    {},
    {
        Q_: function (e, t, n, r, m) {
            let x = (0, i.bG)(
                    [h.Ay, p.A, s.A],
                    () => {
                        var t;
                        let l;
                        if (null == m) return null;
                        let r = h.Ay.getProject(e);
                        if (null == r) return null;
                        let i = p.A.getPublishStatus(r.id)?.publishState ?? null,
                            a =
                                ((t = (0, g.o)(r, i)),
                                (l = n && null != r.preview_guild_id && r.preview_guild_id !== r.guild_id),
                                n && null != r.preview_application_id && (!t || l)
                                    ? r.preview_application_id
                                    : r.application_id);
                        return s.A.getApplication(a)?.bot?.id ?? a;
                    },
                    [m, n, e],
                ),
                _ = null != m && r.length > 0;
            return (
                l.useEffect(() => {
                    _ && null != t && null != x && !o.Ay.isMember(t, x) && a.A.requestMembersById(t, [x]);
                }, [x, t, _]),
                (0, i.bG)(
                    [u.A, o.Ay, c.A, d.A],
                    () =>
                        null != m &&
                        null != t &&
                        null != x &&
                        0 !== r.length &&
                        (d.A.getGuild(t),
                        c.A.getSortedRoles(t),
                        !!o.Ay.isMember(t, x) &&
                            r.some((e) => {
                                let t,
                                    n = u.A.getChannel(e);
                                return (
                                    null != n &&
                                    ((t = "view" === m || n.type === b.rbe.GUILD_CATEGORY ? b.xBc.VIEW_CHANNEL : y),
                                    !f.$3({ permission: t, user: x, context: n }))
                                );
                            })),
                    [x, m, r, t],
                ) && null != m
                    ? (function (e) {
                          let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                              n = Math.max(1, t);
                          return A.intl.formatToPlainString("view" === e ? v.default.TTkpzz : v.default.BudgU2, {
                              count: n,
                          });
                      })(m, r.length)
                    : void 0
            );
        },
        Sj: function (e, t, n) {
            let l = x(t);
            return 0 === l.length
                ? [...e]
                : [...l.map((t) => e.find((e) => e.id === t) ?? n(t)), ...e.filter((e) => !l.includes(e.id))];
        },
        TN: x,
        Tj: function (e, t) {
            return (0, i.bG)([h.Ay], () => (0, m.Ux)(h.Ay.getProject(e), t), [t, e]);
        },
        U5: function (e, t) {
            return t.length < 25 ? [...e] : e.map((e) => (t.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
