var l = t(435558);
t(647193);
var a = t(65051);
let u = 0;
function i(e, n) {
    return ((u += 1), { key: `channel-${u}`, name: e, view: n });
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
                  i(
                      (function (e, n) {
                          let t = new Set(n.map((e) => (0, a.A)(f(e))));
                          if (!t.has((0, a.A)(e))) return e;
                          for (let n = 2; ; n++) {
                              let l = ` ${n}`,
                                  u = s(e, Math.max(1, 100 - l.length)).trimEnd(),
                                  i = `${u}${l}`;
                              if (!t.has((0, a.A)(i))) return i;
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
function f(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function o(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => {
            let t = f(e),
                l = null != n && v(e, n);
            return {
                name: t,
                view: e.view,
                ...(l && e.private && { private: !0 }),
                ...(l && null != e.originalName && (0, a.A)(e.originalName) !== (0, a.A)(t) && { custom_name: !0 }),
            };
        }),
    };
}
function d(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        { activity: t, voiceChannel: l, appChannels: a } = e.mounts,
        u = (e) => null != e && n.has(e),
        i = a.filter((e) => n.has(e.view));
    if (!u(t) && !u(l) && 0 === i.length) return null;
    let r = e.views[0]?.id ?? null;
    return {
        wire: {
            activity: u(t) ? r : t,
            voice_channel: u(l) ? r : l,
            app_channels: a
                .filter((e) => !n.has(e.view))
                .map((e) => {
                    let { name: n, view: t } = e;
                    return { name: n, view: t };
                }),
        },
        dropped: { activity: u(t) && null == r ? t : null, voiceChannel: u(l) && null == r ? l : null, appChannels: i },
    };
}
function v(e, n) {
    return !n.some((n) => n.name === (0, a.A)(f(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: u, channelName: s = () => void 0, buildAppChannels: c = [] } = n,
                p =
                    e.placed || u || 0 === e.views.length
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      a = s(n) ?? t;
                                  return { ...i(a, l), existing: { currentName: a, recordedName: t } };
                              }),
                          })
                        : (function (e, n) {
                              var t;
                              let l,
                                  [u] = e;
                              if (null == u) return { activity: null, voiceChannel: null, appChannels: [] };
                              if (n) return { activity: u.id, voiceChannel: null, appChannels: [] };
                              let r = e.filter((e) => e.suggestedSurfaces.includes("app_channel")),
                                  s = e.some((e) => e.suggestedSurfaces.length > 0);
                              return {
                                  activity: u.id,
                                  voiceChannel: u.id,
                                  appChannels: ((t = s ? r : [u]),
                                  (l = new Set()),
                                  t.flatMap((e) => {
                                      let n = [e.name.trim(), e.id].find((e) => {
                                          let n = (0, a.A)(e);
                                          return "" !== n && e.length <= 100 && !l.has(n);
                                      });
                                      return null == n ? [] : (l.add((0, a.A)(n)), [i(n, e.id)]);
                                  })).slice(0, 5),
                              };
                          })(e.views, l);
            if (l)
                return {
                    activity: r(p.activity ?? p.appChannels[0]?.view ?? null, e.views),
                    voiceChannel: null,
                    appChannels: [],
                };
            let h = { ...p, activity: r(p.activity, e.views), voiceChannel: r(p.voiceChannel, e.views) };
            return u && !e.placed
                ? (function (e, n, t) {
                      let [l] = n;
                      if (null == l) return e;
                      let u = new Set(
                              n.map((e) => {
                                  let { id: n } = e;
                                  return n;
                              }),
                          ),
                          r = new Set(e.appChannels.map((e) => (0, a.A)(f(e)))),
                          s = t.flatMap((e) => {
                              let n = (0, a.A)(e);
                              return "" === n || r.has(n) ? [] : (r.add(n), [i(e, u.has(e) ? e : l.id)]);
                          });
                      return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                  })(h, e.views, c)
                : h;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => v(e, n)).length;
        },
        I8: d,
        OT: function (e, n, t) {
            let { live: a, placed: u, mounted: i } = t,
                r = o(e, i),
                s = r.app_channels.some((e) => e.private);
            return a && !u && !s && (0, l.isEqual)(r, o(n)) ? null : r;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = p(e),
                u = [...l].filter((e) => !t.has(e)),
                i = new Map(),
                r = new Set();
            for (let n of e.appChannels) {
                let e = f(n),
                    t = h(e, r);
                null != t ? i.set(n.key, t) : r.add((0, a.A)(e));
            }
            return {
                channelErrors: i,
                missingViews: u,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: i.size > 0 || u.length > 0,
            };
        },
        aN: function (e, n) {
            return e.appChannels
                .filter((e) => v(e, n))
                .map((e) => ({ key: e.key, label: `#${(0, a.A)(e.name)}`, isPrivate: e.private ?? !1 }));
        },
        aO: o,
        db: function (e) {
            var n;
            let t,
                l,
                { personal: a = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (null == e || !e.placed) return null;
            let u = e.views[0]?.id ?? null,
                i = d(e),
                s =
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
            return a
                ? {
                      activity: r(s.activity ?? e.mounts.appChannels[0]?.view ?? null, e.views),
                      voice_channel: null,
                      app_channels: [],
                  }
                : ((n = { ...s, activity: s.activity ?? u, voice_channel: s.voice_channel ?? u }),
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
                              return i(n, t);
                          }),
                      ].slice(0, 5),
                  };
        },
        oH: function (e) {
            return null != e && (!e.placed || e.missingViews.length > 0);
        },
        sr: h,
        vI: c,
        zw: function (e, n, t) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Set(),
                u = p(e);
            function i(n, i, r) {
                let s = e.appChannels
                        .filter((e) => e.view === n)
                        .map((e) => ({
                            key: e.key,
                            name: e.existing?.currentName ?? (0, a.A)(e.name),
                            creates: v(e, t),
                        })),
                    c = {
                        view: n,
                        name: i,
                        missing: r,
                        channels: s.map((e) => e.name),
                        createsChannel: s.some((e) => e.creates),
                        appChannels: s,
                    };
                return (
                    !r && (l.has(n) && 0 === s.length ? (c.status = "cant_add") : u.has(n) || (c.status = "unplaced")),
                    c
                );
            }
            let r = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                s = [...p(e)].filter((e) => !r.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return i(n, t, !1);
                }),
                ...s.map((e) => i(e, e, !0)),
            ];
        },
    },
);
