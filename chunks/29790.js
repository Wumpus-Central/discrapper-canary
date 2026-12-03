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
function f(e) {
    return {
        activity: e.activity,
        voice_channel: e.voiceChannel,
        app_channels: e.appChannels.map((e) => ({ name: c(e), view: e.view })),
    };
}
function p(e, n) {
    return !n.some((n) => n.name === (0, a.A)(c(e)));
}
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: l, live: u, channelName: s = () => void 0, buildAppChannels: f = [] } = n,
                [p] = e.views,
                o =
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
                ? { activity: o.activity ?? o.appChannels[0]?.view ?? null, voiceChannel: null, appChannels: [] }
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
                            i = new Set(e.appChannels.map((e) => (0, a.A)(c(e)))),
                            s = t.flatMap((e) => {
                                let n = (0, a.A)(e);
                                return "" === n || i.has(n) ? [] : (i.add(n), [r(e, u.has(e) ? e : l.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...s].slice(0, 5) };
                    })(o, e.views, f)
                  : o;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => p(e, n)).length;
        },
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
                l = s(e),
                u = [...l].filter((e) => !t.has(e)),
                r = new Map(),
                i = new Set();
            for (let n of e.appChannels) {
                let e = c(n),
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
                    r(
                        (function (e, n) {
                            let t = new Set(n.map((e) => (0, a.A)(c(e))));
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
        oH: function (e) {
            return null != e && (!e.placed || e.missingViews.length > 0);
        },
        zw: function (e, n, t) {
            function l(n, l, u) {
                let r = e.appChannels.filter((e) => e.view === n);
                return {
                    view: n,
                    name: l,
                    missing: u,
                    channels: r.map((e) => e.existing?.currentName ?? (0, a.A)(e.name)),
                    createsChannel: r.some((e) => p(e, t)),
                };
            }
            let u = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                r = [...s(e)].filter((e) => !u.has(e));
            return [
                ...n.map((e) => {
                    let { id: n, name: t } = e;
                    return l(n, t, !1);
                }),
                ...r.map((e) => l(e, e, !0)),
            ];
        },
    },
);
