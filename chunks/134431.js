t(321073);
var l = t(582128),
    i = t(855986),
    u = t(587895),
    a = t(317525),
    r = t(71393),
    s = t(576705),
    c = t(233470),
    o = t(260498),
    d = t(951178),
    f = t(426035),
    p = t(29790),
    h = t(722701),
    g = t(811587),
    v = t(814662),
    m = t(984782),
    C = t(258576),
    y = t(792996);
let w = new Set([d.q7.APP_CHANNEL, d.q7.VOICE_CHANNEL, d.q7.ACTIVITY]),
    A = new Set([d.q7.BOT, d.q7.AUTOMOD, d.q7.OVERLAY]),
    _ = new Set([d.q7.ACTIVITY, d.q7.VOICE_CHANNEL]);
function b(e, n) {
    let t = e.includes(d.q7.APP_CHANNEL)
            ? [
                  {
                      key: `${n}:surface:${d.q7.APP_CHANNEL}`,
                      group: n,
                      icon: "app_channel",
                      label: y.intl.string(C.default.xI4N6Q),
                      detail: null,
                  },
              ]
            : [],
        l = m.N.filter((n) => {
            let [t] = n;
            return e.includes(t);
        }).map((e) => {
            let [t, l] = e;
            return { key: `${n}:surface:${t}`, group: n, icon: t, label: y.intl.string(l), detail: null };
        });
    return [...t, ...l];
}
function P(e, n, t) {
    return { key: `${e}:channel:${n.id}`, group: e, icon: "app_channel", label: n.name, detail: t };
}
function I(e, n) {
    return { key: `modified:${e}`, group: "modified", icon: e, label: n, detail: null };
}
function S(e) {
    return null != e && !0 !== e.safetyHold && (0, g.l)(e.publishState);
}
function q(e) {
    return null != e && u.A.isHydrated(e) ? (u.A.getApplication(e) ?? null) : null;
}
let N = new Map();
function k(e) {
    if (null == e || u.A.isHydrated(e)) return Promise.resolve();
    let n = N.get(e);
    if (null != n) return n;
    let t = (async function (e) {
        try {
            await (0, c.$N)(e);
        } catch {
        } finally {
            N.delete(e);
        }
    })(e);
    return (N.set(e, t), t);
}
async function j(e) {
    let n = o.Ay.getProject(e);
    null != n && (0, d._7)(n) && (await Promise.all([k(n.application_id), k(n.preview_application_id)]));
}
t.d(
    n,
    {},
    {
        SB: S,
        _k: function (e) {
            let {
                    project: n,
                    status: t,
                    liveApplication: c,
                    previewApplication: g,
                    pendingBotPermissions: N,
                } = (0, i.cf)(
                    [o.Ay, h.A, u.A, r.A, a.A, s.A],
                    () => {
                        let n;
                        return (
                            (null == (n = null == e ? null : o.Ay.getProject(e))
                                ? null
                                : {
                                      project: n,
                                      status: h.A.getPublishStatus(n.id),
                                      liveApplication: q(n.application_id),
                                      previewApplication: q(n.preview_application_id),
                                      pendingBotPermissions:
                                          "guild" === n.install_scope
                                              ? (0, f.P8)(
                                                    n,
                                                    null == n.guild_id ? null : r.A.getGuild(n.guild_id),
                                                    o.Ay.getIntegrationStatus(n.id),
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
                k = l.useMemo(
                    () =>
                        null == n
                            ? []
                            : (function (e) {
                                  let n,
                                      t,
                                      { project: l, status: i, pendingBotPermissions: u } = e,
                                      a = i?.newAppChannels ?? [],
                                      r = y.intl.string(C.default.xI4N6Q),
                                      s = a.map((e) => ({
                                          key: `added:channel:${e}`,
                                          group: "added",
                                          icon: "app_channel",
                                          label: e,
                                          detail: r,
                                      })),
                                      c = b(
                                          ((n = (0, m.DO)(l)), i?.views == null ? n : n.filter((e) => !w.has(e))),
                                          "added",
                                      ).filter((e) => 0 === s.length || "app_channel" !== e.icon),
                                      o = y.intl.string(C.default.wf2TdZ),
                                      f = (null == u ? [] : (0, v.PR)(u)).map((e) => ({
                                          key: `modified:permission:${e}`,
                                          group: "modified",
                                          icon: "permission",
                                          label: e,
                                          detail: o,
                                      }));
                                  return [
                                      ...s,
                                      ...c,
                                      ...(function (e) {
                                          let { project: n, liveApplication: t, previewApplication: l } = e;
                                          if (null == t || null == l || !(0, d._7)(n)) return [];
                                          let i = [];
                                          return (
                                              t.name !== n.name && i.push(I("name", y.intl.string(C.default.knevPu))),
                                              null != l.icon &&
                                                  l.icon !== t.icon &&
                                                  i.push(I("icon", y.intl.string(C.default.H14A8i))),
                                              Array.from((l.description ?? "").trim())
                                                  .slice(0, 400)
                                                  .join("")
                                                  .trim() !== (t.description ?? "") &&
                                                  i.push(I("description", y.intl.string(C.default.ynaGa1))),
                                              (l.coverImage ?? null) !== (t.coverImage ?? null) &&
                                                  i.push(I("cover", y.intl.string(C.default.cNoEi9))),
                                              i
                                          );
                                      })(e),
                                      ...f,
                                      ...(function (e, n) {
                                          let t = (0, p.I8)(e?.views);
                                          if (null == t) return [];
                                          let { moved: l, dropped: i } = t,
                                              u = [
                                                  ...(null != i.activity ? [d.q7.ACTIVITY] : []),
                                                  ...(null != i.voiceChannel ? [d.q7.VOICE_CHANNEL] : []),
                                              ];
                                          return [
                                              ...l.map((n) => {
                                                  let t;
                                                  return P(
                                                      "modified",
                                                      n,
                                                      y.intl.formatToPlainString(C.default["5/4D6h"], {
                                                          view:
                                                              ((t = n.view),
                                                              e?.views?.views.find((e) => e.id === t)?.name ?? t),
                                                      }),
                                                  );
                                              }),
                                              ...i.appChannels.map((e) => P("removed", e, n)),
                                              ...b(u, "removed"),
                                          ];
                                      })(i, r),
                                      ...b(
                                          ((t = l.preview_supported_surfaces),
                                          i?.publishState === "live_outdated" && null != t && (0, d._7)(l)
                                              ? (l.supported_surfaces ?? []).filter(
                                                    (e) =>
                                                        (A.has(e) || (null == i.views && _.has(e))) && !t.includes(e),
                                                )
                                              : []),
                                          "removed",
                                      ),
                                  ];
                              })({
                                  project: n,
                                  status: t,
                                  liveApplication: c,
                                  previewApplication: g,
                                  pendingBotPermissions: N,
                              }),
                    [n, t, c, g, N],
                ),
                E = l.useMemo(() => (0, p.db)(t?.views), [t]),
                x =
                    null != n &&
                    (function (e) {
                        let { project: n, liveApplication: t, previewApplication: l } = e;
                        return !(0, d._7)(n) || (null != t && null != l);
                    })({ project: n, status: t, liveApplication: c, previewApplication: g, pendingBotPermissions: N }),
                T = null != n && S(t);
            return (
                l.useEffect(() => {
                    null != e && T && !x && j(e);
                }, [e, T, x]),
                { changes: k, listed: T, pendingBotPermissions: N, viewPlacement: E }
            );
        },
        ms: j,
    },
);
