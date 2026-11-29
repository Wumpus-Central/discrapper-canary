t(647193);
var l = t(65051);
let a = 0;
function u(e, n) {
    return ((a += 1), { key: `channel-${a}`, name: e, view: n });
}
function r(e) {
    let n = new Set();
    return e.flatMap((e) => {
        let t = [e.name.trim(), e.id].find((e) => {
            let t = (0, l.A)(e);
            return "" !== t && e.length <= 100 && !n.has(t);
        });
        return null == t ? [] : (n.add((0, l.A)(t)), [u(t, e.id)]);
    });
}
function i(e) {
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
t.d(
    n,
    {},
    {
        $0: function (e, n) {
            var t;
            let { personal: a, live: i, channelName: c = () => void 0, buildAppChannels: p = [] } = n,
                [f] = e.views,
                o =
                    e.placed || i || null == f
                        ? ((t = e.mounts),
                          {
                              activity: t.activity,
                              voiceChannel: t.voiceChannel,
                              appChannels: t.appChannels.slice(0, 5).map((e) => {
                                  let { id: n, name: t, view: l } = e,
                                      a = c(n) ?? t;
                                  return { ...u(a, l), existing: { currentName: a, recordedName: t } };
                              }),
                          })
                        : ((function (e) {
                              if (!e.some((e) => e.suggestedSurfaces.length > 0)) return null;
                              let n = (n) => e.filter((e) => e.suggestedSurfaces.includes(n));
                              return {
                                  activity: n("activity")[0]?.id ?? null,
                                  voiceChannel: n("voice_channel")[0]?.id ?? null,
                                  appChannels: r(n("app_channel")).slice(0, 5),
                              };
                          })(e.views) ??
                          (a
                              ? { activity: f.id, voiceChannel: null, appChannels: [] }
                              : { activity: null, voiceChannel: null, appChannels: r([f]) }));
            return a
                ? { activity: o.activity ?? o.appChannels[0]?.view ?? null, voiceChannel: null, appChannels: [] }
                : i && !e.placed
                  ? (function (e, n, t) {
                        let [a] = n;
                        if (null == a) return e;
                        let r = new Set(
                                n.map((e) => {
                                    let { id: n } = e;
                                    return n;
                                }),
                            ),
                            i = new Set(e.appChannels.map((e) => (0, l.A)(s(e)))),
                            c = t.flatMap((e) => {
                                let n = (0, l.A)(e);
                                return "" === n || i.has(n) ? [] : (i.add(n), [u(e, r.has(e) ? e : a.id)]);
                            });
                        return { ...e, appChannels: [...e.appChannels, ...c].slice(0, 5) };
                    })(o, e.views, p)
                  : o;
        },
        F7: function (e, n) {
            return e.appChannels.filter((e) => !n.some((n) => n.name === (0, l.A)(s(e)))).length;
        },
        RX: function (e, n) {
            let t = new Set(
                    n.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                a = i(e),
                u = [...a].filter((e) => !t.has(e)),
                r = new Map(),
                c = new Set();
            for (let n of e.appChannels) {
                let e = s(n),
                    t = (0, l.A)(e);
                "" === e
                    ? r.set(n.key, "empty")
                    : e.length > 100
                      ? r.set(n.key, "too_long")
                      : "" === t
                        ? r.set(n.key, "unusable")
                        : c.has(t)
                          ? r.set(n.key, "duplicate")
                          : c.add(t);
            }
            return {
                channelErrors: r,
                missingViews: u,
                unplacedViews: n.filter((e) => {
                    let { id: n } = e;
                    return !a.has(n);
                }),
                blocked: r.size > 0 || u.length > 0,
            };
        },
        aO: function (e) {
            return {
                activity: e.activity,
                voice_channel: e.voiceChannel,
                app_channels: e.appChannels.map((e) => ({ name: s(e), view: e.view })),
            };
        },
        fG: function (e, n) {
            if (e.appChannels.length >= 5 || 0 === n.length) return e;
            let t = i(e),
                a =
                    n.find((e) => {
                        let { id: n } = e;
                        return !t.has(n);
                    }) ?? n[0];
            return {
                ...e,
                appChannels: [
                    ...e.appChannels,
                    u(
                        (function (e, n) {
                            let t = new Set(n.map((e) => (0, l.A)(s(e))));
                            if (!t.has((0, l.A)(e))) return e;
                            for (let n = 2; ; n++) {
                                let a = `${e} ${n}`;
                                if (!t.has((0, l.A)(a))) return a;
                            }
                        })(a.name, e.appChannels),
                        a.id,
                    ),
                ],
            };
        },
        oH: function (e) {
            return null != e && (!e.placed || e.missingViews.length > 0);
        },
    },
);
