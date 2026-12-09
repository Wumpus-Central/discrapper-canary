var l = t(435558);
t(647193);
var u = t(65051);
let a = 0;
function i(e, n) {
    return ((a += 1), { key: `channel-${a}`, name: e, view: n });
}
function r(e) {
    let n = new Set();
    return e.flatMap((e) => {
        let t = [e.name.trim(), e.id].find((e) => {
            let t = (0, u.A)(e);
            return "" !== t && e.length <= 100 && !n.has(t);
        });
        return null == t ? [] : (n.add((0, u.A)(t)), [i(t, e.id)]);
    });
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
function s(e) {
    let { name: n, existing: t } = e;
    return t?.recordedName ?? n.trim();
}
function p(e) {
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => ({ name: s(e), view: e.view })),
    };
}
function f(e) {
    if (null == e || !e.placed || 0 === e.missingViews.length) return null;
    let n = new Set(e.missingViews),
        t = e.views[0]?.id ?? null,
        { activity: l, voiceChannel: u, appChannels: a } = e.mounts,
        i = (e) => null != e && n.has(e),
        r = a.filter((e) => n.has(e.view));
    if (!i(l) && !i(u) && 0 === r.length) return null;
    let c = a.flatMap((e) => (n.has(e.view) ? (null == t ? [] : [{ ...e, view: t }]) : [e]));
    return {
        wire: {
            activity: i(l) ? null : l,
            voice_channel: i(u) ? null : u,
            app_channels: c.map((e) => {
                let { name: n, view: t } = e;
                return { name: n, view: t };
            }),
        },
        moved: null == t ? [] : r.map((e) => ({ ...e, view: t })),
        dropped: { activity: i(l) ? l : null, voiceChannel: i(u) ? u : null, appChannels: null == t ? r : [] },
    };
}
function o(e, n) {
    return !n.some((n) => n.name === (0, u.A)(s(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: a, channelName: c = () => void 0, buildAppChannels: p = [] } = n,
                [f] = e.views,
                o =
                    e.placed || a || null == f
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      u = c(n) ?? t;
                                  return { ...i(u, l), existing: { currentName: u, recordedName: t } };
                              }),
                          })
                        : ((function (e, n) {
                              function t(n) {
                                  return e.filter((e) => e.suggestedSurfaces.includes(n));
                              }
                              let l = t("activity")[0]?.id ?? null;
                              if (n) return null == l ? null : { activity: l, voiceChannel: null, appChannels: [] };
                              let u = t("voice_channel")[0]?.id ?? null,
                                  a = t("app_channel");
                              return null == l && null == u && 0 === a.length
                                  ? null
                                  : { activity: l, voiceChannel: u, appChannels: r(a).slice(0, 5) };
                          })(e.views, l) ??
                          (l
                              ? { activity: f.id, voiceChannel: null, appChannels: [] }
                              : { activity: null, voiceChannel: null, appChannels: r([f]) }));
            return l
                ? { activity: o.activity ?? o.appChannels[0]?.view ?? null, voiceChannel: null, appChannels: [] }
                : a && !e.placed
                  ? (function (e, n, t) {
                        let [l] = n;
                        if (null == l) return e;
                        let a = new Set(
                                n.map((e) => {
                                    let { id: n } = e;
                                    return n;
                                }),
                            ),
                            r = new Set(e.appChannels.map((e) => (0, u.A)(s(e)))),
                            c = t.flatMap((e) => {
                                let n = (0, u.A)(e);
                                return "" === n || r.has(n) ? [] : (r.add(n), [i(e, a.has(e) ? e : l.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...c].slice(0, 5) };
                    })(o, e.views, p)
                  : o;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => o(e, n)).length;
        },
        I8: f,
        OT: function (e, n, t) {
            let { live: u, placed: a } = t,
                i = p(e);
            return u && !a && (0, l.isEqual)(i, p(n)) ? null : i;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                l = c(e),
                a = [...l].filter((e) => !t.has(e)),
                i = new Map(),
                r = new Set();
            for (let n of e.appChannels) {
                let e = s(n),
                    t = (0, u.A)(e);
                "" === e
                    ? i.set(n.key, "empty")
                    : e.length > 100
                      ? i.set(n.key, "too_long")
                      : "" === t
                        ? i.set(n.key, "unusable")
                        : r.has(t)
                          ? i.set(n.key, "duplicate")
                          : r.add(t);
            }
            return {
                channelErrors: i,
                missingViews: a,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !l.has(n);
                }),
                blocked: i.size > 0 || a.length > 0,
            };
        },
        aO: p,
        db: function (e) {
            if (null == e || !e.placed) return null;
            let n = f(e);
            if (null != n) return n.wire;
            let { activity: t, voiceChannel: l, appChannels: u } = e.mounts;
            return {
                activity: t,
                voice_channel: l,
                app_channels: u.map((e) => {
                    let { name: n, view: t } = e;
                    return { name: n, view: t };
                }),
            };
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
                    i(
                        (function (e, n) {
                            let t = new Set(n.map((e) => (0, u.A)(s(e))));
                            if (!t.has((0, u.A)(e))) return e;
                            for (let n = 2; ; n++) {
                                let l = `${e} ${n}`;
                                if (!t.has((0, u.A)(l))) return l;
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
            function l(n, l, a) {
                let i = e.appChannels.filter((e) => e.view === n);
                return {
                    view: n,
                    name: l,
                    missing: a,
                    channels: i.map((e) => e.existing?.currentName ?? (0, u.A)(e.name)),
                    createsChannel: i.some((e) => o(e, t)),
                };
            }
            let a = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                i = [...c(e)].filter((e) => !a.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return l(n, t, !1);
                }),
                ...i.map((e) => l(e, e, !0)),
            ];
        },
    },
);
