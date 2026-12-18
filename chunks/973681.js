(n(321073),
    n.d(
        t,
        {},
        {
            Mg: function (e, t) {
                let n,
                    l,
                    s = e
                        .split("\n")
                        .filter((e) => e.startsWith("> "))
                        .map((e) => e.slice(2))
                        .join(" ");
                return 0 ===
                    (l = Array.from(
                        (n = (t ?? s).replace(/[\s\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069]+/g, " ").trim()),
                    )).length
                    ? "an attachment or embed"
                    : l.length > 80
                      ? `${l.slice(0, 79).join("")}\u{2026}`
                      : n;
            },
            dL: function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2e3,
                    n = "**Message context**",
                    l = Math.max(100, n.length + 5, Math.floor(t)),
                    s = l - n.length - 1,
                    a = `https://discord.com/channels/${e.guildId ?? "@me"}/${e.channelId}${null != e.messageId ? `/${e.messageId}` : ""}`,
                    u = `From ${e.authorName} in #${e.channelName}${null != e.timestamp ? ` at ${e.timestamp}` : ""}. Use it as context for my request above.`,
                    h = [
                        `I'm asking about this message: ${a}`,
                        "",
                        ...e.quote.split("\n").map((e) => `> ${e}`),
                        ...(null != e.attachmentSummary ? [e.attachmentSummary] : []),
                        "",
                        u,
                    ],
                    i = [],
                    m = n;
                for (let e of h) {
                    let t = e.startsWith("> ") ? "> " : "",
                        a = "" !== t ? e.slice(t.length) : e;
                    do {
                        let e = s - t.length,
                            u = Math.min(a.length, e);
                        u < a.length && /[\uD800-\uDBFF]/.test(a[u - 1]) && u--;
                        let h = t + a.slice(0, u);
                        ((a = a.slice(u)),
                            m.length + h.length + 1 > l && (i.push(m), (m = n)),
                            (m += `
${h}`));
                    } while ("" !== a);
                }
                return (m !== n && i.push(m), i);
            },
            fC: function (e) {
                let t =
                    /^-# \[Following up\]\(https:\/\/discord\.com\/channels\/(@me|\d+)\/(\d+)\/(\d+)\)(?:\n|$)/.exec(e);
                return null == t ? null : { guildId: "@me" === t[1] ? null : t[1], channelId: t[2], messageId: t[3] };
            },
            o6: function (e) {
                return null == e.messageId
                    ? "**Message context**"
                    : `-# [Following up](https://discord.com/channels/${e.guildId ?? "@me"}/${e.channelId}/${e.messageId})`;
            },
        },
    ));
