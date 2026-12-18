var s = r(27463);
let n = {
    8: ["Start conversations in a private thread using the configured Cap command."],
    7: ["Get help opens a DM with the contact from your configuration."],
    6: ["Cap requests share a configured envelope and structured input."],
    5: ["Cap request prompts and status meanings come from your configuration."],
    4: ["Follow-up threads nest under the conversation that spawned them."],
    3: [
        "Scheduled runs in Details; Cap's config notices no longer count as replies; working and mentioned PRs are separate.",
    ],
    2: ["Settings and Transcript buttons in the Details header; Cap's welcome links no longer clutter Other links."],
};
r.d(
    t,
    {},
    {
        RL: function (e) {
            return (0, s.R)(e);
        },
        T: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : n;
            return Object.entries(r)
                .filter((r) => {
                    let [s] = r;
                    return Number(s) > e && Number(s) <= t;
                })
                .sort((e, t) => {
                    let [r] = e,
                        [s] = t;
                    return Number(r) - Number(s);
                })
                .flatMap((e) => {
                    let [, t] = e;
                    return t;
                });
        },
        ex: function (e) {
            return (0, s.e)(e);
        },
        qS: function (e) {
            return null == e ? "missing" : e.version < 8 ? "outdated" : "ready";
        },
        x9: n,
    },
);
