function s(e) {
    let t = e
            .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
            .replace(/\\([\\`*_[\]<>])|[*`]/g, (e, t) => t ?? "")
            .replace(/@\u200b/g, "@")
            .trim(),
        r = /^<@!?(\d{17,20})>$/.exec(t);
    if (null != r) return { userId: r[1] };
    let s = t.replace(/^@/, "").trim().slice(0, 100);
    return "" === s || /[<>\n]/.test(s) ? void 0 : { name: s };
}
r.d(
    t,
    {},
    {
        XG: function (e) {
            let t = e.replace(/^<t:\d+(?::[a-zA-Z])?>\s*/, ""),
                r =
                    /^(?:Review submitted|Approved|Changes requested) by (.+?)(?:\s*\xb7|$)/i.exec(t)?.[1] ??
                    /^(?:Got |Cap is working on |Cap replied to |Done in v\d+ for )(.+?)(?:'s|\u2019s) review(?:\s*\xb7|$)/i.exec(
                        t,
                    )?.[1],
                n = null == r ? void 0 : s(r.replace(/\s+via Cap$/, "")),
                a = /(?:^|\xb7)\s*(\d+) comments?\b/i.exec(t)?.[1];
            return { ...(null == n ? {} : { actor: n }), ...(null == a ? {} : { commentCount: Number(a) }) };
        },
        aK: function (e) {
            return e
                .flatMap((e) => {
                    let t =
                        /^\s*(?:-#\s*)?<t:(\d+)(?::[a-zA-Z])?>\s+(?:<a?:[^>]+>|[^\w\s])?\s*(?:Review(?:\s+(changes[_ ]requested|[a-z_]+))?|(?:(Changes requested|Approved)))\s*\xb7\s*(.+?)\s*$/i.exec(
                            e,
                        );
                    if (null == t) return [];
                    let r = s(t[4]),
                        n = (t[2] ?? t[3] ?? "").toLowerCase().replace(/ /g, "_");
                    return null == r
                        ? []
                        : [
                              {
                                  at: 1e3 * Number(t[1]),
                                  actor: r,
                                  state:
                                      "approved" === n
                                          ? "approved"
                                          : "changes_requested" === n
                                            ? "changes_requested"
                                            : "commented" === n
                                              ? "commented"
                                              : "reviewed",
                              },
                          ];
                })
                .slice(-6);
        },
        xJ: s,
    },
);
