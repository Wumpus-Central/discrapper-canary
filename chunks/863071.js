t.d(l, { p: () => f, m: () => c });
var n = t(478676),
    a = t.n(n);
let i = "conjure://",
    r = /^\d{17,20}$/,
    s = /^[1-9]\d*$/,
    u = "\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)",
    o = new RegExp(u),
    d = RegExp(`^${u}`);
function c(e) {
    return e.includes(i) && o.test(e);
}
function f(e) {
    return {
        order: a().defaultRules.link.order - 0.5,
        requiredFirstCharacters: ["["],
        match: (e) => d.exec(e),
        parse: (e) => ({
            label: e[1],
            target: (function (e) {
                if (!e.startsWith(i)) return null;
                let l = e.slice(i.length);
                switch (l) {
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
                let t = l.indexOf("/");
                if (-1 === t) return null;
                let n = l.slice(0, t),
                    a = l.slice(t + 1);
                return "app_channel" === n && r.test(a)
                    ? { type: "app_channel", channelId: a }
                    : "voice_channel" === n && r.test(a)
                      ? { type: "voice_channel", channelId: a }
                      : "patch_notes" === n && s.test(a)
                        ? { type: "patch_notes", revision: Number(a) }
                        : null;
            })(e[2]),
        }),
        react: (l, t, n) => {
            let { label: a, target: i } = l;
            return null == i || !0 === n.formatInline || !1 === n.allowLinks ? a : e(i, a, n.key);
        },
    };
}
