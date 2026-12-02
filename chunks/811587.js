i.d(
    e,
    {},
    {
        l: function (p) {
            return "live_outdated" === p || "live_current" === p || "live_auto_synced" === p;
        },
        n: ["preparing", "approval", "approved_by_grant", "setup", "build", "deploy", "discord", "activating"],
    },
);
