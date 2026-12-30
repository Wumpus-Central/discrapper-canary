var i = n(435558),
    r = n(647193);
function a(e) {
    return "string" == typeof e && r.O.includes(e);
}
function s(e) {
    return "string" == typeof e && "" !== e ? e : null;
}
function l(e) {
    return Array.isArray(e) ? e.filter((e) => "string" == typeof e) : [];
}
function o(e, t) {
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
                r = e.views.flatMap((e) => {
                    let t = (function (e) {
                        if (null == e || "object" != typeof e) return null;
                        let { id: t, name: n, suggested_surfaces: i } = e;
                        return "string" != typeof t || "" === t || "string" != typeof n
                            ? null
                            : {
                                  id: t,
                                  name: "" === n.trim() ? t : n,
                                  suggestedSurfaces: Array.isArray(i) ? i.filter(a) : [],
                              };
                    })(e);
                    return null == t || i.has(t.id) ? [] : (i.add(t.id), [t]);
                }),
                o = l(e.missing_views);
            if (0 === r.length && 0 === o.length) return null;
            let d = Array.isArray(e.new_view_app_channels)
                    ? e.new_view_app_channels.flatMap(
                          (e) =>
                              (function (e) {
                                  if (null == e || "object" != typeof e) return null;
                                  let { name: t, view: n } = e;
                                  return "string" == typeof t && "" !== t && "string" == typeof n && "" !== n
                                      ? { name: t, view: n }
                                      : null;
                              })(e) ?? [],
                      )
                    : [],
                u = l(e.views_without_app_channel);
            return {
                views: r,
                mounts: {
                    activity: s((n = null != (t = e.view_mounts) && "object" == typeof t ? t : {}).activity),
                    voiceChannel: s(n.voice_channel),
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
                missingViews: o,
                ...(Array.isArray(e.renamable_app_channel_ids) && {
                    renamableAppChannelIds: l(e.renamable_app_channel_ids),
                }),
                ...(d.length > 0 ? { newViewChannels: d } : {}),
                ...(u.length > 0 ? { viewsWithoutAppChannel: u } : {}),
                ...("boolean" == typeof e.requested_app_launcher
                    ? { requestedAppLauncher: e.requested_app_launcher }
                    : {}),
            };
        },
        t: function (e, t) {
            return null == e || null == t
                ? e === t
                : e.placed === t.placed &&
                      e.requestedAppLauncher === t.requestedAppLauncher &&
                      o(e.missingViews, t.missingViews) &&
                      o(e.renamableAppChannelIds ?? [], t.renamableAppChannelIds ?? []) &&
                      o(e.viewsWithoutAppChannel ?? [], t.viewsWithoutAppChannel ?? []) &&
                      (0, i.isEqual)(e.newViewChannels ?? [], t.newViewChannels ?? []) &&
                      e.views.length === t.views.length &&
                      e.views.every(
                          (e, n) =>
                              e.id === t.views[n].id &&
                              e.name === t.views[n].name &&
                              o(e.suggestedSurfaces, t.views[n].suggestedSurfaces),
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
