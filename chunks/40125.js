let s = [
    "config",
    "configSavedAt",
    "channels",
    "pinned",
    "listDensity",
    "listDensityVersion",
    "projectStyle",
    "openCapThreadsInCapArea",
    "defaultSendMode",
    "channelSendModes",
    "channelSendModesVersion",
    "manualStatuses",
    "lastPlace",
    "lastUsedChannelId",
    "tour",
    "automations",
    "detailsHistoryPreferences",
    "codeReferenceSort",
    "historySettings",
    "historyFilters",
    "collapsedHistorySections",
    "updatedAt",
];
function n(e) {
    let t = {};
    for (let [r, n] of Object.entries(e.users).sort((e, t) => t[1].updatedAt - e[1].updatedAt)) {
        let e = Object.fromEntries(s.map((e) => [e, n[e]]));
        2 * JSON.stringify({ ...t, [r]: e }).length <= 81920 && (t[r] = e);
    }
    return { version: 3, users: t };
}
r.d(
    t,
    {},
    {
        FQ: n,
        l0: function e(t) {
            if (null != t && "object" == typeof t) {
                if ("startup" in t && null != t.startup) return t.startup;
                if ("legacy" in t) return e(t.legacy);
                if ("snapshot" in t) return e(t.snapshot);
                if ("recordStorage" in t)
                    return {
                        version: 3,
                        users: Object.fromEntries(
                            Object.entries(t.recordStorage.accounts).map((e) => {
                                let [t, r] = e;
                                return [
                                    t,
                                    Object.fromEntries(
                                        s
                                            .filter((e) => "string" == typeof r.fields[e])
                                            .map((e) => [e, JSON.parse(r.fields[e])]),
                                    ),
                                ];
                            }),
                        ),
                    };
                if ("users" in t && null != t.users) return n(t);
            }
        },
    },
);
