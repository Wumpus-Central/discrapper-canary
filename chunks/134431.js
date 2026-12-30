t(321073);
var l = t(582128),
    i = t(435558),
    a = t(855986),
    r = t(587895),
    u = t(47167),
    s = t(734057),
    o = t(317525),
    d = t(71393),
    c = t(576705),
    p = t(994500),
    f = t(287809),
    m = t(233470),
    g = t(260498),
    h = t(951178),
    v = t(426035),
    A = t(959508);
t(647193);
var y = t(505807),
    C = t(29790),
    w = t(722701),
    b = t(811587),
    _ = t(814662),
    P = t(984782),
    I = t(652215),
    k = t(215380),
    S = t(146587);
let j = new Set([h.q7.APP_CHANNEL, h.q7.VOICE_CHANNEL, h.q7.ACTIVITY]),
    E = new Set([h.q7.BOT, h.q7.AUTOMOD, h.q7.OVERLAY]),
    N = new Set([h.q7.ACTIVITY, h.q7.VOICE_CHANNEL]);
function x(e, n) {
    let t = e.includes(h.q7.APP_CHANNEL)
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
        l = P.N.filter((n) => {
            let [t] = n;
            return e.includes(t);
        }).map((e) => {
            let [t, l] = e;
            return { key: `${n}:surface:${t}`, group: n, icon: t, label: S.intl.string(l), detail: null };
        });
    return [...t, ...l];
}
function T(e, n, t) {
    let l = n?.views,
        i = "user" === e.install_scope;
    return null != l && null != t && (0, y.T)(l, t, { personal: i })
        ? {
              ...(t.activity !== l.mounts.activity ? { activity: t.activity } : {}),
              ...(!i && t.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: t.voiceChannel } : {}),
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
let H = new Map();
function L(e) {
    if (null == e || r.A.isHydrated(e)) return Promise.resolve();
    let n = H.get(e);
    if (null != n) return n;
    let t = (async function (e) {
        try {
            await (0, m.$N)(e);
        } catch {
        } finally {
            H.delete(e);
        }
    })(e);
    return (H.set(e, t), t);
}
async function V(e) {
    let n = g.Ay.getProject(e);
    null != n && (0, h._7)(n) && (await Promise.all([L(n.application_id), L(n.preview_application_id)]));
}
function G(e) {
    let n = null == e ? null : g.Ay.getProject(e);
    if (null == n) return null;
    let t = g.Ay.getIntegrationStatus(n.id);
    return {
        project: n,
        status: w.A.getPublishStatus(n.id),
        liveApplication: O(n.application_id),
        previewApplication: O(n.preview_application_id),
        pendingBotPermissions:
            "guild" === n.install_scope ? (0, v.P8)(n, null == n.guild_id ? null : d.A.getGuild(n.guild_id), t) : null,
        liveCoverImage: t?.cover_image,
        previewCoverImage: t?.preview_cover_image,
        removedBotPermissions: "guild" === n.install_scope ? (t?.removed_bot_permissions ?? null) : null,
    };
}
function M(e, n, t) {
    let l = e?.install_scope === "user",
        i = (0, C.db)(n?.views, { personal: l });
    if (null == (null == e ? null : T(e, n, t)) || n?.views == null || null == t) return i;
    let a = (0, C.$0)(n.views, { personal: l, live: !0, buildAppChannels: n.previewAppChannels });
    return {
        ...(i ?? (0, C.aO)(l ? a : (0, C.mT)(a, n.views))),
        activity: t.activity,
        voice_channel: l ? null : t.voiceChannel,
    };
}
let z = [];
t.d(
    n,
    {},
    {
        I6: M,
        SB: B,
        _k: function (e) {
            let {
                    project: n,
                    status: t,
                    liveApplication: m,
                    previewApplication: v,
                    pendingBotPermissions: y,
                    liveCoverImage: b,
                    previewCoverImage: O,
                    removedBotPermissions: H,
                } = (0, a.cf)(
                    [g.Ay, w.A, r.A, d.A, o.A, c.A],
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
                L = (0, a.bG)([A.A], () => (null == e ? null : A.A.getPending(e)), [e]),
                $ = (0, a.bG)(
                    [s.A, c.A, f.default, p.A],
                    () => {
                        var e, n, l, i;
                        return (
                            (e = s.A),
                            (n = c.A),
                            (l = f.default),
                            (i = p.A),
                            Object.fromEntries(
                                ((0, C.I8)(t?.views)?.dropped.appChannels ?? []).flatMap((t) => {
                                    let { id: a } = t,
                                        r = e.getChannel(a);
                                    return null == r
                                        ? []
                                        : [
                                              [
                                                  a,
                                                  {
                                                      name: (0, u.m1)(r, l, i),
                                                      deletable: n.can(I.xBc.MANAGE_CHANNELS, r),
                                                  },
                                              ],
                                          ];
                                }),
                            )
                        );
                    },
                    [t],
                    i.isEqual,
                ),
                R = l.useMemo(
                    () =>
                        null == n
                            ? []
                            : (function (e) {
                                  let n,
                                      t,
                                      l,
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
                                      g = S.intl.string(k.default.TRWWIX),
                                      v = null == u ? null : (0, _.sx)(u, r),
                                      A = (null == v ? [] : (0, _.PR)(v)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: g,
                                      })),
                                      y = (function (e) {
                                          let {
                                              project: n,
                                              liveCoverImage: t,
                                              previewCoverImage: l,
                                              liveApplication: i,
                                              previewApplication: a,
                                          } = e;
                                          if (!(0, h._7)(n)) return [];
                                          let r = S.intl.string(k.default.cNoEi9);
                                          return void 0 === t || void 0 === l
                                              ? null == i || null == a
                                                  ? []
                                                  : (a.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [q("cover", r)]
                                                    : []
                                              : t === l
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
                                                  : [q("cover", r)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: n, liveApplication: t, previewApplication: l } = e;
                                          if (null == t || null == l || !(0, h._7)(n)) return [];
                                          let i = [];
                                          if (
                                              (t.name !== n.name && i.push(q("name", S.intl.string(k.default.knevPu))),
                                              (l.icon ?? null) !== (t.icon ?? null))
                                          ) {
                                              let e = S.intl.string(k.default.H14A8i);
                                              i.push(
                                                  null == l.icon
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
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (t.description ?? "") &&
                                                  i.push(q("description", S.intl.string(k.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...y.filter((e) => "modified" === e.group),
                                      ...m,
                                      ...A,
                                      ...(null == (t = a?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [h.q7.ACTIVITY, t.activity, s.activity],
                                                [h.q7.VOICE_CHANNEL, t.voiceChannel, s.voiceChannel],
                                            ].flatMap((e) => {
                                                let [n, t, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : x([n], null == t ? "added" : null == l ? "removed" : "modified");
                                            })),
                                      ...(function (e, n, t) {
                                          let l = (0, C.I8)(e?.views)?.dropped;
                                          if (null == l) return [];
                                          let i = [
                                              ...(null != l.activity && t?.activity === void 0 ? [h.q7.ACTIVITY] : []),
                                              ...(null != l.voiceChannel && t?.voiceChannel === void 0
                                                  ? [h.q7.VOICE_CHANNEL]
                                                  : []),
                                          ];
                                          return [
                                              ...l.appChannels.map((e) =>
                                                  (function (e, n) {
                                                      let { id: t, name: l } = e;
                                                      return {
                                                          key: `removed:channel:${t}`,
                                                          group: "removed",
                                                          icon: "app_channel",
                                                          label: S.intl.formatToPlainString(
                                                              n?.deletable === !0 ? k.default.KinYZh : k.default.kHmH4q,
                                                              { channel: n?.name ?? l },
                                                          ),
                                                          detail: null,
                                                      };
                                                  })(e, n?.[e.id]),
                                              ),
                                              ...x(i, "removed"),
                                          ];
                                      })(a, e.removedAppChannels, s),
                                      ...x(
                                          ((l = i.preview_supported_surfaces),
                                          a?.publishState === "live_outdated" && null != l && (0, h._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (E.has(e) || (null == a.views && N.has(e))) && !l.includes(e),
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
                                  status: t,
                                  liveApplication: m,
                                  previewApplication: v,
                                  pendingBotPermissions: y,
                                  liveCoverImage: b,
                                  previewCoverImage: O,
                                  removedBotPermissions: H,
                                  pendingPlacement: L,
                                  removedAppChannels: $,
                              }),
                    [n, t, m, v, y, b, O, H, L, $],
                ),
                W = l.useMemo(
                    () =>
                        (0, C.I8)(t?.views)?.dropped.appChannels.map((e) => {
                            let { id: n } = e;
                            return n;
                        }) ?? [],
                    [t],
                ),
                F = l.useMemo(() => M(n, t, L), [n, t, L]),
                K =
                    null != n &&
                    (function (e) {
                        let { project: n, liveApplication: t, previewApplication: l } = e;
                        return !(0, h._7)(n) || (null != t && null != l);
                    })({ project: n, status: t, liveApplication: m, previewApplication: v, pendingBotPermissions: y }),
                Y = null != n && B(t);
            l.useEffect(() => {
                null != e && Y && !K && V(e);
            }, [e, Y, K]);
            let Z =
                    0 === (t?.views?.viewsWithoutAppChannel ?? []).length
                        ? null
                        : S.intl.formatToPlainString(k.default.ksmlIO, { used: 5, limit: 5 }),
                U = t?.pendingChangesSummary ?? z,
                D = t?.pendingChangesSummaryLoading === !0 && 0 === U.length;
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
