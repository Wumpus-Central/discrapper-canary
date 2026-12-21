l.d(t, { pl: () => m, mU: () => h, ON: () => g });
var n = l(478676),
    r = l.n(n);
let i = "conjure://",
    a = /^\d{17,20}$/,
    s = /^[1-9]\d*$/,
    u =
        "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)",
    o = new RegExp(u),
    d = RegExp(u, "g"),
    c = RegExp(`^(?:${u})`);
function f(e) {
    return (e.slice(i.length).split(/[/?#]/, 1)[0] ?? "").replace(/[_-]+/g, " ").trim();
}
function h(e) {
    return e.includes(i) && o.test(e);
}
function g(e) {
    return e.includes(i) ? e.replace(d, (e, t, l, n, r) => (null != t ? t : f(n ?? r ?? ""))) : e;
}
function m(e) {
    return {
        order: r().defaultRules.autolink.order - 0.5,
        requiredFirstCharacters: ["[", "<", "c"],
        match: (e) => c.exec(e),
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
                  }
                : { label: f(e[3] ?? e[4] ?? ""), target: null },
        react: (t, l, n) => {
            let { label: r, target: i } = t;
            return null == i || !0 === n.formatInline || !1 === n.allowLinks ? r : e(i, r, n.key);
        },
    };
}
