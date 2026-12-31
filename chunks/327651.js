l(321073);
var n = l(155718),
    a = l(951178),
    s = l(370653);
let r = ["command", "user_command", "message_command", "message"],
    i = new Set([n.kc.CHAT, n.kc.USER, n.kc.MESSAGE]);
function o(e) {
    return e.type ?? n.kc.CHAT;
}
function c(e) {
    return i.has(o(e));
}
function d(e) {
    return "user_command" === e.kind || "message_command" === e.kind;
}
function m(e, t) {
    let l = r.flatMap((t) => e.find((e) => e.kind === t) ?? []),
        n = [...l.filter((e) => !d(e)), ...l.filter(d)].slice(0, 3);
    for (let a of t || 1 === l.length ? e : []) {
        if (n.length >= 3) break;
        n.includes(a) || d(a) || n.push(a);
    }
    return r.flatMap((t) => e.filter((e) => e.kind === t && n.includes(e)));
}
l.d(
    t,
    {},
    {
        F0: function (e) {
            let t = (0, s.m)(e, a.q7.APPLICATION_COMMANDS);
            return (0, s.m)(e, a.q7.BOT) || t
                ? null != e.bot
                    ? e.bot.interaction
                    : t && e.commands.some(c)
                      ? "commands"
                      : null
                : null;
        },
        If: function (e, t, l) {
            var n;
            let a;
            if ("commands" === e.kind) return l;
            let s = (e.example_exchanges ?? [])
                .filter((e) => {
                    let { bot: t } = e;
                    return "" !== t.trim();
                })
                .slice(0, 3)
                .map((e) => {
                    let { user: t, bot: l } = e,
                        n = t.trim();
                    return "" === n
                        ? { kind: "event", user: "", bot: l }
                        : { kind: n.startsWith("/") ? "command" : "message", user: n, bot: l };
                });
            return (
                (n = s.length > 0 ? s : t),
                (a = n.some((e) => "command" === e.kind || d(e))),
                0 === l.length || a ? n.slice(0, 3) : [...n.slice(0, 2), l[0]]
            );
        },
        Nu: c,
        XI: function (e, t, l) {
            let a = e.bot?.example_exchanges ?? [],
                s = { kind: "event", user: "", bot: l.event };
            if ("events" === t) {
                let e = a.slice(0, 3).map((e) => {
                    let { bot: t } = e;
                    return "" !== t.trim() ? { ...s, bot: t } : s;
                });
                return e.length > 0 ? e : [s];
            }
            let r = a.flatMap((e) => {
                    let { user: l, bot: n } = e;
                    return "" === l.trim()
                        ? []
                        : [
                              {
                                  kind: "messages" !== t && l.trimStart().startsWith("/") ? "command" : "message",
                                  user: l,
                                  bot: n,
                              },
                          ];
                }),
                i = { kind: "message", user: l.message, bot: l.reply };
            if ("messages" === t && 0 === r.length) return [i];
            let u = e.commands.filter(c).map((e) =>
                    (function (e, t) {
                        let l = e.description?.trim() ?? "",
                            a = "" !== l ? l : t.reply;
                        switch (o(e)) {
                            case n.kc.USER:
                                return { kind: "user_command", user: e.name, bot: a };
                            case n.kc.MESSAGE:
                                return { kind: "message_command", user: e.name, bot: a };
                            default:
                                return { kind: "command", user: `/${e.name}`, bot: a };
                        }
                    })(e, l),
                ),
                g = "messages" === t ? [] : u.filter(d),
                f = r.length > 0 ? m([...r, ...g], !0) : m("both" === t ? [...u, i] : u, !1);
            return f.length > 0 ? f : [s];
        },
    },
);
