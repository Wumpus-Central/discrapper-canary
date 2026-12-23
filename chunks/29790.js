var l = t(435558);
t(647193);
var a = t(65051);
let i = 0;
function r(e, n) {
    return ((i += 1), { key: `channel-${i}`, name: e, view: n });
}
function u(e, n) {
    let [t] = n;
    return null == t
        ? null
        : null != e &&
            n.some((n) => {
                let { id: t } = n;
                return t === e;
            })
          ? e
          : t.id;
}
function s(e, n) {
    if (e.length <= n) return e;
    let t = n > 0 && e.charCodeAt(n - 1) >= 55296 && 56319 >= e.charCodeAt(n - 1) ? n - 1 : n;
    return e.slice(0, t);
}
function c(e, n, t) {
    if (e.appChannels.length >= 5) return e;
    let l = n.find((e) => {
        let { id: n } = e;
        return n === t;
    });
    return null == l
        ? e
        : {
              ...e,
              appChannels: [
                  ...e.appChannels,
                  r(
                      (function (e, n) {
                          let t = new Set(n.map((e) => (0, a.A)(o(e))));
                          if (!t.has((0, a.A)(e))) return e;
                          for (let n = 2; ; n++) {
                              let l = ` ${n}`,
                                  i = s(e, Math.max(1, 100 - l.length)).trimEnd(),
                                  r = `${i}${l}`;
                              if (!t.has((0, a.A)(r))) return r;
                          }
                      })(
                          (function (e) {
                              let n = [e.name.trim(), e.id].find((e) => "" !== (0, a.A)(e) && e.length <= 100);
                              if (null != n) return n;
                              let t = (0, a.A)(e.name.trim()),
                                  l = (0, a.A)(e.id);
                              return s("" !== t ? t : "" !== l ? l : "app", 100);
                          })(l),
                          e.appChannels,
                      ),
                      l.id,
                  ),
              ],
          };
}
function p(e) {
    let n = new Set(
        e.appChannels.map((e) => {
            let { view: n } = e;
            return n;
        }),
    );
    return (null != e.activity && n.add(e.activity), null != e.voiceChannel && n.add(e.voiceChannel), n);
}
function h(e, n) {
    if ("" === e) return "empty";
    if (e.length > 100) return "too_long";
    let t = (0, a.A)(e);
    return "" === t ? "unusable" : n.has(t) ? "duplicate" : null;
}
function o(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function v(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => {
            let t = o(e),
                l = null != n && d(e, n);
            return {
                name: t,
                view: e.view,
                ...(l && e.private && { private: !0 }),
                ...(l && null != e.originalName && (0, a.A)(e.originalName) !== (0, a.A)(t) && { custom_name: !0 }),
            };
        }),
    };
}
function f(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        { activity: t, voiceChannel: l, appChannels: a } = e.mounts,
        i = (e) => null != e && n.has(e),
        r = a.filter((e) => n.has(e.view));
    if (!i(t) && !i(l) && 0 === r.length) return null;
    let u = e.views[0]?.id ?? null;
    return {
        wire: {
            activity: i(t) ? u : t,
            voice_channel: i(l) ? u : l,
            app_channels: a
                .filter((e) => !n.has(e.view))
                .map((e) => {
                    let { name: n, view: t } = e;
                    return { name: n, view: t };
                }),
        },
        dropped: { activity: i(t) && null == u ? t : null, voiceChannel: i(l) && null == u ? l : null, appChannels: r },
    };
}
function d(e, n) {
    return !n.some((n) => n.name === (0, a.A)(o(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: i, channelName: s = () => void 0, buildAppChannels: c = [] } = n,
                p =
                    e.placed || i || 0 === e.views.length
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      a = s(n) ?? t;
                                  return { ...r(a, l), existing: { id: n, currentName: a, recordedName: t } };
                              }),
                          })
                        : (function (e, n) {
                              var t;
                              let l,
                                  [i] = e;
                              if (null == i) return { activity: null, voiceChannel: null, appChannels: [] };
                              if (n) return { activity: i.id, voiceChannel: null, appChannels: [] };
                              let u = e.filter((e) => e.suggestedSurfaces.includes("app_channel")),
                                  s = e.some((e) => e.suggestedSurfaces.length > 0);
                              return {
                                  activity: i.id,
                                  voiceChannel: i.id,
                                  appChannels: ((t = s ? u : [i]),
                                  (l = new Set()),
                                  t.flatMap((e) => {
                                      let n = [e.name.trim(), e.id].find((e) => {
                                          let n = (0, a.A)(e);
                                          return "" !== n && e.length <= 100 && !l.has(n);
                                      });
                                      return null == n ? [] : (l.add((0, a.A)(n)), [r(n, e.id)]);
                                  })).slice(0, 5),
                              };
                          })(e.views, l);
            if (l)
                return {
                    activity: u(p.activity ?? p.appChannels[0]?.view ?? null, e.views),
                    voiceChannel: null,
                    appChannels: [],
                };
            let h = { ...p, activity: u(p.activity, e.views), voiceChannel: u(p.voiceChannel, e.views) };
            return i && !e.placed
                ? (function (e, n, t) {
                      let [l] = n;
                      if (null == l) return e;
                      let i = new Set(
                              n.map((e) => {
                                  let { id: n } = e;
                                  return n;
                              }),
                          ),
                          u = new Set(e.appChannels.map((e) => (0, a.A)(o(e)))),
                          s = t.flatMap((e) => {
                              let n = (0, a.A)(e);
                              return "" === n || u.has(n) ? [] : (u.add(n), [r(e, i.has(e) ? e : l.id)]);
                          });
                      return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                  })(h, e.views, c)
                : h;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => d(e, n)).length;
        },
        I8: f,
        OT: function (e, n, t) {
            let { live: a, placed: i, mounted: r } = t,
                u = v(e, r),
                s = u.app_channels.some((e) => e.private);
            return a && !i && !s && (0, l.isEqual)(u, v(n)) ? null : u;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = p(e),
                i = [...l].filter((e) => !t.has(e)),
                r = new Map(),
                u = new Set();
            for (let n of e.appChannels) {
                let e = o(n),
                    t = h(e, u);
                null != t ? r.set(n.key, t) : u.add((0, a.A)(e));
            }
            return {
                channelErrors: r,
                missingViews: i,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: r.size > 0 || i.length > 0,
            };
        },
        aN: function (e, n) {
            return e.appChannels
                .filter((e) => d(e, n))
                .map((e) => ({ key: e.key, label: `#${(0, a.A)(e.name)}`, isPrivate: e.private ?? !1 }));
        },
        aO: v,
        db: function (e) {
            var n;
            let t,
                l,
                { personal: a = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (null == e || !e.placed) return null;
            let i = e.views[0]?.id ?? null,
                r = f(e),
                s =
                    null != r
                        ? r.wire
                        : {
                              activity: e.mounts.activity,
                              voice_channel: e.mounts.voiceChannel,
                              app_channels: e.mounts.appChannels.map((e) => {
                                  let { name: n, view: t } = e;
                                  return { name: n, view: t };
                              }),
                          };
            return a
                ? {
                      activity: u(s.activity ?? e.mounts.appChannels[0]?.view ?? null, e.views),
                      voice_channel: null,
                      app_channels: [],
                  }
                : ((n = { ...s, activity: s.activity ?? i, voice_channel: s.voice_channel ?? i }),
                  (t = new Set(
                      n.app_channels.map((e) => {
                          let { view: n } = e;
                          return n;
                      }),
                  )),
                  0 ===
                  (l = (e.newViewChannels ?? []).filter((e) => {
                      let { view: n } = e;
                      return !t.has(n);
                  })).length
                      ? n
                      : {
                            ...n,
                            app_channels: [
                                ...n.app_channels,
                                ...l.map((e) => {
                                    let { name: n, view: t } = e;
                                    return { name: n, view: t };
                                }),
                            ].slice(0, 5),
                        });
        },
        fG: function (e, n) {
            if (e.appChannels.length >= 5 || 0 === n.length) return e;
            let t = p(e),
                l =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return c(e, n, l.id);
        },
        k5: function (e, n, t) {
            let l = "activity" === e ? n.activity : n.voiceChannel;
            return null != l &&
                t.some((e) => {
                    let { id: n } = e;
                    return n === l;
                })
                ? l
                : ((t.find((n) => n.suggestedSurfaces.includes(e)) ?? t[0])?.id ?? null);
        },
        mT: function (e, n) {
            let t = new Set(
                    e.appChannels.map((e) => {
                        let { view: n } = e;
                        return n;
                    }),
                ),
                l = (n.newViewChannels ?? []).filter((e) => {
                    let { view: n } = e;
                    return !t.has(n);
                });
            return 0 === l.length
                ? e
                : {
                      ...e,
                      appChannels: [
                          ...e.appChannels,
                          ...l.map((e) => {
                              let { name: n, view: t } = e;
                              return r(n, t);
                          }),
                      ].slice(0, 5),
                  };
        },
        sr: h,
        vI: c,
        zw: function (e, n, t) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Set(),
                i = p(e);
            function r(n, r, u) {
                let s = e.appChannels
                        .filter((e) => e.view === n)
                        .map((e) => ({
                            key: e.key,
                            name: e.existing?.currentName ?? (0, a.A)(e.name),
                            creates: d(e, t),
                        })),
                    c = {
                        view: n,
                        name: r,
                        missing: u,
                        channels: s.map((e) => e.name),
                        createsChannel: s.some((e) => e.creates),
                        appChannels: s,
                    };
                return (
                    !u && (l.has(n) && 0 === s.length ? (c.status = "cant_add") : i.has(n) || (c.status = "unplaced")),
                    c
                );
            }
            let u = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                s = [...p(e)].filter((e) => !u.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return r(n, t, !1);
                }),
                ...s.map((e) => r(e, e, !0)),
            ];
        },
    },
);
