l(321073);
var t = l(582128),
    i = l(435558),
    a = l(855986),
    r = l(587895),
    u = l(47167),
    s = l(734057),
    o = l(317525),
    d = l(71393),
    c = l(576705),
    p = l(994500),
    f = l(287809),
    m = l(233470),
    v = l(260498),
    h = l(951178),
    g = l(426035),
    A = l(959508);
l(647193);
var y = l(505807),
    C = l(29790),
    w = l(722701),
    b = l(811587),
    _ = l(814662),
    P = l(984782),
    I = l(652215),
    k = l(215380),
    S = l(146587);
let j = new Set([h.q7.APP_CHANNEL, h.q7.VOICE_CHANNEL, h.q7.ACTIVITY]),
    E = new Set([h.q7.BOT, h.q7.AUTOMOD, h.q7.OVERLAY]),
    N = new Set([h.q7.ACTIVITY, h.q7.VOICE_CHANNEL]);
function x(e, n) {
    let l = e.includes(h.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${n}:surface:${h.q7.APP_CHANNEL}`,
                      group: n,
                      icon: "app_channel",
                      label: S.intl.string(k.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        t = P.N.filter((n) => {
            let [l] = n;
            return e.includes(l);
        }).map((e) => {
            let [l, t] = e;
            return { key: `${n}:surface:${l}`, group: n, icon: l, label: S.intl.string(t), detail: null };
        });
    return [...l, ...t];
}
function T(e, n, l) {
    let t = n?.views,
        i = "user" === e.install_scope,
        a = (0, y.C)(t, l, { personal: i });
    return null != t && null != a && (0, y.T)(t, a, { personal: i })
        ? {
              ...(a.activity !== t.mounts.activity ? { activity: a.activity } : {}),
              ...(!i && a.voiceChannel !== t.mounts.voiceChannel ? { voiceChannel: a.voiceChannel } : {}),
          }
        : null;
}
function q(e, n) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: n, detail: null };
}
function B(e) {
    return null != e && !0 !== e.safetyHold && (0, b.lE)(e.publishState);
}
function O(e) {
    return null != e && r.A.isHydrated(e) ? (r.A.getApplication(e) ?? null) : null;
}
let L = new Map();
function H(e) {
    if (null == e || r.A.isHydrated(e)) return Promise.resolve();
    let n = L.get(e);
    if (null != n) return n;
    let l = (async function (e) {
        try {
            await (0, m.$N)(e);
        } catch {
        } finally {
            L.delete(e);
        }
    })(e);
    return (L.set(e, l), l);
}
async function V(e) {
    let n = v.Ay.getProject(e);
    null != n && (0, h._7)(n) && (await Promise.all([H(n.application_id), H(n.preview_application_id)]));
}
function G(e) {
    let n = null == e ? null : v.Ay.getProject(e);
    if (null == n) return null;
    let l = v.Ay.getIntegrationStatus(n.id);
    return {
        project: n,
        status: w.A.getPublishStatus(n.id),
        liveApplication: O(n.application_id),
        previewApplication: O(n.preview_application_id),
        pendingBotPermissions:
            "guild" === n.install_scope ? (0, g.P8)(n, null == n.guild_id ? null : d.A.getGuild(n.guild_id), l) : null,
        liveCoverImage: l?.cover_image,
        previewCoverImage: l?.preview_cover_image,
        removedBotPermissions: "guild" === n.install_scope ? (l?.removed_bot_permissions ?? null) : null,
    };
}
function M(e, n, l) {
    let t = e?.install_scope === "user",
        i = (0, C.db)(n?.views, { personal: t }),
        a = (0, y.C)(n?.views, l, { personal: t }),
        r = null == e ? null : T(e, n, l),
        u = !t && null != l && n?.views?.requestedAppLauncher != null;
    if ((null == r && !u) || n?.views == null || null == a) return i;
    let s = (0, C.$0)(n.views, { personal: t, live: !0, buildAppChannels: n.previewAppChannels });
    return {
        ...(i ?? (0, C.aO)(t ? s : (0, C.mT)(s, n.views))),
        activity: a.activity,
        voice_channel: t ? null : a.voiceChannel,
    };
}
let z = [];
l.d(
    n,
    {},
    {
        I6: M,
        SB: B,
        _k: function (e) {
            let {
                    project: n,
                    status: l,
                    liveApplication: m,
                    previewApplication: g,
                    pendingBotPermissions: y,
                    liveCoverImage: b,
                    previewCoverImage: O,
                    removedBotPermissions: L,
                } = (0, a.cf)(
                    [v.Ay, w.A, r.A, d.A, o.A, c.A],
                    () =>
                        G(e) ?? {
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
                H = (0, a.bG)([A.A], () => (null == e ? null : A.A.getPending(e)), [e]),
                $ = (0, a.bG)(
                    [s.A, c.A, f.default, p.A],
                    () => {
                        var e, n, t, i;
                        return (
                            (e = s.A),
                            (n = c.A),
                            (t = f.default),
                            (i = p.A),
                            Object.fromEntries(
                                ((0, C.I8)(l?.views)?.dropped.appChannels ?? []).flatMap((l) => {
                                    let { id: a } = l,
                                        r = e.getChannel(a);
                                    return null == r
                                        ? []
                                        : [
                                              [
                                                  a,
                                                  {
                                                      name: (0, u.m1)(r, t, i),
                                                      deletable: n.can(I.xBc.MANAGE_CHANNELS, r),
                                                  },
                                              ],
                                          ];
                                }),
                            )
                        );
                    },
                    [l],
                    i.isEqual,
                ),
                R = t.useMemo(
                    () =>
                        null == n
                            ? []
                            : (function (e) {
                                  let n,
                                      l,
                                      t,
                                      { project: i, status: a, pendingBotPermissions: r, removedBotPermissions: u } = e,
                                      s = T(i, a, e.pendingPlacement),
                                      o = a?.newAppChannels ?? [],
                                      d = S.intl.string(k.default.xI4N6Q),
                                      c = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = x(
                                          ((n = (0, P.DO)(i)), a?.views == null ? n : n.filter((e) => !j.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      f = S.intl.string(k.default.wf2TdZ),
                                      m = (null == r ? [] : (0, _.PR)(r)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: f,
                                      })),
                                      v = S.intl.string(k.default.TRWWIX),
                                      g = null == u ? null : (0, _.sx)(u, r),
                                      A = (null == g ? [] : (0, _.PR)(g)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: v,
                                      })),
                                      y = (function (e) {
                                          let {
                                              project: n,
                                              liveCoverImage: l,
                                              previewCoverImage: t,
                                              liveApplication: i,
                                              previewApplication: a,
                                          } = e;
                                          if (!(0, h._7)(n)) return [];
                                          let r = S.intl.string(k.default.cNoEi9);
                                          return void 0 === l || void 0 === t
                                              ? null == i || null == a
                                                  ? []
                                                  : (a.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [q("cover", r)]
                                                    : []
                                              : l === t
                                                ? []
                                                : null == t
                                                  ? [
                                                        {
                                                            key: "removed:cover",
                                                            group: "removed",
                                                            icon: "cover",
                                                            label: r,
                                                            detail: null,
                                                        },
                                                    ]
                                                  : [q("cover", r)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: n, liveApplication: l, previewApplication: t } = e;
                                          if (null == l || null == t || !(0, h._7)(n)) return [];
                                          let i = [];
                                          if (
                                              (l.name !== n.name && i.push(q("name", S.intl.string(k.default.knevPu))),
                                              (t.icon ?? null) !== (l.icon ?? null))
                                          ) {
                                              let e = S.intl.string(k.default.H14A8i);
                                              i.push(
                                                  null == t.icon
                                                      ? {
                                                            key: "removed:icon",
                                                            group: "removed",
                                                            icon: "icon",
                                                            label: e,
                                                            detail: null,
                                                        }
                                                      : q("icon", e),
                                              );
                                          }
                                          return (
                                              Array.from((t.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (l.description ?? "") &&
                                                  i.push(q("description", S.intl.string(k.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...y.filter((e) => "modified" === e.group),
                                      ...m,
                                      ...A,
                                      ...(null == (l = a?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [h.q7.ACTIVITY, l.activity, s.activity],
                                                [h.q7.VOICE_CHANNEL, l.voiceChannel, s.voiceChannel],
                                            ].flatMap((e) => {
                                                let [n, l, t] = e;
                                                return void 0 === t
                                                    ? []
                                                    : x([n], null == l ? "added" : null == t ? "removed" : "modified");
                                            })),
                                      ...(function (e, n, l) {
                                          let t = (0, C.I8)(e?.views)?.dropped;
                                          if (null == t) return [];
                                          let i = [
                                              ...(null != t.activity && l?.activity === void 0 ? [h.q7.ACTIVITY] : []),
                                              ...(null != t.voiceChannel && l?.voiceChannel === void 0
                                                  ? [h.q7.VOICE_CHANNEL]
                                                  : []),
                                          ];
                                          return [
                                              ...t.appChannels.map((e) =>
                                                  (function (e, n) {
                                                      let { id: l, name: t } = e;
                                                      return {
                                                          key: `removed:channel:${l}`,
                                                          group: "removed",
                                                          icon: "app_channel",
                                                          label: S.intl.formatToPlainString(
                                                              n?.deletable === !0 ? k.default.KinYZh : k.default.kHmH4q,
                                                              { channel: n?.name ?? t },
                                                          ),
                                                          detail: null,
                                                      };
                                                  })(e, n?.[e.id]),
                                              ),
                                              ...x(i, "removed"),
                                          ];
                                      })(a, e.removedAppChannels, s),
                                      ...x(
                                          ((t = i.preview_supported_surfaces),
                                          a?.publishState === "live_outdated" && null != t && (0, h._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (E.has(e) || (null == a.views && N.has(e))) && !t.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                      ...y.filter((e) => "removed" === e.group),
                                      ...(a?.views?.viewsWithoutAppChannel ?? []).map((e) => ({
                                          key: `cant-add-app-channel:${e}`,
                                          group: "cant_add",
                                          icon: "app_channel",
                                          label: a?.views?.views.find((n) => n.id === e)?.name ?? e,
                                          detail: d,
                                      })),
                                  ];
                              })({
                                  project: n,
                                  status: l,
                                  liveApplication: m,
                                  previewApplication: g,
                                  pendingBotPermissions: y,
                                  liveCoverImage: b,
                                  previewCoverImage: O,
                                  removedBotPermissions: L,
                                  pendingPlacement: H,
                                  removedAppChannels: $,
                              }),
                    [n, l, m, g, y, b, O, L, H, $],
                ),
                W = t.useMemo(
                    () =>
                        (0, C.I8)(l?.views)?.dropped.appChannels.map((e) => {
                            let { id: n } = e;
                            return n;
                        }) ?? [],
                    [l],
                ),
                F = t.useMemo(() => M(n, l, H), [n, l, H]),
                K =
                    null != n &&
                    (function (e) {
                        let { project: n, liveApplication: l, previewApplication: t } = e;
                        return !(0, h._7)(n) || (null != l && null != t);
                    })({ project: n, status: l, liveApplication: m, previewApplication: g, pendingBotPermissions: y }),
                Y = null != n && B(l);
            t.useEffect(() => {
                null != e && Y && !K && V(e);
            }, [e, Y, K]);
            let Z =
                    0 === (l?.views?.viewsWithoutAppChannel ?? []).length
                        ? null
                        : S.intl.formatToPlainString(k.default.ksmlIO, { used: 5, limit: 5 }),
                U = l?.pendingChangesSummary ?? z,
                D = l?.pendingChangesSummaryLoading === !0 && 0 === U.length;
            return {
                changes: R,
                summaryItems: U,
                summaryLoading: D,
                listed: Y,
                pendingBotPermissions: y,
                viewPlacement: F,
                appChannelsLimitCaption: Z,
                removedAppChannelIds: W,
            };
        },
        ms: V,
        tW: G,
    },
);
