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
    A = n(71393),
    f = n(576705),
    s = n(994500),
    m = n(287809),
    g = n(722701),
    v = n(811587),
    h = n(260498),
    _ = n(426035),
    y = n(652215),
    b = n(258576),
    k = n(792996);
let w = 221552 == n.j ? [h.Ay, A.A, o.A, d.Ay, c.A, a.A, f.A, m.default, s.A] : null;
function N(e) {
    return (0, p.m1)(e, m.default, s.A);
}
let j = 221552 == n.j ? [] : null;
n.d(
    l,
    {},
    {
        Bs: function (e) {
            var l;
            let n;
            return (
                (l = e),
                (n = (0, i.bG)(
                    [h.Ay, a.A, d.Ay, A.A],
                    () => {
                        let e = null == l ? null : h.Ay.getProject(l),
                            n = e?.guild_id;
                        if (null == e || null == n || null == A.A.getGuild(n)) return j;
                        let t = [(0, _.Du)(e), (0, _.ug)(e)].filter((e) => null != e && null == d.Ay.getMember(n, e));
                        return t.length > 0 ? [{ guildId: n, botUserIds: t }] : j;
                    },
                    [l],
                    u.isEqual,
                )),
                t.useEffect(() => {
                    for (let { guildId: e, botUserIds: l } of n) r.A.requestMembersById(e, l, !1);
                }, [n]),
                (0, i.bG)(
                    w,
                    () => {
                        let l = null == e ? null : h.Ay.getProject(e);
                        return null == l
                            ? null
                            : (function (e) {
                                  var l;
                                  let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.guild_id,
                                      t = null == n ? null : A.A.getGuild(n);
                                  if (null == t || ((l = e), t.id !== l.guild_id || "in_server" !== (0, _.kF)(l)))
                                      return null;
                                  let u = (0, _.xI)(t.id, e.application_id),
                                      i = u.filter((e) => f.A.can(y.xBc.MANAGE_CHANNELS, e));
                                  return {
                                      projectName: e.name,
                                      appName: a.A.getApplication(e.application_id)?.name ?? e.name,
                                      previewAppName:
                                          null == e.preview_application_id || t.id !== e.guild_id
                                              ? null
                                              : (a.A.getApplication(e.preview_application_id)?.name ??
                                                `${e.name} (Preview)`),
                                      guildId: t.id,
                                      guildName: t.name,
                                      channelNames: i.map(N),
                                      keptChannelNames: u.filter((e) => !i.includes(e)).map(N),
                                      canRemoveBot: (0, _.wv)(t, (0, _.Du)(e)),
                                      canRemovePreviewBot:
                                          null == e.preview_application_id || (0, _.wv)(t, (0, _.ug)(e)),
                                  };
                              })(l);
                    },
                    [e],
                    u.isEqual,
                )
            );
        },
        CU: function (e) {
            return (0, i.bG)(
                [h.Ay, g.A],
                () => {
                    var l;
                    let n = null == e ? null : h.Ay.getProject(e);
                    return (
                        null != n &&
                        ((l = g.A.getPublishStatus(n.id)),
                        "user" === n.install_scope && null != l && (0, v.l)(l.publishState))
                    );
                },
                [e],
            );
        },
        J: function (e) {
            let { appName: l, guildName: n } = e;
            return k.intl.formatToPlainString(b.default["9CvVB9"], { app: l, server: n });
        },
        Mi: function (e) {
            let { keptChannelNames: l } = e;
            if (0 === l.length) return null;
            let n = new Intl.ListFormat(k.intl.currentLocale, { type: "conjunction" }).format(l.map((e) => `#${e}`));
            return k.intl.formatToPlainString(b.default.pE4Cec, { channels: n });
        },
        WX: function (e) {
            return e;
        },
        fI: function (e) {
            let l = [{ key: "project", kind: "project", label: e.projectName }];
            for (let n of e.channelNames) l.push({ key: `channel:${n}`, kind: "channel", label: `#${n}` });
            let n = (function (e) {
                let { previewAppName: l } = e;
                return null == l ? null : { key: "preview-app", kind: "app", label: l };
            })(e);
            return (null != n && l.push(n), l);
        },
    },
);
