var i = n(647193);
function r(e) {
    return "string" == typeof e && i.O.includes(e);
}
function a(e) {
    return "string" == typeof e && "" !== e ? e : null;
}
function s(e, t) {
    return e.length === t.length && e.every((e, n) => e === t[n]);
}
n.d(
    t,
    {},
    {
        s: function (e) {
            var t;
            let n;
            if (!Array.isArray(e.views)) return null;
            let i = new Set(),
                s = e.views.flatMap((e) => {
                    let t = (function (e) {
                        if (null == e || "object" != typeof e) return null;
                        let { id: t, name: n, suggested_surfaces: i } = e;
                        return "string" != typeof t || "" === t || "string" != typeof n
                            ? null
                            : {
                                  id: t,
                                  name: "" === n.trim() ? t : n,
                                  suggestedSurfaces: Array.isArray(i) ? i.filter(r) : [],
                              };
                    })(e);
                    return null == t || i.has(t.id) ? [] : (i.add(t.id), [t]);
                }),
                l = Array.isArray(e.missing_views) ? e.missing_views.filter((e) => "string" == typeof e) : [];
            return 0 === s.length && 0 === l.length
                ? null
                : {
                      views: s,
                      mounts: {
                          activity: a((n = null != (t = e.view_mounts) && "object" == typeof t ? t : {}).activity),
                          voiceChannel: a(n.voice_channel),
                          appChannels: Array.isArray(n.app_channels)
                              ? n.app_channels.flatMap(
                                    (e) =>
                                        (function (e) {
                                            if (null == e || "object" != typeof e) return null;
                                            let { id: t, name: n, view: i } = e;
                                            return "string" == typeof t && "string" == typeof n && "string" == typeof i
                                                ? { id: t, name: n, view: i }
                                                : null;
                                        })(e) ?? [],
                                )
                              : [],
                      },
                      placed: !0 === e.view_mounts_placed,
                      missingViews: l,
                  };
        },
        t: function (e, t) {
            return null == e || null == t
                ? e === t
                : e.placed === t.placed &&
                      s(e.missingViews, t.missingViews) &&
                      e.views.length === t.views.length &&
                      e.views.every(
                          (e, n) =>
                              e.id === t.views[n].id &&
                              e.name === t.views[n].name &&
                              s(e.suggestedSurfaces, t.views[n].suggestedSurfaces),
                      ) &&
                      e.mounts.activity === t.mounts.activity &&
                      e.mounts.voiceChannel === t.mounts.voiceChannel &&
                      e.mounts.appChannels.length === t.mounts.appChannels.length &&
                      e.mounts.appChannels.every(
                          (e, n) =>
                              e.id === t.mounts.appChannels[n].id &&
                              e.name === t.mounts.appChannels[n].name &&
                              e.view === t.mounts.appChannels[n].view,
                      );
        },
    },
);
