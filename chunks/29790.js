var l = t(435558);
t(647193);
var a = t(65051);
let u = 0;
function r(e, n) {
    return ((u += 1), { key: `channel-${u}`, name: e, view: n });
}
function i(e) {
    let n = new Set();
    return e.flatMap((e) => {
        let t = [e.name.trim(), e.id].find((e) => {
            let t = (0, a.A)(e);
            return "" !== t && e.length <= 100 && !n.has(t);
        });
        return null == t ? [] : (n.add((0, a.A)(t)), [r(t, e.id)]);
    });
}
function s(e, n) {
    let t = new Set(
            e.app_channels.map((e) => {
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
              app_channels: [
                  ...e.app_channels,
                  ...l.map((e) => {
                      let { name: n, view: t } = e;
                      return { name: n, view: t };
                  }),
              ].slice(0, 5),
          };
}
function c(e, n) {
    if (e.length <= n) return e;
    let t = n > 0 && e.charCodeAt(n - 1) >= 55296 && 56319 >= e.charCodeAt(n - 1) ? n - 1 : n;
    return e.slice(0, t);
}
function p(e, n, t) {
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
                          let t = new Set(n.map((e) => (0, a.A)(h(e))));
                          if (!t.has((0, a.A)(e))) return e;
                          for (let n = 2; ; n++) {
                              let l = ` ${n}`,
                                  u = c(e, Math.max(1, 100 - l.length)).trimEnd(),
                                  r = `${u}${l}`;
                              if (!t.has((0, a.A)(r))) return r;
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
function f(e) {
    let n = new Set(
        e.appChannels.map((e) => {
            let { view: n } = e;
            return n;
        }),
    );
    return (null != e.activity && n.add(e.activity), null != e.voiceChannel && n.add(e.voiceChannel), n);
}
function h(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function o(e) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => {
            let t = h(e);
            return null != n && e.private && v(e, n)
                ? { name: t, view: e.view, private: !0 }
                : { name: t, view: e.view };
        }),
    };
}
function d(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        { activity: t, voiceChannel: l, appChannels: a } = e.mounts,
        u = (e) => null != e && n.has(e),
        r = a.filter((e) => n.has(e.view));
    return u(t) || u(l) || 0 !== r.length
        ? {
              wire: {
                  activity: u(t) ? null : t,
                  voice_channel: u(l) ? null : l,
                  app_channels: a
                      .filter((e) => !n.has(e.view))
                      .map((e) => {
                          let { name: n, view: t } = e;
                          return { name: n, view: t };
                      }),
              },
              dropped: { activity: u(t) ? t : null, voiceChannel: u(l) ? l : null, appChannels: r },
          }
        : null;
}
function v(e, n) {
    return !n.some((n) => n.name === (0, a.A)(h(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: u, channelName: s = () => void 0, buildAppChannels: c = [] } = n,
                [p] = e.views,
                f =
                    e.placed || u || null == p
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      a = s(n) ?? t;
                                  return { ...r(a, l), existing: { currentName: a, recordedName: t } };
                              }),
                          })
                        : ((function (e, n) {
                              function t(n) {
                                  return e.filter((e) => e.suggestedSurfaces.includes(n));
                              }
                              let l = t("activity")[0]?.id ?? null;
                              if (n) return null == l ? null : { activity: l, voiceChannel: null, appChannels: [] };
                              let a = t("voice_channel")[0]?.id ?? null,
                                  u = t("app_channel");
                              return null == l && null == a && 0 === u.length
                                  ? null
                                  : { activity: l, voiceChannel: a, appChannels: i(u).slice(0, 5) };
                          })(e.views, l) ??
                          (l
                              ? { activity: p.id, voiceChannel: null, appChannels: [] }
                              : { activity: null, voiceChannel: null, appChannels: i([p]) }));
            return l
                ? { activity: f.activity ?? f.appChannels[0]?.view ?? null, voiceChannel: null, appChannels: [] }
                : u && !e.placed
                  ? (function (e, n, t) {
                        let [l] = n;
                        if (null == l) return e;
                        let u = new Set(
                                n.map((e) => {
                                    let { id: n } = e;
                                    return n;
                                }),
                            ),
                            i = new Set(e.appChannels.map((e) => (0, a.A)(h(e)))),
                            s = t.flatMap((e) => {
                                let n = (0, a.A)(e);
                                return "" === n || i.has(n) ? [] : (i.add(n), [r(e, u.has(e) ? e : l.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                    })(f, e.views, c)
                  : f;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => v(e, n)).length;
        },
        I8: d,
        OT: function (e, n, t) {
            let { live: a, placed: u, mounted: r } = t,
                i = o(e, r),
                s = i.app_channels.some((e) => e.private);
            return a && !u && !s && (0, l.isEqual)(i, o(n)) ? null : i;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = f(e),
                u = [...l].filter((e) => !t.has(e)),
                r = new Map(),
                i = new Set();
            for (let n of e.appChannels) {
                let e = h(n),
                    t = (0, a.A)(e);
                "" === e
                    ? r.set(n.key, "empty")
                    : e.length > 100
                      ? r.set(n.key, "too_long")
                      : "" === t
                        ? r.set(n.key, "unusable")
                        : i.has(t)
                          ? r.set(n.key, "duplicate")
                          : i.add(t);
            }
            return {
                channelErrors: r,
                missingViews: u,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: r.size > 0 || u.length > 0,
            };
        },
        aN: function (e, n) {
            return e.appChannels
                .filter((e) => v(e, n))
                .map((e) => ({ key: e.key, label: `#${(0, a.A)(e.name)}`, isPrivate: e.private ?? !1 }));
        },
        aO: o,
        db: function (e) {
            if (null == e || !e.placed) return null;
            let n = d(e);
            if (null != n) return s(n.wire, e);
            let { activity: t, voiceChannel: l, appChannels: a } = e.mounts;
            return s(
                {
                    activity: t,
                    voice_channel: l,
                    app_channels: a.map((e) => {
                        let { name: n, view: t } = e;
                        return { name: n, view: t };
                    }),
                },
                e,
            );
        },
        fG: function (e, n) {
            if (e.appChannels.length >= 5 || 0 === n.length) return e;
            let t = f(e),
                l =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return p(e, n, l.id);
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
        oH: function (e) {
            return null != e && (!e.placed || e.missingViews.length > 0);
        },
        vI: p,
        zw: function (e, n, t) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Set(),
                u = f(e);
            function r(n, r, i) {
                let s = e.appChannels
                        .filter((e) => e.view === n)
                        .map((e) => ({
                            key: e.key,
                            name: e.existing?.currentName ?? (0, a.A)(e.name),
                            creates: v(e, t),
                        })),
                    c = {
                        view: n,
                        name: r,
                        missing: i,
                        channels: s.map((e) => e.name),
                        createsChannel: s.some((e) => e.creates),
                        appChannels: s,
                    };
                return (
                    !i && (l.has(n) && 0 === s.length ? (c.status = "cant_add") : u.has(n) || (c.status = "unplaced")),
                    c
                );
            }
            let i = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                s = [...f(e)].filter((e) => !i.has(e));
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
