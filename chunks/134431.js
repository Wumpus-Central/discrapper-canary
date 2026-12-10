n(321073);
var l = n(582128),
    i = n(855986),
    r = n(587895),
    u = n(317525),
    a = n(71393),
    s = n(576705),
    o = n(233470),
    c = n(260498),
    d = n(951178),
    f = n(426035),
    p = n(959508),
    v = n(505807),
    g = n(29790),
    m = n(722701),
    y = n(811587),
    h = n(814662),
    A = n(984782),
    C = n(258576),
    w = n(792996);
let _ = new Set([d.q7.APP_CHANNEL, d.q7.VOICE_CHANNEL, d.q7.ACTIVITY]),
    b = new Set([d.q7.BOT, d.q7.AUTOMOD, d.q7.OVERLAY]),
    P = new Set([d.q7.ACTIVITY, d.q7.VOICE_CHANNEL]);
function I(e, t) {
    let n = e.includes(d.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${t}:surface:${d.q7.APP_CHANNEL}`,
                      group: t,
                      icon: "app_channel",
                      label: w.intl.string(C.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = A.N.filter((t) => {
            let [n] = t;
            return e.includes(n);
        }).map((e) => {
            let [n, l] = e;
            return { key: `${t}:surface:${n}`, group: t, icon: n, label: w.intl.string(l), detail: null };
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
function q(e, t) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: t, detail: null };
}
function k(e) {
    return null != e && !0 !== e.safetyHold && (0, y.l)(e.publishState);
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
    let t = c.Ay.getProject(e);
    null != t && (0, d._7)(t) && (await Promise.all([x(t.application_id), x(t.preview_application_id)]));
}
n.d(
    t,
    {},
    {
        SB: k,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: o,
                    previewApplication: v,
                    pendingBotPermissions: y,
                    liveCoverImage: N,
                    previewCoverImage: x,
                    removedBotPermissions: H,
                } = (0, i.cf)(
                    [c.Ay, m.A, r.A, a.A, u.A, s.A],
                    () =>
                        (function (e) {
                            let t = null == e ? null : c.Ay.getProject(e);
                            if (null == t) return null;
                            let n = c.Ay.getIntegrationStatus(t.id);
                            return {
                                project: t,
                                status: m.A.getPublishStatus(t.id),
                                liveApplication: E(t.application_id),
                                previewApplication: E(t.preview_application_id),
                                pendingBotPermissions:
                                    "guild" === t.install_scope
                                        ? (0, f.P8)(t, null == t.guild_id ? null : a.A.getGuild(t.guild_id), n)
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
                R = l.useMemo(
                    () =>
                        null == t
                            ? []
                            : (function (e) {
                                  let t,
                                      n,
                                      l,
                                      { project: i, status: r, pendingBotPermissions: u, removedBotPermissions: a } = e,
                                      s = S(i, r, e.pendingPlacement),
                                      o = r?.newAppChannels ?? [],
                                      c = w.intl.string(C.default.xI4N6Q),
                                      f = o.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: c,
                                      })),
                                      p = I(
                                          ((t = (0, A.DO)(i)), r?.views == null ? t : t.filter((e) => !_.has(e))),
                                          "added",
                                      ).filter((e) => 0 === f.length || "app_channel" !== e.icon),
                                      v = w.intl.string(C.default.wf2TdZ),
                                      m = (null == u ? [] : (0, h.PR)(u)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: v,
                                      })),
                                      y = w.intl.string(C.default.TRWWIX),
                                      k = null == a ? null : (0, h.sx)(a, u),
                                      E = (null == k ? [] : (0, h.PR)(k)).map((e) => ({
                                          key: `modified:permission-removed:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: y,
                                      })),
                                      N = (function (e) {
                                          let {
                                              project: t,
                                              liveCoverImage: n,
                                              previewCoverImage: l,
                                              liveApplication: i,
                                              previewApplication: r,
                                          } = e;
                                          if (!(0, d._7)(t)) return [];
                                          let u = w.intl.string(C.default.cNoEi9);
                                          return void 0 === n || void 0 === l
                                              ? null == i || null == r
                                                  ? []
                                                  : (r.coverImage ?? null) !== (i.coverImage ?? null)
                                                    ? [q("cover", u)]
                                                    : []
                                              : n === l
                                                ? []
                                                : null == l
                                                  ? [
                                                        {
                                                            key: "removed:cover",
                                                            group: "removed",
                                                            icon: "cover",
                                                            label: u,
                                                            detail: null,
                                                        },
                                                    ]
                                                  : [q("cover", u)];
                                      })(e);
                                  return [
                                      ...f,
                                      ...p,
                                      ...(function (e) {
                                          let { project: t, liveApplication: n, previewApplication: l } = e;
                                          if (null == n || null == l || !(0, d._7)(t)) return [];
                                          let i = [];
                                          return (
                                              n.name !== t.name && i.push(q("name", w.intl.string(C.default.knevPu))),
                                              null != l.icon &&
                                                  l.icon !== n.icon &&
                                                  i.push(q("icon", w.intl.string(C.default.H14A8i))),
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (n.description ?? "") &&
                                                  i.push(q("description", w.intl.string(C.default.ynaGa1))),
                                              i
                                          );
                                      })(e),
                                      ...N.filter((e) => "modified" === e.group),
                                      ...m,
                                      ...E,
                                      ...(null == (n = r?.views?.mounts) || null == s
                                          ? []
                                          : [
                                                [d.q7.ACTIVITY, n.activity, s.activity],
                                                [d.q7.VOICE_CHANNEL, n.voiceChannel, s.voiceChannel],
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
                                              u = [
                                                  ...(null != r.activity && n?.activity === void 0
                                                      ? [d.q7.ACTIVITY]
                                                      : []),
                                                  ...(null != r.voiceChannel && n?.voiceChannel === void 0
                                                      ? [d.q7.VOICE_CHANNEL]
                                                      : []),
                                              ];
                                          return [
                                              ...i.map((t) => {
                                                  let n;
                                                  return j(
                                                      "modified",
                                                      t,
                                                      w.intl.formatToPlainString(C.default["5/4D6h"], {
                                                          view:
                                                              ((n = t.view),
                                                              e?.views?.views.find((e) => e.id === n)?.name ?? n),
                                                      }),
                                                  );
                                              }),
                                              ...r.appChannels.map((e) => j("removed", e, t)),
                                              ...I(u, "removed"),
                                          ];
                                      })(r, c, s),
                                      ...I(
                                          ((l = i.preview_supported_surfaces),
                                          r?.publishState === "live_outdated" && null != l && (0, d._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (b.has(e) || (null == r.views && P.has(e))) && !l.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                      ...N.filter((e) => "removed" === e.group),
                                  ];
                              })({
                                  project: t,
                                  status: n,
                                  liveApplication: o,
                                  previewApplication: v,
                                  pendingBotPermissions: y,
                                  liveCoverImage: N,
                                  previewCoverImage: x,
                                  removedBotPermissions: H,
                                  pendingPlacement: O,
                              }),
                    [t, n, o, v, y, N, x, H, O],
                ),
                L = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = (0, g.db)(t?.views),
                                i = null == e ? null : S(e, t, n);
                            if (null == i || t?.views == null) return l;
                            let r = e?.install_scope === "user",
                                u =
                                    l ??
                                    (0, g.aO)(
                                        (0, g.$0)(t.views, {
                                            personal: r,
                                            live: !0,
                                            buildAppChannels: t.previewAppChannels,
                                        }),
                                    ),
                                { activity: a = u.activity, voiceChannel: s = u.voice_channel } = i;
                            return { ...u, activity: a, voice_channel: s };
                        })(t, n, O),
                    [t, n, O],
                ),
                $ =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, d._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: o, previewApplication: v, pendingBotPermissions: y }),
                z = null != t && k(n);
            return (
                l.useEffect(() => {
                    null != e && z && !$ && T(e);
                }, [e, z, $]),
                { changes: R, listed: z, pendingBotPermissions: y, viewPlacement: L }
            );
        },
        ms: T,
    },
);
