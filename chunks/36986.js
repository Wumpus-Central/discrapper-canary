var l = n(488412);
let r = {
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
    let n = e.attrs?.[t];
    return "number" == typeof n ? n : 0;
}
function i(e) {
    let t = { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 };
    for (let n of e.spans)
        "model" ===
            (function (e) {
                let t = e.name.search(/[.:]/);
                return -1 === t ? e.name : e.name.slice(0, t);
            })(n) &&
            ((t.calls += 1),
            (t.input += a(n, "in")),
            (t.output += a(n, "out")),
            (t.cacheRead += a(n, "cache_read")),
            (t.cacheWrite += a(n, "cache_write")),
            (t.costUsd += a(n, "cost_usd")));
    return t;
}
n.d(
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
            categorize: (e, t) => r[t] ?? "other",
            summary: function (e) {
                let t = (function (e) {
                    let t = e.map(i);
                    function n(e) {
                        return t.reduce((t, n) => t + e(n), 0);
                    }
                    return {
                        calls: n((e) => e.calls),
                        input: n((e) => e.input),
                        output: n((e) => e.output),
                        cacheRead: n((e) => e.cacheRead),
                        cacheWrite: n((e) => e.cacheWrite),
                        costUsd: n((e) => e.costUsd),
                    };
                })(e);
                return 0 === t.calls
                    ? null
                    : [
                          (0, l.xo)(t.calls, "model call"),
                          `${(0, l._y)(t.input)} in`,
                          `${(0, l._y)(t.output)} out`,
                          `${(0, l._y)(t.cacheRead)} cache read`,
                          `${(0, l._y)(t.cacheWrite)} cache write`,
                          (0, l.UK)(t.costUsd),
                      ].join(" \xb7 ");
            },
        },
    },
);
