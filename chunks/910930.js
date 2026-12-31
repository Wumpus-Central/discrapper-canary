l(321073);
var n = l(582128),
    a = l(127258),
    s = l(855986),
    r = l(803306),
    i = l(587895),
    o = l(432005),
    c = l(963852),
    d = l(95701),
    m = l(619019),
    u = l(287809),
    g = l(427262),
    f = l(260498),
    h = l(327651),
    p = l(652215),
    x = l(215380),
    b = l(146587);
let v = new d.nA({ id: "1337", guild_id: "1337", type: p.rbe.GUILD_TEXT, name: "preview" });
function j(e, t) {
    let {
            bot: l = !1,
            discriminator: a = "0000",
            enabled: i = !0,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        o = (0, s.bG)([u.default], () => u.default.getUser(e), [e]);
    return (
        n.useEffect(() => {
            i && o?.username !== t && (0, r.nj)(new m.A({ id: e, username: t, discriminator: a, bot: l }));
        }, [i, o, e, t, a, l]),
        o
    );
}
let k = /^@\S+/,
    N = /\s*\(Preview\)$/i,
    A = /^[\p{L}\p{N}\p{M}_-]/u;
l.d(
    t,
    {},
    {
        MK: v,
        SC: function (e, t) {
            let l = (0, s.bG)([u.default], () => u.default.getCurrentUser()),
                r = (0, s.bG)([f.Ay], () => f.Ay.getProject(e)),
                d = r?.preview_application_id ?? r?.application_id,
                m = (0, s.bG)([i.A], () => i.A.getApplication(d)?.getIconURL(80) ?? null, [d]),
                h = r?.name ?? b.intl.string(x.default.JEYq8M),
                y = (0, s.bG)([u.default], () => (null != d ? u.default.getUser(d) : void 0), [d]),
                C = y?.bot === !0,
                S = j("31337", h, { bot: !0, enabled: !C }),
                M = C ? y : S,
                E = j("31338", b.intl.string(x.default["9iAOsw"]), { discriminator: "0003" }),
                _ = j("31339", (0, g.mG)(l) ?? "", { enabled: null != l });
            return {
                items: n.useMemo(
                    () =>
                        null == l || null == _ || null == M || null == E
                            ? []
                            : (function (e, t, l, n) {
                                  var s, r;
                                  let { bot: i, currentUser: d, viewer: m, member: u } = t,
                                      g = [];
                                  function f(e, t) {
                                      let {
                                              interactionName: l,
                                              messageType: n,
                                              menu: s,
                                          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                          r = String(g.length + 1),
                                          i = (0, o.rh)({
                                              ...(0, c.Ay)({
                                                  channelId: v.id,
                                                  content: e,
                                                  author: t,
                                                  type: n ?? p.lAJ.DEFAULT,
                                              }),
                                              id: r,
                                              state: p.cmJ.SENT,
                                              ...(null != l
                                                  ? {
                                                        interaction: {
                                                            id: r,
                                                            name: l,
                                                            type: a.G.APPLICATION_COMMAND,
                                                            user: (0, c.Vi)(d),
                                                        },
                                                    }
                                                  : {}),
                                          });
                                      g.push({ key: r, record: i, isCommandReply: null != l, menu: s });
                                  }
                                  for (let t of e)
                                      switch (t.kind) {
                                          case "command":
                                              f(t.bot, i, {
                                                  interactionName:
                                                      t.user.trim().replace(/^\//, "").split(/\s+/)[0] ?? "",
                                                  messageType: p.lAJ.CHAT_INPUT_COMMAND,
                                              });
                                              break;
                                          case "user_command":
                                          case "message_command": {
                                              let e = "user_command" === t.kind;
                                              (f(e ? l.memberMessage : l.targetMessage, e ? u : d, {
                                                  menu: { target: e ? "user" : "message", commandName: t.user },
                                              }),
                                                  f(t.bot, i, {
                                                      interactionName: t.user,
                                                      messageType: p.lAJ.CONTEXT_MENU_COMMAND,
                                                  }));
                                              break;
                                          }
                                          case "message":
                                              (f(
                                                  (function (e, t, l) {
                                                      let n = e.trim();
                                                      if (!n.startsWith("@")) return n;
                                                      let a = n.slice(1),
                                                          s = a.toLowerCase();
                                                      for (let e of [t.username, t.username.replace(N, ""), l ?? ""]
                                                          .map((e) => e.trim())
                                                          .filter((e) => e.length > 0)
                                                          .sort((e, t) => t.length - e.length)) {
                                                          if (!s.startsWith(e.toLowerCase())) continue;
                                                          let l = a.slice(e.length);
                                                          if (!A.test(l)) return `<@${t.id}>${l}`;
                                                      }
                                                      return n.replace(k, `<@${t.id}>`);
                                                  })(t.user, i, n),
                                                  d,
                                              ),
                                                  f(((s = t.bot), s.includes("<@") ? s : `<@${m.id}> ${s}`), i));
                                              break;
                                          case "event":
                                              f(((r = t.bot), r.split(`@${u.username}`).join(`<@${u.id}>`)), i);
                                      }
                                  return g;
                              })(
                                  t,
                                  { bot: M, currentUser: l, viewer: _, member: E },
                                  {
                                      targetMessage: b.intl.string(x.default["y+QYes"]),
                                      memberMessage: b.intl.string(x.default.BUTRDc),
                                  },
                                  h,
                              ),
                    [t, M, h, l, _, E],
                ),
                botIcon: m,
                appIconSrc: m ?? M?.getAvatarURL(void 0, 80),
            };
        },
        er: function (e) {
            let t = (0, h.F0)(e),
                l = n.useMemo(
                    () =>
                        null == t
                            ? []
                            : (0, h.XI)(e, t, {
                                  message: b.intl.string(x.default.J7qggf),
                                  reply: b.intl.string(x.default.nqYtiy),
                                  event: b.intl.string(x.default["05lU9W"]),
                              }),
                    [e, t],
                );
            return { botInteraction: t, botExchanges: l };
        },
        yh: function (e) {
            return n.useMemo(
                () =>
                    e.commands.some(h.Nu)
                        ? (0, h.XI)({ ...e, bot: void 0 }, "commands", {
                              message: b.intl.string(x.default.J7qggf),
                              reply: b.intl.string(x.default.nqYtiy),
                              event: b.intl.string(x.default["05lU9W"]),
                          })
                        : [],
                [e],
            );
        },
    },
);
