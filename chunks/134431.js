n(321073);
var l = n(582128),
    i = n(435558),
    r = n(855986),
    a = n(587895),
    u = n(47167),
    o = n(734057),
    s = n(317525),
    d = n(71393),
    c = n(576705),
    p = n(994500),
    f = n(287809),
    v = n(233470),
    g = n(260498),
    m = n(951178),
    h = n(426035),
    y = n(959508);
n(647193);
var A = n(505807),
    C = n(29790),
    _ = n(722701),
    P = n(811587),
    w = n(814662),
    b = n(984782),
    I = n(652215),
    S = n(817784),
    j = n(146587);
let E = new Set([m.q7.APP_CHANNEL, m.q7.VOICE_CHANNEL, m.q7.ACTIVITY]),
    N = new Set([m.q7.BOT, m.q7.AUTOMOD, m.q7.OVERLAY]),
    x = new Set([m.q7.ACTIVITY, m.q7.VOICE_CHANNEL]);
function k(e, t) {
    let n = e.includes(m.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${t}:surface:${m.q7.APP_CHANNEL}`,
                      group: t,
                      icon: "app_channel",
                      label: j.intl.string(S.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = b.N.filter((t) => {
            let [n] = t;
            return e.includes(n);
        }).map((e) => {
            let [n, l] = e;
            return { key: `${t}:surface:${n}`, group: t, icon: n, label: j.intl.string(l), detail: null };
        });
    return [...n, ...l];
}
function q(e, t, n) {
    let l = t?.views,
        i = "user" === e.install_scope;
    return null != l && null != n && (0, A.T)(l, n, { personal: i })
        ? {
              ...(n.activity !== l.mounts.activity ? { activity: n.activity } : {}),
              ...(!i && n.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: n.voiceChannel } : {}),
          }
        : null;
}
function T(e, t) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: t, detail: null };
}
function H(e) {
    return null != e && !0 !== e.safetyHold && (0, P.lE)(e.publishState);
}
function L(e) {
    return null != e && a.A.isHydrated(e) ? (a.A.getApplication(e) ?? null) : null;
}
let O = new Map();
function R(e) {
    if (null == e || a.A.isHydrated(e)) return Promise.resolve();
    let t = O.get(e);
    if (null != t) return t;
    let n = (async function (e) {
        try {
            await (0, v.$N)(e);
        } catch {
        } finally {
            O.delete(e);
        }
    })(e);
    return (O.set(e, n), n);
}
async function B(e) {
    let t = g.Ay.getProject(e);
    null != t && (0, m._7)(t) && (await Promise.all([R(t.application_id), R(t.preview_application_id)]));
}
let z = [];
n.d(
    t,
    {},
    {
        SB: H,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: v,
                    previewApplication: A,
                    pendingBotPermissions: P,
                    liveCoverImage: O,
                    previewCoverImage: R,
                    removedBotPermissions: G,
                } = (0, r.cf)(
                    [g.Ay, _.A, a.A, d.A, s.A, c.A],
                    () =>
                        (function (e) {
                            let t = null == e ? null : g.Ay.getProject(e);
                            if (null == t) return null;
                            let n = g.Ay.getIntegrationStatus(t.id);
                            return {
                                project: t,
                                status: _.A.getPublishStatus(t.id),
                                liveApplication: L(t.application_id),
                                previewApplication: L(t.preview_application_id),
                                pendingBotPermissions:
                                    "guild" === t.install_scope
                                        ? (0, h.P8)(t, null == t.guild_id ? null : d.A.getGuild(t.guild_id), n)
                                        : null,
                                liveCoverImage: n?.cover_image,
                                previewCoverImage: n?.preview_cover_image,
                                removedBotPermissions:
                                    "guild" === t.install_scope ? (n?.removed_bot_permissions ?? null) : null,
                            };
                        })(e) ?? {
                            project: null,
                            status: null,
                            liveApplication: null,
                            previewApplication: null,
                            pendingBotPermissions: null,
                            liveCoverImage: void 0,
                            previewCoverImage: void 0,
                            removedBotPermissions: null,
                        },
                    [e],
                ),
                V = (0, r.bG)([y.A], () => (null == e ? null : y.A.getPending(e)), [e]),
                $ = (0, r.bG)(
                    [o.A, c.A, f.default, p.A],
                    () => {
                        var e, t, l, i;
                        return (
                            (e = o.A),
                            (t = c.A),
                            (l = f.default),
                            (i = p.A),
                            Object.fromEntries(
                                ((0, C.I8)(n?.views)?.dropped.appChannels ?? []).flatMap((n) => {
                                    let { id: r } = n,
                                        a = e.getChannel(r);
                                    return null == a
                                        ? []
                                        : [
                                              [
                                                  r,
                                                  {
                                                      name: (0, u.m1)(a, l, i),
                                                      deletable: t.can(I.xBc.MANAGE_CHANNELS, a),
                                                  },
                                              ],
                                          ];
                                }),
                            )
                        );
                    },
                    [n],
                    i.isEqual,
                ),
                M = l.useMemo(
                    () =>
                        null == t
                            ? []
                            : (function (e) {
                                  let t,
                                      n,
                                      l,
                                      { project: i, status: r, pendingBotPermissions: a, removedBotPermissions: u } = e,
                                      o = q(i, r, e.pendingPlacement),
                                      s = r?.newAppChannels ?? [],
                                      d = j.intl.string(S.default.xI4N6Q),
                                      c = s.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = k(
                                          ((t = (0, b.DO)(i)), r?.views == null ? t : t.filter((e) => !E.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      f = j.intl.string(S.default.wf2TdZ),
                                      v = (null == a ? [] : (0, w.PR)(a)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: f,
                                      })),
                                      g = j.intl.string(S.default.TRWWIX),
                                      h = null == u ? null : (0, w.sx)(u, a),
                                      y = (null == h ? [] : (0, w.PR)(h)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: g,
                                      })),
                                      A = (function (e) {
                                          let {
                                              project: t,
                                              liveCoverImage: n,
                                              previewCoverImage: l,
                                              liveApplication: i,
                                              previewApplication: r,
                                          } = e;
                                          if (!(0, m._7)(t)) return [];
                                          let a = j.intl.string(S.default.cNoEi9);
                                          return void 0 === n || void 0 === l
                                              ? null == i || null == r
                                                  ? []
                                                  : (r.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [T("cover", a)]
                                                    : []
                                              : n === l
                                                ? []
                                                : null == l
                                                  ? [
                                                        {
                                                            key: "removed:cover",
                                                            group: "removed",
                                                            icon: "cover",
                                                            label: a,
                                                            detail: null,
                                                        },
                                                    ]
                                                  : [T("cover", a)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: t, liveApplication: n, previewApplication: l } = e;
                                          if (null == n || null == l || !(0, m._7)(t)) return [];
                                          let i = [];
                                          if (
                                              (n.name !== t.name && i.push(T("name", j.intl.string(S.default.knevPu))),
                                              (l.icon ?? null) !== (n.icon ?? null))
                                          ) {
                                              let e = j.intl.string(S.default.H14A8i);
                                              i.push(
                                                  null == l.icon
                                                      ? {
                                                            key: "removed:icon",
                                                            group: "removed",
                                                            icon: "icon",
                                                            label: e,
                                                            detail: null,
                                                        }
                                                      : T("icon", e),
                                              );
                                          }
                                          return (
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (n.description ?? "") &&
                                                  i.push(T("description", j.intl.string(S.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...A.filter((e) => "modified" === e.group),
                                      ...v,
                                      ...y,
                                      ...(null == (n = r?.views?.mounts) || null == o
                                          ? []
                                          : [
                                                [m.q7.ACTIVITY, n.activity, o.activity],
                                                [m.q7.VOICE_CHANNEL, n.voiceChannel, o.voiceChannel],
                                            ].flatMap((e) => {
                                                let [t, n, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : k([t], null == n ? "added" : null == l ? "removed" : "modified");
                                            })),
                                      ...(function (e, t, n) {
                                          let l = (0, C.I8)(e?.views)?.dropped;
                                          if (null == l) return [];
                                          let i = [
                                              ...(null != l.activity && n?.activity === void 0 ? [m.q7.ACTIVITY] : []),
                                              ...(null != l.voiceChannel && n?.voiceChannel === void 0
                                                  ? [m.q7.VOICE_CHANNEL]
                                                  : []),
                                          ];
                                          return [
                                              ...l.appChannels.map((e) =>
                                                  (function (e, t) {
                                                      let { id: n, name: l } = e;
                                                      return {
                                                          key: `removed:channel:${n}`,
                                                          group: "removed",
                                                          icon: "app_channel",
                                                          label: j.intl.formatToPlainString(
                                                              t?.deletable === !0 ? S.default.KinYZh : S.default.kHmH4q,
                                                              { channel: t?.name ?? l },
                                                          ),
                                                          detail: null,
                                                      };
                                                  })(e, t?.[e.id]),
                                              ),
                                              ...k(i, "removed"),
                                          ];
                                      })(r, e.removedAppChannels, o),
                                      ...k(
                                          ((l = i.preview_supported_surfaces),
                                          r?.publishState === "live_outdated" && null != l && (0, m._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (N.has(e) || (null == r.views && x.has(e))) && !l.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                      ...A.filter((e) => "removed" === e.group),
                                      ...(r?.views?.viewsWithoutAppChannel ?? []).map((e) => ({
                                          key: `cant-add-app-channel:${e}`,
                                          group: "cant_add",
                                          icon: "app_channel",
                                          label: r?.views?.views.find((t) => t.id === e)?.name ?? e,
                                          detail: d,
                                      })),
                                  ];
                              })({
                                  project: t,
                                  status: n,
                                  liveApplication: v,
                                  previewApplication: A,
                                  pendingBotPermissions: P,
                                  liveCoverImage: O,
                                  previewCoverImage: R,
                                  removedBotPermissions: G,
                                  pendingPlacement: V,
                                  removedAppChannels: $,
                              }),
                    [t, n, v, A, P, O, R, G, V, $],
                ),
                W = l.useMemo(
                    () =>
                        (0, C.I8)(n?.views)?.dropped.appChannels.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [n],
                ),
                U = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = e?.install_scope === "user",
                                i = (0, C.db)(t?.views, { personal: l }),
                                r = null == e ? null : q(e, t, n);
                            if (null == r || t?.views == null) return i;
                            let a = (0, C.$0)(t.views, {
                                    personal: l,
                                    live: !0,
                                    buildAppChannels: t.previewAppChannels,
                                }),
                                u = i ?? (0, C.aO)(l ? a : (0, C.mT)(a, t.views)),
                                { activity: o = u.activity, voiceChannel: s = u.voice_channel } = r;
                            return { ...u, activity: o, voice_channel: s };
                        })(t, n, V),
                    [t, n, V],
                ),
                Y =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, m._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: v, previewApplication: A, pendingBotPermissions: P }),
                D = null != t && H(n);
            l.useEffect(() => {
                null != e && D && !Y && B(e);
            }, [e, D, Y]);
            let K =
                    0 === (n?.views?.viewsWithoutAppChannel ?? []).length
                        ? null
                        : j.intl.formatToPlainString(S.default.ksmlIO, { used: 5, limit: 5 }),
                F = n?.pendingChangesSummary ?? z,
                J = n?.pendingChangesSummaryLoading === !0 && 0 === F.length;
            return {
                changes: M,
                summaryItems: F,
                summaryLoading: J,
                listed: D,
                pendingBotPermissions: P,
                viewPlacement: U,
                appChannelsLimitCaption: K,
                removedAppChannelIds: W,
            };
        },
        ms: B,
    },
);
