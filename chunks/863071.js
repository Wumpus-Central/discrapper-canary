n.d(t, { pl: () => g, mU: () => h, ON: () => p });
var l = n(478676),
    r = n.n(l);
let i = "conjure://",
    a = /^\d{17,20}$/,
    u = /^[1-9]\d*$/,
    s =
        "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)",
    o = new RegExp(s),
    c = RegExp(s, "g"),
    d = RegExp(`^(?:${s})`);
function f(e) {
    return (e.slice(i.length).split(/[/?#]/, 1)[0] ?? "").replace(/[_-]+/g, " ").trim();
}
function h(e) {
    return e.includes(i) && o.test(e);
}
function p(e) {
    return e.includes(i) ? e.replace(c, (e, t, n, l, r) => (null != t ? t : f(l ?? r ?? ""))) : e;
}
function g(e) {
    return {
        order: r().defaultRules.autolink.order - 0.5,
        requiredFirstCharacters: ["[", "<", "c"],
        match: (e) => d.exec(e),
        parse: (e) =>
            null != e[1] && null != e[2]
                ? {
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
                          let n = t.indexOf("/");
                          if (-1 === n) return null;
                          let l = t.slice(0, n),
                              r = t.slice(n + 1);
                          return "app_channel" === l && a.test(r)
                              ? { type: "app_channel", channelId: r }
                              : "voice_channel" === l && a.test(r)
                                ? { type: "voice_channel", channelId: r }
                                : "patch_notes" === l && u.test(r)
                                  ? { type: "patch_notes", revision: Number(r) }
                                  : null;
                      })(e[2]),
                  }
                : { label: f(e[3] ?? e[4] ?? ""), target: null },
        react: (t, n, l) => {
            let { label: r, target: i } = t;
            return null == i || !0 === l.formatInline || !1 === l.allowLinks ? r : e(i, r, l.key);
        },
    };
}
