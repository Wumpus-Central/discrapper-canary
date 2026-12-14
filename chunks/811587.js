function u(e) {
    return "live_outdated" === e || "live_current" === e || "live_auto_synced" === e;
}
t.d(
    n,
    {},
    {
        YF: function (e, n, t, u) {
            if (null != e) return e;
            let r = (function (e, n) {
                if (null == e || n?.preview_ready === !1) return null;
                let t = (e.supported_surfaces?.length ?? 0) > 0,
                    u = (e.preview_supported_surfaces?.length ?? 0) > 0 || n?.preview_ready === !0;
                return t || u
                    ? {
                          publishState: t ? "live_current" : "not_live",
                          surface: null,
                          previewAppChannels: n?.preview_app_channels ?? [],
                      }
                    : null;
            })(t, u);
            return null == n || ("nothing_built" === n.publishState && null != r) ? r : n;
        },
        fc: function (e, n) {
            return n ?? (null != e && !u(e.publishState));
        },
        lE: u,
        n: ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"],
        uy: function (e, n) {
            return null != n
                ? "nothing_built" !== n
                : (e.preview_supported_surfaces?.length ?? 0) > 0 || (e.supported_surfaces?.length ?? 0) > 0;
        },
    },
);
