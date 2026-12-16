l.d(t, { p: () => f, m: () => c });
var n = l(478676),
    i = l.n(n);
let r = "conjure://",
    a = /^\d{17,20}$/,
    s = /^[1-9]\d*$/,
    u = "\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)",
    o = new RegExp(u),
    d = RegExp(`^${u}`);
function c(e) {
    return e.includes(r) && o.test(e);
}
function f(e) {
    return {
        order: i().defaultRules.link.order - 0.5,
        requiredFirstCharacters: ["["],
        match: (e) => d.exec(e),
        parse: (e) => ({
            label: e[1],
            target: (function (e) {
                if (!e.startsWith(r)) return null;
                let t = e.slice(r.length);
                switch (t) {
                    case "profile_widget":
                        return { type: "profile_widget" };
                    case "bot_dm":
                        return { type: "bot_dm" };
                    case "activity":
                        return { type: "activity" };
                    case "automod":
                        return { type: "automod" };
                    case "overlay":
                        return { type: "overlay" };
                    case "server":
                        return { type: "server" };
                    case "pin":
                        return { type: "rail_pin" };
                }
                let l = t.indexOf("/");
                if (-1 === l) return null;
                let n = t.slice(0, l),
                    i = t.slice(l + 1);
                return "app_channel" === n && a.test(i)
                    ? { type: "app_channel", channelId: i }
                    : "voice_channel" === n && a.test(i)
                      ? { type: "voice_channel", channelId: i }
                      : "patch_notes" === n && s.test(i)
                        ? { type: "patch_notes", revision: Number(i) }
                        : null;
            })(e[2]),
        }),
        react: (t, l, n) => {
            let { label: i, target: r } = t;
            return null == r || !0 === n.formatInline || !1 === n.allowLinks ? i : e(r, i, n.key);
        },
    };
}
