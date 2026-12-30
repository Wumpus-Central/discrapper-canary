t.d(
    n,
    {},
    {
        C: function (e, n) {
            let { personal: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (null != n) return n;
            if (t || null == e || null == e.requestedAppLauncher || 0 === e.views.length) return null;
            let l = new Set(
                    e.views.map((e) => {
                        let { id: n } = e;
                        return n;
                    }),
                ),
                a = e.mounts.appChannels.filter((e) => {
                    let { view: n } = e;
                    return l.has(n);
                });
            if (!e.requestedAppLauncher)
                return (
                    e.placed
                        ? a.length > 0 || (e.newViewChannels?.length ?? 0) > 0
                        : a.length > 0 ||
                          (e.newViewChannels?.length ?? 0) > 0 ||
                          e.views.some((e) => e.suggestedSurfaces.includes("app_channel")) ||
                          e.views.every((e) => 0 === e.suggestedSurfaces.length)
                )
                    ? { activity: null, voiceChannel: null }
                    : null;
            let i = e.views[0].id,
                u = null != e.mounts.activity && l.has(e.mounts.activity) ? e.mounts.activity : null,
                r = null != e.mounts.voiceChannel && l.has(e.mounts.voiceChannel) ? e.mounts.voiceChannel : null;
            return {
                activity: u ?? e.views.find((e) => e.suggestedSurfaces.includes("activity"))?.id ?? i,
                voiceChannel: r ?? e.views.find((e) => e.suggestedSurfaces.includes("voice_channel"))?.id ?? i,
            };
        },
        T: function (e, n) {
            let { personal: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (
                null != e &&
                null != n &&
                (n.activity !== e.mounts.activity || (!t && n.voiceChannel !== e.mounts.voiceChannel))
            );
        },
    },
);
