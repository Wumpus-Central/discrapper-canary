n(321073);
var l = n(582128),
    i = n(435558),
    a = n(855986),
    r = n(587895),
    u = n(47167),
    s = n(734057),
    o = n(317525),
    d = n(71393),
    c = n(576705),
    p = n(994500),
    f = n(287809),
    g = n(233470),
    m = n(260498),
    v = n(951178),
    h = n(426035),
    y = n(959508);
n(647193);
var A = n(505807),
    _ = n(29790),
    C = n(722701),
    w = n(811587),
    b = n(814662),
    P = n(984782),
    I = n(652215),
    S = n(334414),
    j = n(146587);
let E = new Set([v.q7.APP_CHANNEL, v.q7.VOICE_CHANNEL, v.q7.ACTIVITY]),
    k = new Set([v.q7.BOT, v.q7.AUTOMOD, v.q7.OVERLAY]),
    q = new Set([v.q7.ACTIVITY, v.q7.VOICE_CHANNEL]);
function x(e, t) {
    let n = e.includes(v.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${t}:surface:${v.q7.APP_CHANNEL}`,
                      group: t,
                      icon: "app_channel",
                      label: j.intl.string(S.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = P.N.filter((t) => {
            let [n] = t;
            return e.includes(n);
        }).map((e) => {
            let [n, l] = e;
            return { key: `${t}:surface:${n}`, group: t, icon: n, label: j.intl.string(l), detail: null };
        });
    return [...n, ...l];
}
function N(e, t, n) {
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
    return null != e && !0 !== e.safetyHold && (0, w.lE)(e.publishState);
}
function L(e) {
    return null != e && r.A.isHydrated(e) ? (r.A.getApplication(e) ?? null) : null;
}
let O = new Map();
function B(e) {
    if (null == e || r.A.isHydrated(e)) return Promise.resolve();
    let t = O.get(e);
    if (null != t) return t;
    let n = (async function (e) {
        try {
            await (0, g.$N)(e);
        } catch {
        } finally {
            O.delete(e);
        }
    })(e);
    return (O.set(e, n), n);
}
async function R(e) {
    let t = m.Ay.getProject(e);
    null != t && (0, v._7)(t) && (await Promise.all([B(t.application_id), B(t.preview_application_id)]));
}
let $ = 221552 == n.j ? [] : null;
n.d(
    t,
    {},
    {
        SB: H,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: g,
                    previewApplication: A,
                    pendingBotPermissions: w,
                    liveCoverImage: O,
                    previewCoverImage: B,
                    removedBotPermissions: z,
                } = (0, a.cf)(
                    [m.Ay, C.A, r.A, d.A, o.A, c.A],
                    () =>
                        (function (e) {
                            let t = null == e ? null : m.Ay.getProject(e);
                            if (null == t) return null;
                            let n = m.Ay.getIntegrationStatus(t.id);
                            return {
                                project: t,
                                status: C.A.getPublishStatus(t.id),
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
                G = (0, a.bG)([y.A], () => (null == e ? null : y.A.getPending(e)), [e]),
                M = (0, a.bG)(
                    [s.A, c.A, f.default, p.A],
                    () => {
                        var e, t, l, i;
                        return (
                            (e = s.A),
                            (t = c.A),
                            (l = f.default),
                            (i = p.A),
                            Object.fromEntries(
                                ((0, _.I8)(n?.views)?.dropped.appChannels ?? []).flatMap((n) => {
                                    let { id: a } = n,
                                        r = e.getChannel(a);
                                    return null == r
                                        ? []
                                        : [
                                              [
                                                  a,
                                                  {
                                                      name: (0, u.m1)(r, l, i),
                                                      deletable: t.can(I.xBc.MANAGE_CHANNELS, r),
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
                V = l.useMemo(
                    () =>
                        null == t
                            ? []
                            : (function (e) {
                                  let t,
                                      n,
                                      l,
                                      { project: i, status: a, pendingBotPermissions: r, removedBotPermissions: u } = e,
                                      s = N(i, a, e.pendingPlacement),
                                      o = a?.newAppChannels ?? [],
                                      d = j.intl.string(S.default.xI4N6Q),
                                      c = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = x(
                                          ((t = (0, P.DO)(i)), a?.views == null ? t : t.filter((e) => !E.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      f = j.intl.string(S.default.wf2TdZ),
                                      g = (null == r ? [] : (0, b.PR)(r)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: f,
                                      })),
                                      m = j.intl.string(S.default.TRWWIX),
                                      h = null == u ? null : (0, b.sx)(u, r),
                                      y = (null == h ? [] : (0, b.PR)(h)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: m,
                                      })),
                                      A = (function (e) {
                                          let {
                                              project: t,
                                              liveCoverImage: n,
                                              previewCoverImage: l,
                                              liveApplication: i,
                                              previewApplication: a,
                                          } = e;
                                          if (!(0, v._7)(t)) return [];
                                          let r = j.intl.string(S.default.cNoEi9);
                                          return void 0 === n || void 0 === l
                                              ? null == i || null == a
                                                  ? []
                                                  : (a.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [T("cover", r)]
                                                    : []
                                              : n === l
                                                ? []
                                                : null == l
                                                  ? [
                                                        {
                                                            key: "removed:cover",
                                                            group: "removed",
                                                            icon: "cover",
                                                            label: r,
                                                            detail: null,
                                                        },
                                                    ]
                                                  : [T("cover", r)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: t, liveApplication: n, previewApplication: l } = e;
                                          if (null == n || null == l || !(0, v._7)(t)) return [];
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
                                      ...g,
                                      ...y,
                                      ...(null == (n = a?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [v.q7.ACTIVITY, n.activity, s.activity],
                                                [v.q7.VOICE_CHANNEL, n.voiceChannel, s.voiceChannel],
                                            ].flatMap((e) => {
                                                let [t, n, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : x([t], null == n ? "added" : null == l ? "removed" : "modified");
                                            })),
                                      ...(function (e, t, n) {
                                          let l = (0, _.I8)(e?.views)?.dropped;
                                          if (null == l) return [];
                                          let i = [
                                              ...(null != l.activity && n?.activity === void 0 ? [v.q7.ACTIVITY] : []),
                                              ...(null != l.voiceChannel && n?.voiceChannel === void 0
                                                  ? [v.q7.VOICE_CHANNEL]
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
                                              ...x(i, "removed"),
                                          ];
                                      })(a, e.removedAppChannels, s),
                                      ...x(
                                          ((l = i.preview_supported_surfaces),
                                          a?.publishState === "live_outdated" && null != l && (0, v._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (k.has(e) || (null == a.views && q.has(e))) && !l.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                      ...A.filter((e) => "removed" === e.group),
                                      ...(a?.views?.viewsWithoutAppChannel ?? []).map((e) => ({
                                          key: `cant-add-app-channel:${e}`,
                                          group: "cant_add",
                                          icon: "app_channel",
                                          label: a?.views?.views.find((t) => t.id === e)?.name ?? e,
                                          detail: d,
                                      })),
                                  ];
                              })({
                                  project: t,
                                  status: n,
                                  liveApplication: g,
                                  previewApplication: A,
                                  pendingBotPermissions: w,
                                  liveCoverImage: O,
                                  previewCoverImage: B,
                                  removedBotPermissions: z,
                                  pendingPlacement: G,
                                  removedAppChannels: M,
                              }),
                    [t, n, g, A, w, O, B, z, G, M],
                ),
                W = l.useMemo(
                    () =>
                        (0, _.I8)(n?.views)?.dropped.appChannels.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [n],
                ),
                Y = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = e?.install_scope === "user",
                                i = (0, _.db)(t?.views, { personal: l }),
                                a = null == e ? null : N(e, t, n);
                            if (null == a || t?.views == null) return i;
                            let r = (0, _.$0)(t.views, {
                                    personal: l,
                                    live: !0,
                                    buildAppChannels: t.previewAppChannels,
                                }),
                                u = i ?? (0, _.aO)(l ? r : (0, _.mT)(r, t.views)),
                                { activity: s = u.activity, voiceChannel: o = u.voice_channel } = a;
                            return { ...u, activity: s, voice_channel: o };
                        })(t, n, G),
                    [t, n, G],
                ),
                D =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, v._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: g, previewApplication: A, pendingBotPermissions: w }),
                F = null != t && H(n);
            l.useEffect(() => {
                null != e && F && !D && R(e);
            }, [e, F, D]);
            let K =
                    0 === (n?.views?.viewsWithoutAppChannel ?? []).length
                        ? null
                        : j.intl.formatToPlainString(S.default.ksmlIO, { used: 5, limit: 5 }),
                Z = n?.pendingChangesSummary ?? $,
                Q = n?.pendingChangesSummaryLoading === !0 && 0 === Z.length;
            return {
                changes: V,
                summaryItems: Z,
                summaryLoading: Q,
                listed: F,
                pendingBotPermissions: w,
                viewPlacement: Y,
                appChannelsLimitCaption: K,
                removedAppChannelIds: W,
            };
        },
        ms: R,
    },
);
