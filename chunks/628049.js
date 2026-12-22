var i,
    r = n(281445),
    a = n(115093),
    s = (((i = {}).SELECT_GAME = "select-game"), (i.SERVER_SETTINGS = "server-settings"), i);
let l =
        "production" === window.GLOBAL_ENV.PROJECT_ENV
            ? "1425215263548117002"
            : "staging" === window.GLOBAL_ENV.PROJECT_ENV
              ? "1415044199572832256"
              : "1415025086791942144",
    o =
        "production" === window.GLOBAL_ENV.PROJECT_ENV
            ? "1402418491272986635"
            : "staging" === window.GLOBAL_ENV.PROJECT_ENV
              ? "356875570916753438"
              : "1",
    d =
        "production" === window.GLOBAL_ENV.PROJECT_ENV
            ? "1458530944955973852"
            : "staging" === window.GLOBAL_ENV.PROJECT_ENV
              ? "1458563423670501376"
              : "2",
    u = {
        [r.X.SHOCKBYTE]:
            window.GLOBAL_ENV.RELEASE_CHANNEL === a.B.STAGING
                ? "https://purple-prod.shockbyte.dev/support"
                : "https://discord.shockbyte.com/support",
    },
    c = { [r.X.SHOCKBYTE]: "https://shockbyte.com/legal/acceptable-use-policy" };
n.d(
    t,
    {},
    {
        FG: o,
        HS: s,
        LC: d,
        ZN: {
            steps: {
                "select-game": { onBack: { type: "close" }, onNext: { type: "go-to-step", step: "server-settings" } },
                "server-settings": { onBack: { type: "go-to-step", step: "select-game" }, onNext: { type: "save" } },
            },
        },
        eh: c,
        q4: l,
        qb: u,
    },
);
