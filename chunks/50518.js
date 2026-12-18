n(321073);
var r = n(916630);
let y = ["botId", "version", "nonce", "requestId", "prompt", "input", "output"];
function p(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
}
function i(e, t) {
    return "string" == typeof e && "" !== e.trim() && e.length <= t;
}
function s(e, t) {
    if (!p(e) || ("name-stack" !== e.id && "status-icon" !== e.id))
        return [{ path: t, message: "Choose a name-stack or status-icon request ID." }];
    let n = [];
    for (let r of (Object.keys(e).some((e) => !["id", "prompt", "output"].includes(e)) &&
        n.push({ path: t, message: "A Cap request only accepts id, prompt and output." }),
    ["prompt", "output"]))
        i(e[r], 4e3) || n.push({ path: `${t}.${r}`, message: "Enter a nonempty string of at most 4000 characters." });
    return n;
}
n.d(
    t,
    {},
    {
        Cm: function (e) {
            if (!i(e, 4e3) || !e.startsWith("<@{botId}> !cap-req {version} {nonce} {requestId}\n")) return !1;
            let t = [...e.matchAll(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g)].map((e) => e[1]);
            return (
                t.every((e) => y.includes(e)) &&
                y.every((e) => t.includes(e)) &&
                ["botId", "requestId", "prompt", "input", "output"].every((e) => 1 === t.filter((t) => t === e).length)
            );
        },
        Hz: function (e) {
            return (
                p(e) &&
                Object.keys(e).length === r.s.length &&
                r.s.every(
                    (t) => "string" == typeof e[t] && "" !== e[t].trim() && e[t].length <= 200 && !/[\r\n]/.test(e[t]),
                )
            );
        },
        TV: function (e) {
            return 0 === s(e, "capRequests").length;
        },
        Wt: function (e) {
            return (
                p(e) &&
                ("name-stack" === e.id || "status-icon" === e.id) &&
                i(e.prompt, 8e3) &&
                Array.isArray(e.outputs)
            );
        },
        s0: s,
    },
);
