r(41797);
var n,
    s =
        (((n = {}).CLIENT = "client"),
        (n.API = "api"),
        (n.APPLICATION_ROUTER = "application_router"),
        (n.CONJURE_ROUTER = "conjure_router"),
        (n.APP = "app"),
        (n.NETWORK = "network"),
        (n.BROWSER_CACHE = "browser_cache"),
        (n.CONJURE_MARK = "conjure_mark"),
        (n.UNATTRIBUTED = "unattributed"),
        n);
r.d(
    t,
    {},
    {
        C: s,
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
            sharedTime: { within: (e) => "request.wait" === e.name, rank: (e) => +("app" === e.category) },
            summary: null,
        },
    },
);
