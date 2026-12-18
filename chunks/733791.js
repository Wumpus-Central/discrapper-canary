n(321073);
var t = n(582128),
    u = n(435558),
    i = n(855986),
    r = n(778858),
    a = n(587895),
    p = n(47167),
    c = n(851767),
    o = n(808728),
    d = n(696451),
    s = n(71393),
    f = n(576705),
    A = n(994500),
    g = n(287809),
    m = n(722701),
    v = n(811587),
    _ = n(260498),
    h = n(951178),
    y = n(426035),
    b = n(652215),
    k = n(817784),
    w = n(146587);
let N = 221552 == n.j ? [_.Ay, s.A, o.A, d.Ay, c.A, a.A, f.A, g.default, A.A] : null;
function j(l) {
    return (0, p.m1)(l, g.default, A.A);
}
let P = 221552 == n.j ? [] : null;
n.d(
    e,
    {},
    {
        Bs: function (l) {
            var e;
            let n;
            return (
                (e = l),
                (n = (0, i.bG)(
                    [_.Ay, a.A, d.Ay, s.A],
                    () => {
                        let l = null == e ? null : _.Ay.getProject(e),
                            n = l?.guild_id;
                        if (null == l || null == n || null == s.A.getGuild(n)) return P;
                        let t = [(0, y.Du)(l), (0, y.ug)(l)].filter((l) => null != l && null == d.Ay.getMember(n, l));
                        return t.length > 0 ? [{ guildId: n, botUserIds: t }] : P;
                    },
                    [e],
                    u.isEqual,
                )),
                t.useEffect(() => {
                    for (let { guildId: l, botUserIds: e } of n) r.A.requestMembersById(l, e, !1);
                }, [n]),
                (0, i.bG)(
                    N,
                    () => {
                        let e = null == l ? null : _.Ay.getProject(l);
                        return null == e
                            ? null
                            : (function (l) {
                                  var e;
                                  let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.guild_id,
                                      t = null == n ? null : s.A.getGuild(n);
                                  if (null == t || ((e = l), t.id !== e.guild_id || "in_server" !== (0, y.kF)(e)))
                                      return null;
                                  let u = (0, y.xI)(t.id, l.application_id),
                                      i = u.filter((l) => f.A.can(b.xBc.MANAGE_CHANNELS, l));
                                  return {
                                      projectName: l.name,
                                      appName: a.A.getApplication(l.application_id)?.name ?? l.name,
                                      previewAppName:
                                          null == l.preview_application_id || t.id !== l.guild_id
                                              ? null
                                              : (a.A.getApplication(l.preview_application_id)?.name ??
                                                `${l.name} (Preview)`),
                                      guildId: t.id,
                                      guildName: t.name,
                                      channelNames: i.map(j),
                                      keptChannelNames: u.filter((l) => !i.includes(l)).map(j),
                                      canRemoveBot: (0, y.wv)(t, (0, y.Du)(l)),
                                      canRemovePreviewBot:
                                          null == l.preview_application_id || (0, y.wv)(t, (0, y.ug)(l)),
                                  };
                              })(e);
                    },
                    [l],
                    u.isEqual,
                )
            );
        },
        CU: function (l) {
            return (0, i.bG)(
                [_.Ay, m.A],
                () => {
                    var e;
                    let n = null == l ? null : _.Ay.getProject(l);
                    return (
                        null != n &&
                        ((e = m.A.getPublishStatus(n.id)),
                        "user" === n.install_scope && null != e && (0, v.lE)(e.publishState))
                    );
                },
                [l],
            );
        },
        G5: function (l) {
            if ("guild" === l.install_scope) return w.intl.string(k.default["6upWvS"]);
            let e = l.supported_surfaces?.includes(h.q7.PROFILE_WIDGET) === !0;
            return w.intl.string(e ? k.default["2v0NoQ"] : k.default.wve4kB);
        },
        J: function (l) {
            let { appName: e, guildName: n } = l;
            return w.intl.formatToPlainString(k.default["9CvVB9"], { app: e, server: n });
        },
        Mi: function (l) {
            let { keptChannelNames: e } = l;
            if (0 === e.length) return null;
            let n = new Intl.ListFormat(w.intl.currentLocale, { type: "conjunction" }).format(e.map((l) => `#${l}`));
            return w.intl.formatToPlainString(k.default.pE4Cec, { channels: n });
        },
        WX: function (l) {
            return l;
        },
        fI: function (l) {
            let e = [{ key: "project", kind: "project", label: l.projectName }];
            for (let n of l.channelNames) e.push({ key: `channel:${n}`, kind: "channel", label: `#${n}` });
            let n = (function (l) {
                let { previewAppName: e } = l;
                return null == e ? null : { key: "preview-app", kind: "app", label: e };
            })(l);
            return (null != n && e.push(n), e);
        },
        nO: function (l) {
            return (0, i.bG)(
                [_.Ay],
                () => {
                    let e = null == l ? null : _.Ay.getProject(l);
                    return null != e && (0, _.PV)(e) && "guild" === e.install_scope;
                },
                [l],
            );
        },
    },
);
