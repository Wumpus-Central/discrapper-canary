var n = r(488412);
let s = {
    op: "op",
    ws: "op",
    turn: "op",
    alarm: "op",
    side_chat: "op",
    session: "op",
    step: "op",
    model: "model",
    version_note: "model",
    tool: "tool",
    mcp: "tool",
    sandbox: "sandbox",
    worktree: "worktree",
    build: "build",
    deps: "build",
    api: "platform",
    state: "platform",
    publish: "platform",
    preview: "platform",
    healthcheck: "platform",
    usage: "platform",
    live: "platform",
    replay: "platform",
    launch: "op",
    request: "platform",
    template: "setup",
    workspace: "setup",
    declarations: "setup",
    manifest: "setup",
    storage: "setup",
    conversation: "setup",
    runtime: "setup",
    attachments: "setup",
    upstream: "setup",
    remix: "setup",
    repo: "setup",
};
function a(e, t) {
    let r = e.attrs?.[t];
    return "number" == typeof r ? r : 0;
}
function l(e) {
    let t = { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 };
    for (let r of e.spans)
        "model" ===
            (function (e) {
                let t = e.name.search(/[.:]/);
                return -1 === t ? e.name : e.name.slice(0, t);
            })(r) &&
            ((t.calls += 1),
            (t.input += a(r, "in")),
            (t.output += a(r, "out")),
            (t.cacheRead += a(r, "cache_read")),
            (t.cacheWrite += a(r, "cache_write")),
            (t.costUsd += a(r, "cost_usd")));
    return t;
}
r.d(
    t,
    {},
    {
        S: {
            categories: [
                { id: "op", label: "Operation" },
                { id: "model", label: "Model" },
                { id: "tool", label: "Tool" },
                { id: "setup", label: "Setup" },
                { id: "worktree", label: "Git worktree" },
                { id: "sandbox", label: "Sandbox" },
                { id: "build", label: "Build" },
                { id: "platform", label: "Platform" },
                { id: "other", label: "Other" },
            ],
            categorize: (e, t) => s[t] ?? "other",
            summary: function (e) {
                let t = (function (e) {
                    let t = e.map(l);
                    function r(e) {
                        return t.reduce((t, r) => t + e(r), 0);
                    }
                    return {
                        calls: r((e) => e.calls),
                        input: r((e) => e.input),
                        output: r((e) => e.output),
                        cacheRead: r((e) => e.cacheRead),
                        cacheWrite: r((e) => e.cacheWrite),
                        costUsd: r((e) => e.costUsd),
                    };
                })(e);
                return 0 === t.calls
                    ? null
                    : [
                          (0, n.xo)(t.calls, "model call"),
                          `${(0, n._y)(t.input)} in`,
                          `${(0, n._y)(t.output)} out`,
                          `${(0, n._y)(t.cacheRead)} cache read`,
                          `${(0, n._y)(t.cacheWrite)} cache write`,
                          (0, n.UK)(t.costUsd),
                      ].join(" \xb7 ");
            },
        },
    },
);
