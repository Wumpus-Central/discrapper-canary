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
    b = t(722701),
    w = t(811587),
    P = t(814662),
    _ = t(984782),
    I = t(652215),
    j = t(215380),
    S = t(146587);
let E = new Set([h.q7.APP_CHANNEL, h.q7.VOICE_CHANNEL, h.q7.ACTIVITY]),
    k = new Set([h.q7.BOT, h.q7.AUTOMOD, h.q7.OVERLAY]),
    N = new Set([h.q7.ACTIVITY, h.q7.VOICE_CHANNEL]);
function T(e, n) {
    let t = e.includes(h.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${n}:surface:${h.q7.APP_CHANNEL}`,
                      group: n,
                      icon: "app_channel",
                      label: S.intl.string(j.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = _.N.filter((n) => {
            let [t] = n;
            return e.includes(t);
        }).map((e) => {
            let [t, l] = e;
            return { key: `${n}:surface:${t}`, group: n, icon: t, label: S.intl.string(l), detail: null };
        });
    return [...t, ...l];
}
function x(e, n, t) {
    let l = n?.views,
        i = "user" === e.install_scope;
    return null != l && null != t && (0, y.T)(l, t, { personal: i })
        ? {
              ...(t.activity !== l.mounts.activity ? { activity: t.activity } : {}),
              ...(!i && t.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: t.voiceChannel } : {}),
          }
        : null;
}
function O(e, n) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: n, detail: null };
}
function q(e) {
    return null != e && !0 !== e.safetyHold && (0, w.lE)(e.publishState);
}
function B(e) {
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
        status: b.A.getPublishStatus(n.id),
        liveApplication: B(n.application_id),
        previewApplication: B(n.preview_application_id),
        pendingBotPermissions:
            "guild" === n.install_scope ? (0, v.P8)(n, null == n.guild_id ? null : d.A.getGuild(n.guild_id), t) : null,
        liveCoverImage: t?.cover_image,
        previewCoverImage: t?.preview_cover_image,
        removedBotPermissions: "guild" === n.install_scope ? (t?.removed_bot_permissions ?? null) : null,
    };
}
function M(e, n, t) {
    let l = e?.install_scope === "user",
        i = (0, C.db)(n?.views, { personal: l }),
        a = null == e ? null : x(e, n, t);
    if (null == a || n?.views == null) return i;
    let r = (0, C.$0)(n.views, { personal: l, live: !0, buildAppChannels: n.previewAppChannels }),
        u = i ?? (0, C.aO)(l ? r : (0, C.mT)(r, n.views)),
        { activity: s = u.activity, voiceChannel: o = u.voice_channel } = a;
    return { ...u, activity: s, voice_channel: o };
}
let z = 221552 == t.j ? [] : null;
t.d(
    n,
    {},
    {
        I6: M,
        SB: q,
        _k: function (e) {
            let {
                    project: n,
                    status: t,
                    liveApplication: m,
                    previewApplication: v,
                    pendingBotPermissions: y,
                    liveCoverImage: w,
                    previewCoverImage: B,
                    removedBotPermissions: H,
                } = (0, a.cf)(
                    [g.Ay, b.A, r.A, d.A, o.A, c.A],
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
                R = (0, a.bG)(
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
                $ = l.useMemo(
                    () =>
                        null == n
                            ? []
                            : (function (e) {
                                  let n,
                                      t,
                                      l,
                                      { project: i, status: a, pendingBotPermissions: r, removedBotPermissions: u } = e,
                                      s = x(i, a, e.pendingPlacement),
                                      o = a?.newAppChannels ?? [],
                                      d = S.intl.string(j.default.xI4N6Q),
                                      c = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = T(
                                          ((n = (0, _.DO)(i)), a?.views == null ? n : n.filter((e) => !E.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      f = S.intl.string(j.default.wf2TdZ),
                                      m = (null == r ? [] : (0, P.PR)(r)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: f,
                                      })),
                                      g = S.intl.string(j.default.TRWWIX),
                                      v = null == u ? null : (0, P.sx)(u, r),
                                      A = (null == v ? [] : (0, P.PR)(v)).map((e) => ({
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
                                          let r = S.intl.string(j.default.cNoEi9);
                                          return void 0 === t || void 0 === l
                                              ? null == i || null == a
                                                  ? []
                                                  : (a.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [O("cover", r)]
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
                                                  : [O("cover", r)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: n, liveApplication: t, previewApplication: l } = e;
                                          if (null == t || null == l || !(0, h._7)(n)) return [];
                                          let i = [];
                                          if (
                                              (t.name !== n.name && i.push(O("name", S.intl.string(j.default.knevPu))),
                                              (l.icon ?? null) !== (t.icon ?? null))
                                          ) {
                                              let e = S.intl.string(j.default.H14A8i);
                                              i.push(
                                                  null == l.icon
                                                      ? {
                                                            key: "removed:icon",
                                                            group: "removed",
                                                            icon: "icon",
                                                            label: e,
                                                            detail: null,
                                                        }
                                                      : O("icon", e),
                                              );
                                          }
                                          return (
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (t.description ?? "") &&
                                                  i.push(O("description", S.intl.string(j.default.ynaGa1))),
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
                                                    : T([n], null == t ? "added" : null == l ? "removed" : "modified");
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
                                                              n?.deletable === !0 ? j.default.KinYZh : j.default.kHmH4q,
                                                              { channel: n?.name ?? l },
                                                          ),
                                                          detail: null,
                                                      };
                                                  })(e, n?.[e.id]),
                                              ),
                                              ...T(i, "removed"),
                                          ];
                                      })(a, e.removedAppChannels, s),
                                      ...T(
                                          ((l = i.preview_supported_surfaces),
                                          a?.publishState === "live_outdated" && null != l && (0, h._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (k.has(e) || (null == a.views && N.has(e))) && !l.includes(e),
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
                                  liveCoverImage: w,
                                  previewCoverImage: B,
                                  removedBotPermissions: H,
                                  pendingPlacement: L,
                                  removedAppChannels: R,
                              }),
                    [n, t, m, v, y, w, B, H, L, R],
                ),
                W = l.useMemo(
                    () =>
                        (0, C.I8)(t?.views)?.dropped.appChannels.map((e) => {
                            let { id: n } = e;
                            return n;
                        }) ?? [],
                    [t],
                ),
                U = l.useMemo(() => M(n, t, L), [n, t, L]),
                F =
                    null != n &&
                    (function (e) {
                        let { project: n, liveApplication: t, previewApplication: l } = e;
                        return !(0, h._7)(n) || (null != t && null != l);
                    })({ project: n, status: t, liveApplication: m, previewApplication: v, pendingBotPermissions: y }),
                K = null != n && q(t);
            l.useEffect(() => {
                null != e && K && !F && V(e);
            }, [e, K, F]);
            let Y =
                    0 === (t?.views?.viewsWithoutAppChannel ?? []).length
                        ? null
                        : S.intl.formatToPlainString(j.default.ksmlIO, { used: 5, limit: 5 }),
                Z = t?.pendingChangesSummary ?? z,
                D = t?.pendingChangesSummaryLoading === !0 && 0 === Z.length;
            return {
                changes: $,
                summaryItems: Z,
                summaryLoading: D,
                listed: K,
                pendingBotPermissions: y,
                viewPlacement: U,
                appChannelsLimitCaption: Y,
                removedAppChannelIds: W,
            };
        },
        ms: V,
        tW: G,
    },
);
