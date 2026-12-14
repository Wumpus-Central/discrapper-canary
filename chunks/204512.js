n(41797);
var l,
    r =
        (((l = {}).CLIENT = "client"),
        (l.API = "api"),
        (l.APPLICATION_ROUTER = "application_router"),
        (l.CONJURE_ROUTER = "conjure_router"),
        (l.APP = "app"),
        (l.NETWORK = "network"),
        (l.BROWSER_CACHE = "browser_cache"),
        (l.CONJURE_MARK = "conjure_mark"),
        (l.UNATTRIBUTED = "unattributed"),
        l);
n.d(
    t,
    {},
    {
        C: r,
        s: {
            categories: [
                { id: "client", label: "Discord client" },
                { id: "api", label: "Discord API" },
                { id: "application_router", label: "Application router" },
                { id: "conjure_router", label: "Conjure router" },
                { id: "app", label: "App" },
                { id: "network", label: "Network" },
                { id: "browser_cache", label: "Browser cache" },
                { id: "conjure_mark", label: "Conjure marks" },
                { id: "unattributed", label: "Unattributed" },
            ],
            colorSlots: [0, 7, 2, 4, 1, 6, 3, 5, 9],
            categorize: (e) => e.category ?? "unattributed",
            summary: null,
        },
    },
);
