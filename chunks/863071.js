l.d(t, { p: () => f, m: () => c });
var n = l(478676),
    r = l.n(n);
let i = "conjure://",
    a = /^\d{17,20}$/,
    s = /^[1-9]\d*$/,
    u = "\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)",
    o = new RegExp(u),
    d = RegExp(`^${u}`);
function c(e) {
    return e.includes(i) && o.test(e);
}
function f(e) {
    return {
        order: r().defaultRules.link.order - 0.5,
        requiredFirstCharacters: ["["],
        match: (e) => d.exec(e),
        parse: (e) => ({
            label: e[1],
            target: (function (e) {
                if (!e.startsWith(i)) return null;
                let t = e.slice(i.length);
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
                    case "settings":
                        return { type: "settings" };
                }
                let l = t.indexOf("/");
                if (-1 === l) return null;
                let n = t.slice(0, l),
                    r = t.slice(l + 1);
                return "app_channel" === n && a.test(r)
                    ? { type: "app_channel", channelId: r }
                    : "voice_channel" === n && a.test(r)
                      ? { type: "voice_channel", channelId: r }
                      : "patch_notes" === n && s.test(r)
                        ? { type: "patch_notes", revision: Number(r) }
                        : null;
            })(e[2]),
        }),
        react: (t, l, n) => {
            let { label: r, target: i } = t;
            return null == i || !0 === n.formatInline || !1 === n.allowLinks ? r : e(i, r, n.key);
        },
    };
}
