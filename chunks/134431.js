n(321073);
var l = n(582128),
    i = n(855986),
    r = n(587895),
    a = n(317525),
    u = n(71393),
    s = n(576705),
    o = n(233470),
    d = n(260498),
    c = n(951178),
    f = n(426035),
    p = n(959508);
n(647193);
var v = n(505807),
    g = n(29790),
    m = n(722701),
    h = n(811587),
    y = n(814662),
    A = n(984782),
    w = n(258576),
    C = n(146587);
let _ = new Set([c.q7.APP_CHANNEL, c.q7.VOICE_CHANNEL, c.q7.ACTIVITY]),
    b = new Set([c.q7.BOT, c.q7.AUTOMOD, c.q7.OVERLAY]),
    P = new Set([c.q7.ACTIVITY, c.q7.VOICE_CHANNEL]);
function I(e, t) {
    let n = e.includes(c.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${t}:surface:${c.q7.APP_CHANNEL}`,
                      group: t,
                      icon: "app_channel",
                      label: C.intl.string(w.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = A.N.filter((t) => {
            let [n] = t;
            return e.includes(n);
        }).map((e) => {
            let [n, l] = e;
            return { key: `${t}:surface:${n}`, group: t, icon: n, label: C.intl.string(l), detail: null };
        });
    return [...n, ...l];
}
function j(e, t, n) {
    return { key: `${e}:channel:${t.id}`, group: e, icon: "app_channel", label: t.name, detail: n };
}
function S(e, t, n) {
    let l = t?.views,
        i = "user" === e.install_scope;
    return null != l && null != n && (0, v.T)(l, n, { personal: i })
        ? {
              ...(n.activity !== l.mounts.activity ? { activity: n.activity } : {}),
              ...(!i && n.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: n.voiceChannel } : {}),
          }
        : null;
}
function k(e, t) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: t, detail: null };
}
function q(e) {
    return null != e && !0 !== e.safetyHold && (0, h.l)(e.publishState);
}
function E(e) {
    return null != e && r.A.isHydrated(e) ? (r.A.getApplication(e) ?? null) : null;
}
let N = new Map();
function x(e) {
    if (null == e || r.A.isHydrated(e)) return Promise.resolve();
    let t = N.get(e);
    if (null != t) return t;
    let n = (async function (e) {
        try {
            await (0, o.$N)(e);
        } catch {
        } finally {
            N.delete(e);
        }
    })(e);
    return (N.set(e, n), n);
}
async function T(e) {
    let t = d.Ay.getProject(e);
    null != t && (0, c._7)(t) && (await Promise.all([x(t.application_id), x(t.preview_application_id)]));
}
n.d(
    t,
    {},
    {
        SB: q,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: o,
                    previewApplication: v,
                    pendingBotPermissions: h,
                    liveCoverImage: N,
                    previewCoverImage: x,
                    removedBotPermissions: H,
                } = (0, i.cf)(
                    [d.Ay, m.A, r.A, u.A, a.A, s.A],
                    () =>
                        (function (e) {
                            let t = null == e ? null : d.Ay.getProject(e);
                            if (null == t) return null;
                            let n = d.Ay.getIntegrationStatus(t.id);
                            return {
                                project: t,
                                status: m.A.getPublishStatus(t.id),
                                liveApplication: E(t.application_id),
                                previewApplication: E(t.preview_application_id),
                                pendingBotPermissions:
                                    "guild" === t.install_scope
                                        ? (0, f.P8)(t, null == t.guild_id ? null : u.A.getGuild(t.guild_id), n)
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
                O = (0, i.bG)([p.A], () => (null == e ? null : p.A.getPending(e)), [e]),
                L = l.useMemo(
                    () =>
                        null == t
                            ? []
                            : (function (e) {
                                  let t,
                                      n,
                                      l,
                                      { project: i, status: r, pendingBotPermissions: a, removedBotPermissions: u } = e,
                                      s = S(i, r, e.pendingPlacement),
                                      o = r?.newAppChannels ?? [],
                                      d = C.intl.string(w.default.xI4N6Q),
                                      f = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: d,
                                      })),
                                      p = I(
                                          ((t = (0, A.DO)(i)), r?.views == null ? t : t.filter((e) => !_.has(e))),
                                          "added",
                                      ).filter((e) => 0 === f.length || "app_channel" !== e.icon),
                                      v = C.intl.string(w.default.wf2TdZ),
                                      m = (null == a ? [] : (0, y.PR)(a)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: v,
                                      })),
                                      h = C.intl.string(w.default.TRWWIX),
                                      q = null == u ? null : (0, y.sx)(u, a),
                                      E = (null == q ? [] : (0, y.PR)(q)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: h,
                                      })),
                                      N = (function (e) {
                                          let {
                                              project: t,
                                              liveCoverImage: n,
                                              previewCoverImage: l,
                                              liveApplication: i,
                                              previewApplication: r,
                                          } = e;
                                          if (!(0, c._7)(t)) return [];
                                          let a = C.intl.string(w.default.cNoEi9);
                                          return void 0 === n || void 0 === l
                                              ? null == i || null == r
                                                  ? []
                                                  : (r.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [k("cover", a)]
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
                                                  : [k("cover", a)];
                                      })(e);
                                  return [
                                      ...f,
                                      ...p,
                                      ...(function (e) {
                                          let { project: t, liveApplication: n, previewApplication: l } = e;
                                          if (null == n || null == l || !(0, c._7)(t)) return [];
                                          let i = [];
                                          return (
                                              n.name !== t.name && i.push(k("name", C.intl.string(w.default.knevPu))),
                                              null != l.icon &&
                                                  l.icon !== n.icon &&
                                                  i.push(k("icon", C.intl.string(w.default.H14A8i))),
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (n.description ?? "") &&
                                                  i.push(k("description", C.intl.string(w.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...N.filter((e) => "modified" === e.group),
                                      ...m,
                                      ...E,
                                      ...(null == (n = r?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [c.q7.ACTIVITY, n.activity, s.activity],
                                                [c.q7.VOICE_CHANNEL, n.voiceChannel, s.voiceChannel],
                                            ].flatMap((e) => {
                                                let [t, n, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : I([t], null == n ? "added" : null == l ? "removed" : "modified");
                                            })),
                                      ...(function (e, t, n) {
                                          let l = (0, g.I8)(e?.views);
                                          if (null == l) return [];
                                          let { moved: i, dropped: r } = l,
                                              a = [
                                                  ...(null != r.activity && n?.activity === void 0
                                                      ? [c.q7.ACTIVITY]
                                                      : []),
                                                  ...(null != r.voiceChannel && n?.voiceChannel === void 0
                                                      ? [c.q7.VOICE_CHANNEL]
                                                      : []),
                                              ];
                                          return [
                                              ...i.map((t) => {
                                                  let n;
                                                  return j(
                                                      "modified",
                                                      t,
                                                      C.intl.formatToPlainString(w.default["5/4D6h"], {
                                                          view:
                                                              ((n = t.view),
                                                              e?.views?.views.find((e) => e.id === n)?.name ?? n),
                                                      }),
                                                  );
                                              }),
                                              ...r.appChannels.map((e) => j("removed", e, t)),
                                              ...I(a, "removed"),
                                          ];
                                      })(r, d, s),
                                      ...I(
                                          ((l = i.preview_supported_surfaces),
                                          r?.publishState === "live_outdated" && null != l && (0, c._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (b.has(e) || (null == r.views && P.has(e))) && !l.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                      ...N.filter((e) => "removed" === e.group),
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
                                  liveApplication: o,
                                  previewApplication: v,
                                  pendingBotPermissions: h,
                                  liveCoverImage: N,
                                  previewCoverImage: x,
                                  removedBotPermissions: H,
                                  pendingPlacement: O,
                              }),
                    [t, n, o, v, h, N, x, H, O],
                ),
                R = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = (0, g.db)(t?.views),
                                i = null == e ? null : S(e, t, n);
                            if (null == i || t?.views == null) return l;
                            let r = e?.install_scope === "user",
                                a =
                                    l ??
                                    (0, g.aO)(
                                        (0, g.$0)(t.views, {
                                            personal: r,
                                            live: !0,
                                            buildAppChannels: t.previewAppChannels,
                                        }),
                                    ),
                                { activity: u = a.activity, voiceChannel: s = a.voice_channel } = i;
                            return { ...a, activity: u, voice_channel: s };
                        })(t, n, O),
                    [t, n, O],
                ),
                $ =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, c._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: o, previewApplication: v, pendingBotPermissions: h }),
                z = null != t && q(n);
            return (
                l.useEffect(() => {
                    null != e && z && !$ && T(e);
                }, [e, z, $]),
                {
                    changes: L,
                    listed: z,
                    pendingBotPermissions: h,
                    viewPlacement: R,
                    appChannelsLimitCaption:
                        0 === (n?.views?.viewsWithoutAppChannel ?? []).length
                            ? null
                            : C.intl.formatToPlainString(w.default.ksmlIO, { used: 5, limit: 5 }),
                }
            );
        },
        ms: T,
    },
);
