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
    let t = new Set([
            e.activity,
            e.voice_channel,
            ...e.app_channels.map((e) => {
                let { view: n } = e;
                return n;
            }),
        ]),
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
function c(e) {
    let n = new Set(
        e.appChannels.map((e) => {
            let { view: n } = e;
            return n;
        }),
    );
    return (null != e.activity && n.add(e.activity), null != e.voiceChannel && n.add(e.voiceChannel), n);
}
function p(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function f(e) {
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => ({ name: p(e), view: e.view })),
    };
}
function h(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        t = e.views[0]?.id ?? null,
        { activity: l, voiceChannel: a, appChannels: u } = e.mounts,
        r = (e) => null != e && n.has(e),
        i = u.filter((e) => n.has(e.view));
    if (!r(l) && !r(a) && 0 === i.length) return null;
    let s = u.flatMap((e) => (n.has(e.view) ? (null == t ? [] : [{ ...e, view: t }]) : [e]));
    return {
        wire: {
            activity: r(l) ? null : l,
            voice_channel: r(a) ? null : a,
            app_channels: s.map((e) => {
                let { name: n, view: t } = e;
                return { name: n, view: t };
            }),
        },
        moved: null == t ? [] : i.map((e) => ({ ...e, view: t })),
        dropped: { activity: r(l) ? l : null, voiceChannel: r(a) ? a : null, appChannels: null == t ? i : [] },
    };
}
function o(e, n) {
    return !n.some((n) => n.name === (0, a.A)(p(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: u, channelName: s = () => void 0, buildAppChannels: c = [] } = n,
                [f] = e.views,
                h =
                    e.placed || u || null == f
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
                              ? { activity: f.id, voiceChannel: null, appChannels: [] }
                              : { activity: null, voiceChannel: null, appChannels: i([f]) }));
            return l
                ? { activity: h.activity ?? h.appChannels[0]?.view ?? null, voiceChannel: null, appChannels: [] }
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
                            i = new Set(e.appChannels.map((e) => (0, a.A)(p(e)))),
                            s = t.flatMap((e) => {
                                let n = (0, a.A)(e);
                                return "" === n || i.has(n) ? [] : (i.add(n), [r(e, u.has(e) ? e : l.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                    })(h, e.views, c)
                  : h;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => o(e, n)).length;
        },
        I8: h,
        OT: function (e, n, t) {
            let { live: a, placed: u } = t,
                r = f(e);
            return a && !u && (0, l.isEqual)(r, f(n)) ? null : r;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = c(e),
                u = [...l].filter((e) => !t.has(e)),
                r = new Map(),
                i = new Set();
            for (let n of e.appChannels) {
                let e = p(n),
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
        aO: f,
        db: function (e) {
            if (null == e || !e.placed) return null;
            let n = h(e);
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
            let t = c(e),
                l =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return {
                ...e,
                appChannels: [
                    ...e.appChannels,
                    r(
                        (function (e, n) {
                            let t = new Set(n.map((e) => (0, a.A)(p(e))));
                            if (!t.has((0, a.A)(e))) return e;
                            for (let n = 2; ; n++) {
                                let l = `${e} ${n}`;
                                if (!t.has((0, a.A)(l))) return l;
                            }
                        })(l.name, e.appChannels),
                        l.id,
                    ),
                ],
            };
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
            let t = c(e),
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
        zw: function (e, n, t) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Set(),
                u = c(e);
            function r(n, r, i) {
                let s = e.appChannels.filter((e) => e.view === n),
                    c = {
                        view: n,
                        name: r,
                        missing: i,
                        channels: s.map((e) => e.existing?.currentName ?? (0, a.A)(e.name)),
                        createsChannel: s.some((e) => o(e, t)),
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
                s = [...c(e)].filter((e) => !i.has(e));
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
