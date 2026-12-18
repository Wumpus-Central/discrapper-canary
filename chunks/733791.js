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
let N = [_.Ay, s.A, o.A, d.Ay, c.A, a.A, f.A, g.default, A.A];
function P(e) {
    return (0, p.m1)(e, g.default, A.A);
}
let j = [];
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
                    [_.Ay, a.A, d.Ay, s.A],
                    () => {
                        let e = null == l ? null : _.Ay.getProject(l),
                            n = e?.guild_id;
                        if (null == e || null == n || null == s.A.getGuild(n)) return j;
                        let t = [(0, y.Du)(e), (0, y.ug)(e)].filter((e) => null != e && null == d.Ay.getMember(n, e));
                        return t.length > 0 ? [{ guildId: n, botUserIds: t }] : j;
                    },
                    [l],
                    u.isEqual,
                )),
                t.useEffect(() => {
                    for (let { guildId: e, botUserIds: l } of n) r.A.requestMembersById(e, l, !1);
                }, [n]),
                (0, i.bG)(
                    N,
                    () => {
                        let l = null == e ? null : _.Ay.getProject(e);
                        return null == l
                            ? null
                            : (function (e) {
                                  var l;
                                  let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.guild_id,
                                      t = null == n ? null : s.A.getGuild(n);
                                  if (null == t || ((l = e), t.id !== l.guild_id || "in_server" !== (0, y.kF)(l)))
                                      return null;
                                  let u = (0, y.xI)(t.id, e.application_id),
                                      i = u.filter((e) => f.A.can(b.xBc.MANAGE_CHANNELS, e));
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
                                      channelNames: i.map(P),
                                      keptChannelNames: u.filter((e) => !i.includes(e)).map(P),
                                      canRemoveBot: (0, y.wv)(t, (0, y.Du)(e)),
                                      canRemovePreviewBot:
                                          null == e.preview_application_id || (0, y.wv)(t, (0, y.ug)(e)),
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
                [_.Ay, m.A],
                () => {
                    var l;
                    let n = null == e ? null : _.Ay.getProject(e);
                    return (
                        null != n &&
                        ((l = m.A.getPublishStatus(n.id)),
                        "user" === n.install_scope && null != l && (0, v.lE)(l.publishState))
                    );
                },
                [e],
            );
        },
        G5: function (e) {
            if ("guild" === e.install_scope) return w.intl.string(k.default["6upWvS"]);
            let l = e.supported_surfaces?.includes(h.q7.PROFILE_WIDGET) === !0;
            return w.intl.string(l ? k.default["2v0NoQ"] : k.default.wve4kB);
        },
        J: function (e) {
            let { appName: l, guildName: n } = e;
            return w.intl.formatToPlainString(k.default["9CvVB9"], { app: l, server: n });
        },
        Mi: function (e) {
            let { keptChannelNames: l } = e;
            if (0 === l.length) return null;
            let n = new Intl.ListFormat(w.intl.currentLocale, { type: "conjunction" }).format(l.map((e) => `#${e}`));
            return w.intl.formatToPlainString(k.default.pE4Cec, { channels: n });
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
        nO: function (e) {
            return (0, i.bG)(
                [_.Ay],
                () => {
                    let l = null == e ? null : _.Ay.getProject(e);
                    return null != l && (0, _.PV)(l) && "guild" === l.install_scope;
                },
                [e],
            );
        },
    },
);
