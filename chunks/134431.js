n(321073);
var l = n(582128),
    i = n(855986),
    u = n(587895),
    a = n(317525),
    r = n(71393),
    s = n(576705),
    o = n(233470),
    c = n(260498),
    d = n(951178),
    f = n(426035),
    p = n(959508),
    g = n(505807),
    v = n(29790),
    m = n(722701),
    h = n(811587),
    y = n(814662),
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
    return null != l && null != n && (0, g.T)(l, n, { personal: i })
        ? {
              ...(n.activity !== l.mounts.activity ? { activity: n.activity } : {}),
              ...(!i && n.voiceChannel !== l.mounts.voiceChannel ? { voiceChannel: n.voiceChannel } : {}),
          }
        : null;
}
function q(e, t) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: t, detail: null };
}
function E(e) {
    return null != e && !0 !== e.safetyHold && (0, h.l)(e.publishState);
}
function k(e) {
    return null != e && u.A.isHydrated(e) ? (u.A.getApplication(e) ?? null) : null;
}
let N = new Map();
function x(e) {
    if (null == e || u.A.isHydrated(e)) return Promise.resolve();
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
        SB: E,
        _k: function (e) {
            let {
                    project: t,
                    status: n,
                    liveApplication: o,
                    previewApplication: g,
                    pendingBotPermissions: h,
                } = (0, i.cf)(
                    [c.Ay, m.A, u.A, r.A, a.A, s.A],
                    () => {
                        let t;
                        return (
                            (null == (t = null == e ? null : c.Ay.getProject(e))
                                ? null
                                : {
                                      project: t,
                                      status: m.A.getPublishStatus(t.id),
                                      liveApplication: k(t.application_id),
                                      previewApplication: k(t.preview_application_id),
                                      pendingBotPermissions:
                                          "guild" === t.install_scope
                                              ? (0, f.P8)(
                                                    t,
                                                    null == t.guild_id ? null : r.A.getGuild(t.guild_id),
                                                    c.Ay.getIntegrationStatus(t.id),
                                                )
                                              : null,
                                  }) ?? {
                                project: null,
                                status: null,
                                liveApplication: null,
                                previewApplication: null,
                                pendingBotPermissions: null,
                            }
                        );
                    },
                    [e],
                ),
                N = (0, i.bG)([p.A], () => (null == e ? null : p.A.getPending(e)), [e]),
                x = l.useMemo(
                    () =>
                        null == t
                            ? []
                            : (function (e) {
                                  let t,
                                      n,
                                      l,
                                      { project: i, status: u, pendingBotPermissions: a } = e,
                                      r = S(i, u, e.pendingPlacement),
                                      s = u?.newAppChannels ?? [],
                                      o = w.intl.string(C.default.xI4N6Q),
                                      c = s.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: o,
                                      })),
                                      f = I(
                                          ((t = (0, A.DO)(i)), u?.views == null ? t : t.filter((e) => !_.has(e))),
                                          "added",
                                      ).filter((e) => 0 === c.length || "app_channel" !== e.icon),
                                      p = w.intl.string(C.default.wf2TdZ),
                                      g = (null == a ? [] : (0, y.PR)(a)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: p,
                                      }));
                                  return [
                                      ...c,
                                      ...f,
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
                                              (l.coverImage ?? null) !== (n.coverImage ?? null) &&
                                                  i.push(q("cover", w.intl.string(C.default.cNoEi9))),
                                              i
                                          );
                                      })(e),
                                      ...g,
                                      ...(null == (n = u?.views?.mounts) || null == r
                                          ? []
                                          : [
                                                [d.q7.ACTIVITY, n.activity, r.activity],
                                                [d.q7.VOICE_CHANNEL, n.voiceChannel, r.voiceChannel],
                                            ].flatMap((e) => {
                                                let [t, n, l] = e;
                                                return void 0 === l
                                                    ? []
                                                    : I([t], null == n ? "added" : null == l ? "removed" : "modified");
                                            })),
                                      ...(function (e, t, n) {
                                          let l = (0, v.I8)(e?.views);
                                          if (null == l) return [];
                                          let { moved: i, dropped: u } = l,
                                              a = [
                                                  ...(null != u.activity && n?.activity === void 0
                                                      ? [d.q7.ACTIVITY]
                                                      : []),
                                                  ...(null != u.voiceChannel && n?.voiceChannel === void 0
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
                                              ...u.appChannels.map((e) => j("removed", e, t)),
                                              ...I(a, "removed"),
                                          ];
                                      })(u, o, r),
                                      ...I(
                                          ((l = i.preview_supported_surfaces),
                                          u?.publishState === "live_outdated" && null != l && (0, d._7)(i)
                                              ? (i.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (b.has(e) || (null == u.views && P.has(e))) && !l.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                  ];
                              })({
                                  project: t,
                                  status: n,
                                  liveApplication: o,
                                  previewApplication: g,
                                  pendingBotPermissions: h,
                                  pendingPlacement: N,
                              }),
                    [t, n, o, g, h, N],
                ),
                H = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            let l = (0, v.db)(t?.views),
                                i = null == e ? null : S(e, t, n);
                            if (null == i || t?.views == null) return l;
                            let u = e?.install_scope === "user",
                                a =
                                    l ??
                                    (0, v.aO)(
                                        (0, v.$0)(t.views, {
                                            personal: u,
                                            live: !0,
                                            buildAppChannels: t.previewAppChannels,
                                        }),
                                    ),
                                { activity: r = a.activity, voiceChannel: s = a.voice_channel } = i;
                            return { ...a, activity: r, voice_channel: s };
                        })(t, n, N),
                    [t, n, N],
                ),
                O =
                    null != t &&
                    (function (e) {
                        let { project: t, liveApplication: n, previewApplication: l } = e;
                        return !(0, d._7)(t) || (null != n && null != l);
                    })({ project: t, status: n, liveApplication: o, previewApplication: g, pendingBotPermissions: h }),
                L = null != t && E(n);
            return (
                l.useEffect(() => {
                    null != e && L && !O && T(e);
                }, [e, L, O]),
                { changes: x, listed: L, pendingBotPermissions: h, viewPlacement: H }
            );
        },
        ms: T,
    },
);
