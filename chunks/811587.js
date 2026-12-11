function p(t) {
    return "live_outdated" === t || "live_current" === t || "live_auto_synced" === t;
}
i.d(
    e,
    {},
    {
        fc: function (t, e) {
            return e ?? (null != t && !p(t.publishState));
        },
        lE: p,
        n: ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"],
    },
);
