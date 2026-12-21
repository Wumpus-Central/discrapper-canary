function i(e) {
    return "live_outdated" === e || "live_current" === e || "live_auto_synced" === e;
}
n.d(
    t,
    {},
    {
        YF: function (e, t, n, i) {
            if (null != e) return e;
            let r = (function (e, t) {
                if (null == e || t?.preview_ready === !1) return null;
                let n = (e.supported_surfaces?.length ?? 0) > 0,
                    i = (e.preview_supported_surfaces?.length ?? 0) > 0 || t?.preview_ready === !0;
                return n || i
                    ? {
                          publishState: n ? "live_current" : "not_live",
                          surface: null,
                          previewAppChannels: t?.preview_app_channels ?? [],
                      }
                    : null;
            })(n, i);
            return null == t || ("nothing_built" === t.publishState && null != r) ? r : t;
        },
        fc: function (e, t) {
            return t ?? (null != e && !i(e.publishState));
        },
        lE: i,
        n: ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"],
        uy: function (e, t) {
            return null != t
                ? "nothing_built" !== t
                : (e.preview_supported_surfaces?.length ?? 0) > 0 || (e.supported_surfaces?.length ?? 0) > 0;
        },
    },
);
