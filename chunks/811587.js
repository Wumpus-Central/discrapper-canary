function n(t) {
    return "live_outdated" === t || "live_current" === t || "live_auto_synced" === t;
}
u.d(
    e,
    {},
    {
        fc: function (t, e) {
            return e ?? (null != t && !n(t.publishState));
        },
        lE: n,
        n: ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"],
        uy: function (t, e) {
            return null != e
                ? "nothing_built" !== e
                : (t.preview_supported_surfaces?.length ?? 0) > 0 || (t.supported_surfaces?.length ?? 0) > 0;
        },
    },
);
