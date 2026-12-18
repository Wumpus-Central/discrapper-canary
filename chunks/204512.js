n(41797);
var r,
    s =
        (((r = {}).CLIENT = "client"),
        (r.API = "api"),
        (r.APPLICATION_ROUTER = "application_router"),
        (r.CONJURE_ROUTER = "conjure_router"),
        (r.CLOUDFLARE = "cloudflare"),
        (r.APP = "app"),
        (r.NETWORK = "network"),
        (r.BROWSER_CACHE = "browser_cache"),
        (r.CONJURE_MARK = "conjure_mark"),
        (r.UNATTRIBUTED = "unattributed"),
        r);
let a = new Map([
        ["network", 1],
        ["app", 2],
    ]),
    l = new Set(["cloudflare", "api"]);
n.d(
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
                { id: "cloudflare", label: "Cloudflare" },
                { id: "app", label: "App" },
                { id: "network", label: "Network" },
                { id: "browser_cache", label: "Browser cache" },
                { id: "conjure_mark", label: "Conjure marks" },
                { id: "unattributed", label: "Unattributed" },
            ],
            colorSlots: [0, 7, 2, 4, 5, 1, 6, 3, 8, 9],
            categorize: (e) => e.category ?? "unattributed",
            sharedTime: {
                within: (e) => "request.wait" === e.name,
                rank: (e) => a.get(e.category) ?? 0,
                wins: (e) => l.has(e.category),
            },
            summary: null,
        },
    },
);
