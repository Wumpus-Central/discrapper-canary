n(321073);
var i = n(284009),
    r = n.n(i),
    a = n(127258),
    s = n(73153),
    l = n(138399),
    o = n(334738),
    d = n(608299),
    c = n(803306),
    u = n(155718),
    _ = n(870801),
    E = n(358579),
    A = n(149468),
    f = n(224868),
    h = n(121681),
    I = n(7584),
    p = n(706727),
    m = n(964363),
    g = n(409481),
    T = n(965407),
    S = n(963852),
    N = n(195880),
    C = n(7909),
    O = n(773669),
    R = n(71393),
    y = n(217366),
    L = n(522602),
    b = n(287809),
    D = n(453771),
    v = n(403362),
    P = n(292348),
    M = n(721768),
    U = n(360161),
    w = n(151596),
    G = n(842209),
    x = n(861382),
    k = n(392054),
    F = n(168186),
    B = n(652215),
    V = n(381941),
    H = n(146587);
function j(e) {
    let {
        applicationId: t,
        data: n,
        context: i,
        attachments: r,
        maxSizeCallback: s,
        onMessageSuccess: l,
        analytics_location: o,
        sectionName: d,
        source: c,
        interactionLifecycleOptions: u,
    } = e;
    if (null == i.channel) return;
    let { channel: _, guild: A } = i,
        f = _.id,
        h = A?.id,
        I = {
            applicationId: t,
            channelId: f,
            guildId: h,
            data: n,
            nonce: u.nonce ?? (0, N.m)(),
            attachments: r,
            maxSizeCallback: s,
            analytics_location: o,
            sectionName: d,
            source: c,
        };
    (p.tU(I.nonce, {
        messageId: u.messageId,
        onCreate: u.onCreate,
        onSuccess: u.onSuccess,
        onFailure: u.onFailure,
        data: { interactionType: a.G.APPLICATION_COMMAND, applicationId: t, channelId: f },
    }),
        null != r && r.length > 0
            ? (async function (e, t, n, i) {
                  let r = (0, g.C)((0, D.o2)(n)),
                      a = (0, P.jS)({ location: "executeCommand.stageAttachments" });
                  function s(e) {
                      (i?.(r, e),
                          p.C1(
                              t,
                              B.t02.ENTITY_TOO_LARGE,
                              H.intl.formatToPlainString(H.t.fxEKdS, { maxSize: (0, D.Hb)(r) }),
                          ));
                  }
                  let { totalSize: l, largestUploadedFileSize: o } = await $(e, !1);
                  if (o > Math.max(r, V.VP) || l > a) return (s(o), !1);
                  try {
                      await (0, E.A)(e);
                  } catch {
                      p.C1(t, void 0, H.intl.formatToPlainString(H.t["9h1/1p"], { count: e.length }));
                  }
                  return (
                      ({ totalSize: l, largestUploadedFileSize: o } = await $(e, !0)),
                      (!e.some((e) => e.error === B.t02.ENTITY_TOO_LARGE) && !(l > a)) || (s(o), !1)
                  );
              })(r, I.nonce, h, s).then((e) => {
                  e && W(I, l);
              })
            : W(I, l));
}
function W(e, t) {
    _.Ay.enqueue({ type: _.AZ.COMMAND, message: e }, (n) => {
        ((0, m.wy)(e.nonce, n, e.applicationId, e.channelId, e.guildId ?? null), n.ok && null != t && t());
    });
}
async function Y(e, t, n) {
    if (null == t.channel) return {};
    let i = G.s$({ channel: t.channel, type: "channel" }, n.type, e.applicationId);
    if (null == i) return {};
    let r = i.application?.bot;
    if (null == r && null != i.botId)
        try {
            await c.wz(i.botId);
        } catch {}
    let o = {
        ...(0, S.Ay)({
            channelId: t.channel.id,
            content: "",
            type: n.type === u.kc.CHAT ? B.lAJ.CHAT_INPUT_COMMAND : B.lAJ.CONTEXT_MENU_COMMAND,
            author: r ?? { id: i.id, username: i.name, discriminator: "0000", avatar: null, bot: !0 },
        }),
        application: i.application,
        interaction: {
            id: n.id,
            name: n.name,
            name_localized: e.displayName,
            type: a.G.APPLICATION_COMMAND,
            user: (0, S.Vi)(b.default.getCurrentUser()),
        },
        interaction_data: n,
    };
    return (
        l.A.receiveMessage(t.channel.id, o, !0, { applicationId: e.applicationId, command: e }),
        {
            get messageId() {
                return o.id;
            },
            get nonce() {
                return o.id;
            },
            onCreate: (e) => {
                null != o.interaction && (o.interaction.id = e);
            },
            onSuccess: () => {},
            onFailure: (n, i, r, a) => {
                if (null == t.channel) return;
                null == i && null != n && l.A.sendClydeError(t.channel.id, n);
                let d = i;
                (null == d && null != a && (d = (0, m.sW)(a, e.applicationId)),
                    s.h.dispatch({ type: "MESSAGE_SEND_FAILED", messageId: o.id, channelId: t.channel.id, reason: d }));
            },
        }
    );
}
function K(e) {
    switch (e) {
        case k.iw.APPLICATION_LAUNCHER:
            return k.Oh.APP_LAUNCHER;
        case k.iw.APP_LAUNCHER_APPLICATION_VIEW:
            return k.Oh.APP_LAUNCHER_APPLICATION_VIEW;
        case k.iw.IMAGE_RECS_MENU:
            return k.Oh.IMAGE_RECS_MENU;
        case k.iw.IMAGE_RECS_SUBMENU:
            return k.Oh.IMAGE_RECS_SUBMENU;
        case k.iw.ACTIVITY_INSTANCE_EMBED:
            return k.Oh.ACTIVITY_INSTANCE_EMBED;
        case k.iw.ACTIVITY_BOOKMARK_EMBED:
            return k.Oh.ACTIVITY_BOOKMARK_EMBED;
        case k.iw.MINI_SHELF:
            return k.Oh.ACTIVITIES_MINI_SHELF;
        case k.iw.VOICE_TILE_ACTIVITY_SUGGESTIONS:
            return k.Oh.VC_TILE_ACTIVITY_SUGGESTION;
        case k.iw.APP_DMS_ENTRY_POINT_COMMAND_BUTTON:
            return k.Oh.APP_DMS_ENTRY_POINT_COMMAND_BUTTON;
        default:
            return k.Oh.SLASH_UI;
    }
}
async function $(e, t) {
    let n = 0,
        i = 0;
    for (let r of e) {
        let e = t ? (r.currentSize ?? 0) : await r.getSize();
        (e > i && (i = e), (n += e));
    }
    return { totalSize: n, largestUploadedFileSize: i };
}
n.d(
    t,
    {},
    {
        A: async function (e) {
            let {
                command: t,
                optionValues: n,
                context: i,
                commandTargetId: a,
                maxSizeCallback: l,
                commandOrigin: c = k.iw.CHAT,
                sectionName: _,
                interactionLifecycleOptionsFactory: E = Y,
                source: p,
            } = e;
            if (null == i.channel) return;
            let m = x.A.getSource(i.channel.id) ?? p,
                g = x.A.getCommandOrigin(i.channel.id) ?? c;
            (null == i.autocomplete &&
                s.h.dispatch({ type: "APPLICATION_COMMAND_USED", context: i, command: t, commandOrigin: g }),
                await C.A.unarchiveThreadIfNecessary(i.channel.id));
            let S = [],
                N = [],
                R = (0, F.Qr)(g);
            if (null != t.options)
                for (let e of t.options) {
                    let t;
                    if (e.type === u.n4.SUB_COMMAND || e.type === u.n4.SUB_COMMAND_GROUP || !(e.name in n)) continue;
                    let a = i.autocomplete?.name === e.name || void 0;
                    if (e.type === u.n4.STRING) {
                        let s = w.Eq(n, e.name)?.trim() ?? "";
                        if (
                            (null != e.choices
                                ? (t = (0, U.$7)(e.choices, s))
                                : e.autocomplete &&
                                  (t =
                                      null != i.autocomplete && a
                                          ? i.autocomplete.query
                                          : (0, U.Xf)(i.channel.id, e.name, s)),
                            null == t && (t = s),
                            "" === t && null != i.autocomplete && !a)
                        )
                            continue;
                        (r()(null != i.autocomplete || null != t, `Option "${e.name}" expects a value`),
                            S.push({ type: e.type, name: e.name, value: t, focused: a }));
                        continue;
                    }
                    if (e.type === u.n4.ATTACHMENT) {
                        if (null != i.autocomplete) continue;
                        let t = L.A.getUpload(i.channel.id, e.name, R);
                        if (null == t) continue;
                        let n = N.length;
                        (N.push(t), S.push({ type: e.type, name: e.name, value: n, focused: a }));
                        continue;
                    }
                    let s = w.Gk(n[e.name]);
                    if (
                        (r()(
                            null != i.autocomplete || 1 === s.length,
                            `Option "${e.name}" expects a single option type`,
                        ),
                        null == s[0] && !a)
                    )
                        continue;
                    let l = s[0] ?? { type: "text", text: "" };
                    switch (e.type) {
                        case u.n4.CHANNEL:
                            if ("channelMention" === l.type) t = l.channelId;
                            else if ("text" === l.type)
                                if ((0, F.hT)(l.text)) t = l.text.trim();
                                else {
                                    let e = (0, f.f)(l.text, i.guild?.id, i.channel.id);
                                    (r()(e?.type === "channelMention", `Failed to resolve ${l.text}`),
                                        (t = e.channelId));
                                }
                            break;
                        case u.n4.ROLE:
                            if ("roleMention" === l.type) t = l.roleId;
                            else if ("text" === l.type)
                                if ((0, F.hT)(l.text)) t = l.text.trim();
                                else {
                                    let e = (0, f.f)(l.text, i.guild?.id, i.channel.id, { allowUsers: !1 });
                                    (r()(e?.type === "roleMention", `Failed to resolve ${l.text}`), (t = e.roleId));
                                }
                            else "textMention" === l.type && "@everyone" === l.text && (t = i.guild?.id);
                            break;
                        case u.n4.USER:
                            if ("userMention" === l.type) t = l.userId;
                            else if ("text" === l.type)
                                if ((0, F.hT)(l.text)) t = l.text.trim();
                                else {
                                    let e = (0, f.f)(l.text, i.guild?.id, i.channel.id, { allowRoles: !1 });
                                    (r()(e?.type === "userMention", `Failed to resolve ${l.text}`), (t = e.userId));
                                }
                            break;
                        case u.n4.MENTIONABLE:
                            if ("userMention" === l.type) t = l.userId;
                            else if ("roleMention" === l.type) t = l.roleId;
                            else if ("textMention" === l.type && "@everyone" === l.text) t = i.guild?.id;
                            else if ("text" === l.type)
                                if ((0, F.hT)(l.text)) t = l.text.trim();
                                else {
                                    let e = (0, f.f)(l.text, i.guild?.id, i.channel.id);
                                    e?.type === "userMention"
                                        ? (t = e.userId)
                                        : e?.type === "roleMention"
                                          ? (t = e.roleId)
                                          : e?.type === "textMention" && "@everyone" === e.text
                                            ? (t = i.guild?.id)
                                            : r()(!1, `Failed to resolve ${l.text}`);
                                }
                            break;
                        case u.n4.BOOLEAN:
                            "text" === l.type && (t = (0, U.a5)(l.text.trim()));
                            break;
                        case u.n4.INTEGER:
                            if ("text" === l.type) {
                                let n = l.text.trim();
                                (null != e.choices
                                    ? (t = (0, U.Bk)(e.choices, n))
                                    : e.autocomplete &&
                                      (t =
                                          null != i.autocomplete && a
                                              ? i.autocomplete.query
                                              : (0, U.lM)(i.channel.id, e.name, n)),
                                    null == t && (t = Number(w.ib(O.default.locale, n))));
                            }
                            break;
                        case u.n4.NUMBER:
                            if ("text" === l.type) {
                                let n = l.text.trim();
                                (null != e.choices
                                    ? (t = (0, U.Bk)(e.choices, n))
                                    : e.autocomplete &&
                                      (t =
                                          null != i.autocomplete && a
                                              ? i.autocomplete.query
                                              : (0, U.lM)(i.channel.id, e.name, n)),
                                    null == t && (t = Number(w.ib(O.default.locale, n))));
                            }
                            break;
                        default:
                            throw Error(`Unsupported option type: ${e.type}`);
                    }
                    ("" !== t || null == i.autocomplete || a) &&
                        (r()(null != i.autocomplete || null != t, `Unexpected value for option "${e.name}"`),
                        null != t && S.push({ type: e.type, name: e.name, value: t, focused: a }));
                }
            if (null != t.subCommandPath)
                for (let e = t.subCommandPath.length - 1; e >= 0; e -= 1) {
                    let { name: n, type: i } = t.subCommandPath[e];
                    S = [{ type: i, name: n, options: S }];
                }
            if (null != t.execute)
                return (
                    A.Ay.trackWithMetadata(B.HAw.APPLICATION_COMMAND_USED, {
                        command_id: t.id,
                        application_id: t.applicationId,
                        command_type: t.type,
                        location: K(g),
                        source: m,
                    }),
                    t.execute(S, i)
                );
            if (
                t.inputType === k.y$.BUILT_IN ||
                t.inputType === k.y$.BUILT_IN_TEXT ||
                t.inputType === k.y$.BUILT_IN_INTEGRATION
            )
                return;
            let b = {
                    version: t.version,
                    id: t.rootCommand?.id ?? t.id,
                    guild_id: t.guildId,
                    name: t.rootCommand?.name ?? t.untranslatedName,
                    type: t.type,
                    options: S,
                    application_command: t.rootCommand,
                },
                D = i.channel.id,
                P = y.Ay.lastMessageId(D),
                G = null != P && null != T.A.getOptions(P),
                V = y.Ay.getTrackedAckMessageId(D),
                H = t.type === u.kc.CHAT && g === k.iw.CHAT && x.A.getActiveCommand(D)?.id === t.id;
            (null != a && (b.target_id = a),
                null != i.autocomplete
                    ? (0, M.WL)(t, i, b)
                    : (d.A.clearAll(i.channel.id, R),
                      j({
                          applicationId: t.applicationId,
                          data: b,
                          context: i,
                          attachments: N,
                          maxSizeCallback: l,
                          onMessageSuccess: function () {
                              let e;
                              ((e = Object.values(n).flatMap((e) =>
                                  e
                                      .map((e) =>
                                          "emoji" === e.type
                                              ? new I.zT({
                                                    names: [e.name.replaceAll(":", "")],
                                                    surrogates: "",
                                                    unicodeVersion: 6,
                                                })
                                              : "customEmoji" === e.type
                                                ? h.Ay.getCustomEmojiById(e.emojiId)
                                                : null,
                                      )
                                      .filter(v.Vq),
                              )).length > 0 && s.h.dispatch({ type: "EMOJI_TRACK_USAGE", emojiUsed: e }),
                                  H &&
                                      null != P &&
                                      !G &&
                                      y.Ay.getTrackedAckMessageId(D) === V &&
                                      y.Ay.lastMessageId(D) === P &&
                                      (0, o.I_)(
                                          D,
                                          {
                                              section: B.JJy.CHANNEL,
                                              object: B.ZSU.APP_COMMAND,
                                              objectType: B.btD.ACK_SEMI_AUTOMATIC,
                                          },
                                          !1,
                                          !1,
                                          P,
                                      ));
                          },
                          analytics_location: K(g),
                          sectionName: _,
                          source: m,
                          interactionLifecycleOptions: await E(t, i, b),
                      })));
        },
        x: async function (e, t, n) {
            if (e.isCommandType() && null != e.interactionData && null != n.command) {
                let i = { channel: t, guild: null != t.guild_id ? R.A.getGuild(t.guild_id) : null };
                j({
                    applicationId: n.command.applicationId,
                    data: e.interactionData,
                    context: i,
                    interactionLifecycleOptions: await Y(n.command, i, e.interactionData),
                });
            }
        },
    },
);
