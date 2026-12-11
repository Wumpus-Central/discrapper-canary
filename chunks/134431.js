n(321073);
var l = n(582128),
    i = n(435558),
    r = n(855986),
    a = n(587895),
    u = n(47167),
    s = n(734057),
    o = n(317525),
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
    w = n(722701),
    _ = n(811587),
    b = n(814662),
    P = n(984782),
    I = n(652215),
    j = n(258576),
    S = n(146587);
let k = new Set([m.q7.APP_CHANNEL, m.q7.VOICE_CHANNEL, m.q7.ACTIVITY]),
    q = new Set([m.q7.BOT, m.q7.AUTOMOD, m.q7.OVERLAY]),
    E = new Set([m.q7.ACTIVITY, m.q7.VOICE_CHANNEL]);
function N(e, t) {
    let n = e.includes(m.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${t}:surface:${m.q7.APP_CHANNEL}`,
                      group: t,
                      icon: "app_channel",
                      label: S.intl.string(j.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = P.N.filter((t) => {
            let [n] = t;
            return e.includes(n);
        }).map((e) => {
            let [n, l] = e;
            return { key: `${t}:surface:${n}`, group: t, icon: n, label: S.intl.string(l), detail: null };
        });
    return [...n, ...l];
}
function x(e, t, n) {
    let l = t?.views,
        i = "user" === e.install_scope;
    return null != l && null != n && (0, A.T)(l, n, { personal: i })
        ? {
              ...(n.activity !== l.mounts.activity ? { activity: n.activity } : {}),
              ...(!i && n.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: n.voiceChannel } : {}),
          }
        : null;
}
function H(e, t) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: t, detail: null };
}
function T(e) {
    return null != e && !0 !== e.safetyHold && (0, _.l)(e.publishState);
}
function O(e) {
    return null != e && a.A.isHydrated(e) ? (a.A.getApplication(e) ?? null) : null;
}
let L = new Map();
function R(e) {
    if (null == e || a.A.isHydrated(e)) return Promise.resolve();
    let t = L.get(e);
    if (null != t) return t;
    let n = (async function (e) {
        try {
            await (0, v.$N)(e);
        } catch {
        } finally {
            L.delete(e);
        }
    })(e);
    return (L.set(e, n), n);
}
async function B(e) {
    let t = g.Ay.getProject(e);
    null != t && (0, m._7)(t) && (await Promise.all([R(t.application_id), R(t.preview_application_id)]));
}
n.d(
    t,
    {},
    {
        SB: T,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: v,
                    previewApplication: A,
                    pendingBotPermissions: _,
                    liveCoverImage: L,
                    previewCoverImage: R,
                    removedBotPermissions: $,
                } = (0, r.cf)(
                    [g.Ay, w.A, a.A, d.A, o.A, c.A],
                    () =>
                        (function (e) {
                            let t = null == e ? null : g.Ay.getProject(e);
                            if (null == t) return null;
                            let n = g.Ay.getIntegrationStatus(t.id);
                            return {
                                project: t,
                                status: w.A.getPublishStatus(t.id),
                                liveApplication: O(t.application_id),
                                previewApplication: O(t.preview_application_id),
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
                z = (0, r.bG)([y.A], () => (null == e ? null : y.A.getPending(e)), [e]),
                G = (0, r.bG)(
                    [s.A, c.A, f.default, p.A],
                    () => {
                        var e, t, l, i;
                        return (
                            (e = s.A),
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
                                      s = x(i, r, e.pendingPlacement),
                                      o = r?.newAppChannels ?? [],
                                      d = S.intl.string(j.default.xI4N6Q),
                                      c = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = N(
                                          ((t = (0, P.DO)(i)), r?.views == null ? t : t.filter((e) => !k.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      f = S.intl.string(j.default.wf2TdZ),
                                      v = (null == a ? [] : (0, b.PR)(a)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: f,
                                      })),
                                      g = S.intl.string(j.default.TRWWIX),
                                      h = null == u ? null : (0, b.sx)(u, a),
                                      y = (null == h ? [] : (0, b.PR)(h)).map((e) => ({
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
                                          let a = S.intl.string(j.default.cNoEi9);
                                          return void 0 === n || void 0 === l
                                              ? null == i || null == r
                                                  ? []
                                                  : (r.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [H("cover", a)]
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
                                                  : [H("cover", a)];
                                      })(e);
                                  return [
                                      ...c,
                                      ...p,
                                      ...(function (e) {
                                          let { project: t, liveApplication: n, previewApplication: l } = e;
                                          if (null == n || null == l || !(0, m._7)(t)) return [];
                                          let i = [];
                                          return (
                                              n.name !== t.name && i.push(H("name", S.intl.string(j.default.knevPu))),
                                              null != l.icon &&
                                                  l.icon !== n.icon &&
                                                  i.push(H("icon", S.intl.string(j.default.H14A8i))),
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (n.description ?? "") &&
                                                  i.push(H("description", S.intl.string(j.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...A.filter((e) => "modified" === e.group),
                                      ...v,
                                      ...y,
                                      ...(null == (n = r?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [m.q7.ACTIVITY, n.activity, s.activity],
                                                [m.q7.VOICE_CHANNEL, n.voiceChannel, s.voiceChannel],
                                            ].flatMap((e) => {
                                                let [t, n, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : N([t], null == n ? "added" : null == l ? "removed" : "modified");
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
                                                          label: S.intl.formatToPlainString(
                                                              t?.deletable === !0 ? j.default.KinYZh : j.default.kHmH4q,
                                                              { channel: t?.name ?? l },
                                                          ),
                                                          detail: null,
                                                      };
                                                  })(e, t?.[e.id]),
                                              ),
                                              ...N(i, "removed"),
                                          ];
                                      })(r, e.removedAppChannels, s),
                                      ...N(
                                          ((l = i.preview_supported_surfaces),
                                          r?.publishState === "live_outdated" && null != l && (0, m._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (q.has(e) || (null == r.views && E.has(e))) && !l.includes(e),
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
                                  pendingBotPermissions: _,
                                  liveCoverImage: L,
                                  previewCoverImage: R,
                                  removedBotPermissions: $,
                                  pendingPlacement: z,
                                  removedAppChannels: G,
                              }),
                    [t, n, v, A, _, L, R, $, z, G],
                ),
                V = l.useMemo(
                    () =>
                        (0, C.I8)(n?.views)?.dropped.appChannels.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [n],
                ),
                Y = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = (0, C.db)(t?.views),
                                i = null == e ? null : x(e, t, n);
                            if (null == i || t?.views == null) return l;
                            let r = e?.install_scope === "user",
                                a =
                                    l ??
                                    (0, C.aO)(
                                        (0, C.$0)(t.views, {
                                            personal: r,
                                            live: !0,
                                            buildAppChannels: t.previewAppChannels,
                                        }),
                                    ),
                                { activity: u = a.activity, voiceChannel: s = a.voice_channel } = i;
                            return { ...a, activity: u, voice_channel: s };
                        })(t, n, z),
                    [t, n, z],
                ),
                W =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, m._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: v, previewApplication: A, pendingBotPermissions: _ }),
                D = null != t && T(n);
            return (
                l.useEffect(() => {
                    null != e && D && !W && B(e);
                }, [e, D, W]),
                {
                    changes: M,
                    listed: D,
                    pendingBotPermissions: _,
                    viewPlacement: Y,
                    appChannelsLimitCaption:
                        0 === (n?.views?.viewsWithoutAppChannel ?? []).length
                            ? null
                            : S.intl.formatToPlainString(j.default.ksmlIO, { used: 5, limit: 5 }),
                    removedAppChannelIds: V,
                }
            );
        },
        ms: B,
    },
);
