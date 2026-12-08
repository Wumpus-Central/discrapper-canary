var l = t(435558);
t(647193);
var i = t(65051);
let u = 0;
function a(e, n) {
    return ((u += 1), { key: `channel-${u}`, name: e, view: n });
}
function r(e) {
    let n = new Set();
    return e.flatMap((e) => {
        let t = [e.name.trim(), e.id].find((e) => {
            let t = (0, i.A)(e);
            return "" !== t && e.length <= 100 && !n.has(t);
        });
        return null == t ? [] : (n.add((0, i.A)(t)), [a(t, e.id)]);
    });
}
function s(e) {
    let n = new Set(
        e.appChannels.map((e) => {
            let { view: n } = e;
            return n;
        }),
    );
    return (null != e.activity && n.add(e.activity), null != e.voiceChannel && n.add(e.voiceChannel), n);
}
function c(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function o(e) {
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => ({ name: c(e), view: e.view })),
    };
}
function d(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        t = e.views[0]?.id ?? null,
        { activity: l, voiceChannel: i, appChannels: u } = e.mounts,
        a = (e) => null != e && n.has(e),
        r = u.filter((e) => n.has(e.view));
    if (!a(l) && !a(i) && 0 === r.length) return null;
    let s = u.flatMap((e) => (n.has(e.view) ? (null == t ? [] : [{ ...e, view: t }]) : [e]));
    return {
        wire: {
            activity: a(l) ? null : l,
            voice_channel: a(i) ? null : i,
            app_channels: s.map((e) => {
                let { name: n, view: t } = e;
                return { name: n, view: t };
            }),
        },
        moved: null == t ? [] : r.map((e) => ({ ...e, view: t })),
        dropped: { activity: a(l) ? l : null, voiceChannel: a(i) ? i : null, appChannels: null == t ? r : [] },
    };
}
function f(e, n) {
    return !n.some((n) => n.name === (0, i.A)(c(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: u, channelName: s = () => void 0, buildAppChannels: o = [] } = n,
                [d] = e.views,
                f =
                    e.placed || u || null == d
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      i = s(n) ?? t;
                                  return { ...a(i, l), existing: { currentName: i, recordedName: t } };
                              }),
                          })
                        : ((function (e, n) {
                              function t(n) {
                                  return e.filter((e) => e.suggestedSurfaces.includes(n));
                              }
                              let l = t("activity")[0]?.id ?? null;
                              if (n) return null == l ? null : { activity: l, voiceChannel: null, appChannels: [] };
                              let i = t("voice_channel")[0]?.id ?? null,
                                  u = t("app_channel");
                              return null == l && null == i && 0 === u.length
                                  ? null
                                  : { activity: l, voiceChannel: i, appChannels: r(u).slice(0, 5) };
                          })(e.views, l) ??
                          (l
                              ? { activity: d.id, voiceChannel: null, appChannels: [] }
                              : { activity: null, voiceChannel: null, appChannels: r([d]) }));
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
                            r = new Set(e.appChannels.map((e) => (0, i.A)(c(e)))),
                            s = t.flatMap((e) => {
                                let n = (0, i.A)(e);
                                return "" === n || r.has(n) ? [] : (r.add(n), [a(e, u.has(e) ? e : l.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                    })(f, e.views, o)
                  : f;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => f(e, n)).length;
        },
        I8: d,
        OT: function (e, n, t) {
            let { live: i, placed: u } = t,
                a = o(e);
            return i && !u && (0, l.isEqual)(a, o(n)) ? null : a;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = s(e),
                u = [...l].filter((e) => !t.has(e)),
                a = new Map(),
                r = new Set();
            for (let n of e.appChannels) {
                let e = c(n),
                    t = (0, i.A)(e);
                "" === e
                    ? a.set(n.key, "empty")
                    : e.length > 100
                      ? a.set(n.key, "too_long")
                      : "" === t
                        ? a.set(n.key, "unusable")
                        : r.has(t)
                          ? a.set(n.key, "duplicate")
                          : r.add(t);
            }
            return {
                channelErrors: a,
                missingViews: u,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: a.size > 0 || u.length > 0,
            };
        },
        db: function (e) {
            if (null == e || !e.placed) return null;
            let n = d(e);
            if (null != n) return n.wire;
            let { activity: t, voiceChannel: l, appChannels: i } = e.mounts;
            return {
                activity: t,
                voice_channel: l,
                app_channels: i.map((e) => {
                    let { name: n, view: t } = e;
                    return { name: n, view: t };
                }),
            };
        },
        fG: function (e, n) {
            if (e.appChannels.length >= 5 || 0 === n.length) return e;
            let t = s(e),
                l =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return {
                ...e,
                appChannels: [
                    ...e.appChannels,
                    a(
                        (function (e, n) {
                            let t = new Set(n.map((e) => (0, i.A)(c(e))));
                            if (!t.has((0, i.A)(e))) return e;
                            for (let n = 2; ; n++) {
                                let l = `${e} ${n}`;
                                if (!t.has((0, i.A)(l))) return l;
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
        oH: function (e) {
            return null != e && (!e.placed || e.missingViews.length > 0);
        },
        zw: function (e, n, t) {
            function l(n, l, u) {
                let a = e.appChannels.filter((e) => e.view === n);
                return {
                    view: n,
                    name: l,
                    missing: u,
                    channels: a.map((e) => e.existing?.currentName ?? (0, i.A)(e.name)),
                    createsChannel: a.some((e) => f(e, t)),
                };
            }
            let u = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                a = [...s(e)].filter((e) => !u.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return l(n, t, !1);
                }),
                ...a.map((e) => l(e, e, !0)),
            ];
        },
    },
);
