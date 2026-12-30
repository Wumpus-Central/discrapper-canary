var l = t(435558);
t(647193);
var a = t(65051);
let i = 0;
function u(e, n) {
    return ((i += 1), { key: `channel-${i}`, name: e, view: n });
}
function r(e, n) {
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
function c(e, n) {
    if (e.length <= n) return e;
    let t = n > 0 && e.charCodeAt(n - 1) >= 55296 && 56319 >= e.charCodeAt(n - 1) ? n - 1 : n;
    return e.slice(0, t);
}
function s(e, n, t) {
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
                  u(
                      (function (e, n) {
                          let t = new Set(n.map((e) => (0, a.A)(o(e))));
                          if (!t.has((0, a.A)(e))) return e;
                          for (let n = 2; ; n++) {
                              let l = ` ${n}`,
                                  i = c(e, Math.max(1, 100 - l.length)).trimEnd(),
                                  u = `${i}${l}`;
                              if (!t.has((0, a.A)(u))) return u;
                          }
                      })(
                          (function (e) {
                              let n = [e.name.trim(), e.id].find((e) => "" !== (0, a.A)(e) && e.length <= 100);
                              if (null != n) return n;
                              let t = (0, a.A)(e.name.trim()),
                                  l = (0, a.A)(e.id);
                              return c("" !== t ? t : "" !== l ? l : "app", 100);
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
function f(e) {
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
function v(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        { activity: t, voiceChannel: l, appChannels: a } = e.mounts,
        i = (e) => null != e && n.has(e),
        u = a.filter((e) => n.has(e.view));
    if (!i(t) && !i(l) && 0 === u.length) return null;
    let r = e.views[0]?.id ?? null;
    return {
        wire: {
            activity: i(t) ? r : t,
            voice_channel: i(l) ? r : l,
            app_channels: a
                .filter((e) => !n.has(e.view))
                .map((e) => {
                    let { name: n, view: t } = e;
                    return { name: n, view: t };
                }),
        },
        dropped: { activity: i(t) && null == r ? t : null, voiceChannel: i(l) && null == r ? l : null, appChannels: u },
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
            let { personal: l, live: i, channelName: c = () => void 0, buildAppChannels: s = [] } = n,
                p =
                    e.placed || i || 0 === e.views.length
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      a = c(n) ?? t;
                                  return { ...u(a, l), existing: { id: n, currentName: a, recordedName: t } };
                              }),
                          })
                        : (function (e, n) {
                              var t;
                              let l,
                                  [i] = e;
                              if (null == i) return { activity: null, voiceChannel: null, appChannels: [] };
                              if (n) return { activity: i.id, voiceChannel: null, appChannels: [] };
                              let r = e.filter((e) => e.suggestedSurfaces.includes("app_channel")),
                                  c = e.some((e) => e.suggestedSurfaces.length > 0);
                              return {
                                  activity: i.id,
                                  voiceChannel: i.id,
                                  appChannels: ((t = c ? r : [i]),
                                  (l = new Set()),
                                  t.flatMap((e) => {
                                      let n = [e.name.trim(), e.id].find((e) => {
                                          let n = (0, a.A)(e);
                                          return "" !== n && e.length <= 100 && !l.has(n);
                                      });
                                      return null == n ? [] : (l.add((0, a.A)(n)), [u(n, e.id)]);
                                  })).slice(0, 5),
                              };
                          })(e.views, l);
            if (l)
                return {
                    activity: r(p.activity ?? p.appChannels[0]?.view ?? null, e.views),
                    voiceChannel: null,
                    appChannels: [],
                };
            let h =
                    i && !e.placed
                        ? (function (e, n, t) {
                              let [l] = n;
                              if (null == l) return e;
                              let i = new Set(
                                      n.map((e) => {
                                          let { id: n } = e;
                                          return n;
                                      }),
                                  ),
                                  r = new Set(e.appChannels.map((e) => (0, a.A)(o(e)))),
                                  c = t.flatMap((e) => {
                                      let n = (0, a.A)(e);
                                      return "" === n || r.has(n) ? [] : (r.add(n), [u(e, i.has(e) ? e : l.id)]);
                                  });
                              return { ...e, appChannels: [...e.appChannels, ...c].slice(0, 5) };
                          })(p, e.views, s)
                        : p,
                f = e.placed && (null != h.activity || null != h.voiceChannel || h.appChannels.length > 0);
            return {
                ...h,
                activity: f && null == h.activity ? null : r(h.activity, e.views),
                voiceChannel: f && null == h.voiceChannel ? null : r(h.voiceChannel, e.views),
            };
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => d(e, n)).length;
        },
        I8: v,
        OT: function (e, n, t) {
            let { live: a, placed: i, mounted: u } = t,
                r = f(e, u),
                c = r.app_channels.some((e) => e.private);
            return a && !i && !c && (0, l.isEqual)(r, f(n)) ? null : r;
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
                u = new Map(),
                r = new Set();
            for (let n of e.appChannels) {
                let e = o(n),
                    t = h(e, r);
                null != t ? u.set(n.key, t) : r.add((0, a.A)(e));
            }
            return {
                channelErrors: u,
                missingViews: i,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: u.size > 0 || i.length > 0,
            };
        },
        aN: function (e, n) {
            return e.appChannels
                .filter((e) => d(e, n))
                .map((e) => ({ key: e.key, label: `#${(0, a.A)(e.name)}`, isPrivate: e.private ?? !1 }));
        },
        aO: f,
        db: function (e) {
            let n,
                t,
                { personal: l = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (null == e || !e.placed) return null;
            let a = e.views[0]?.id ?? null,
                i = v(e),
                u =
                    null != i
                        ? i.wire
                        : {
                              activity: e.mounts.activity,
                              voice_channel: e.mounts.voiceChannel,
                              app_channels: e.mounts.appChannels.map((e) => {
                                  let { name: n, view: t } = e;
                                  return { name: n, view: t };
                              }),
                          };
            if (l)
                return {
                    activity: r(u.activity ?? e.mounts.appChannels[0]?.view ?? null, e.views),
                    voice_channel: null,
                    app_channels: [],
                };
            let c = null == e.mounts.activity && null == e.mounts.voiceChannel && 0 === e.mounts.appChannels.length,
                s =
                    ((n = new Set(
                        u.app_channels.map((e) => {
                            let { view: n } = e;
                            return n;
                        }),
                    )),
                    0 ===
                    (t = (e.newViewChannels ?? []).filter((e) => {
                        let { view: t } = e;
                        return !n.has(t);
                    })).length
                        ? u
                        : {
                              ...u,
                              app_channels: [
                                  ...u.app_channels,
                                  ...t.map((e) => {
                                      let { name: n, view: t } = e;
                                      return { name: n, view: t };
                                  }),
                              ].slice(0, 5),
                          }),
                p = c || (null == s.activity && null == s.voice_channel && 0 === s.app_channels.length);
            return { ...s, activity: p ? a : s.activity, voice_channel: p ? a : s.voice_channel };
        },
        fG: function (e, n) {
            if (e.appChannels.length >= 5 || 0 === n.length) return e;
            let t = p(e),
                l =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return s(e, n, l.id);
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
                              return u(n, t);
                          }),
                      ].slice(0, 5),
                  };
        },
        sr: h,
        vI: s,
        zw: function (e, n, t) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Set(),
                i = p(e);
            function u(n, u, r) {
                let c = e.appChannels
                        .filter((e) => e.view === n)
                        .map((e) => ({
                            key: e.key,
                            name: e.existing?.currentName ?? (0, a.A)(e.name),
                            creates: d(e, t),
                        })),
                    s = {
                        view: n,
                        name: u,
                        missing: r,
                        channels: c.map((e) => e.name),
                        createsChannel: c.some((e) => e.creates),
                        appChannels: c,
                    };
                return (
                    !r && (l.has(n) && 0 === c.length ? (s.status = "cant_add") : i.has(n) || (s.status = "unplaced")),
                    s
                );
            }
            let r = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                c = [...p(e)].filter((e) => !r.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return u(n, t, !1);
                }),
                ...c.map((e) => u(e, e, !0)),
            ];
        },
    },
);
