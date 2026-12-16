(n(321073), n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var i = n(435558),
    r = n.n(i),
    a = n(478676),
    s = n.n(a),
    l = n(551639),
    o = n(47167),
    d = n(555424),
    c = n(121681),
    u = n(7584),
    _ = n(620181),
    E = n(605275),
    A = n(704726),
    f = n(113051),
    h = n(677413),
    I = n(863005),
    p = n(253932),
    m = n(734057),
    g = n(808728),
    T = n(696451),
    S = n(317525),
    N = n(71393),
    C = n(576705),
    O = n(994500),
    R = n(351906),
    y = n(287809),
    L = n(53799),
    b = n(690521),
    D = n(403362),
    v = n(562153),
    P = n(427262),
    M = n(652215);
n(827669);
var U = n(307731),
    w = n(146587);
let G = new WeakMap(),
    x = new WeakMap();
function k(e, t, n, i) {
    let r;
    if (t[0] !== e) return;
    let a = t.substring(e.length),
        s = (function (e) {
            let t = G.get(e);
            if (null != t) return t;
            let n = { children: new Map(), entries: [] };
            return (
                e.forEach((e) => {
                    let t = n;
                    for (let n of e.text.toLowerCase()) {
                        let e = t.children.get(n);
                        (null == e && ((e = { children: new Map(), entries: [] }), t.children.set(n, e)), (t = e));
                    }
                    t.entries.push(e);
                }),
                G.set(e, n),
                n
            );
        })(n);
    for (let e of a.toLowerCase()) {
        if (null == (s = s.children.get(e))) break;
        for (let e of s.entries)
            (null == r || (e.text === a && r.text !== a) || (r.text !== a && e.text.length > r.text.length)) && (r = e);
    }
    return null != r ? [e + r.text, r.id, i] : void 0;
}
function F(e) {
    return { order: e.order, match: e.match, parse: (t) => ({ type: e.type, content: t[0] }) };
}
function B(e) {
    return { match: s().anyScopeRegex(e), parse: (e) => ({ type: "text", content: e[0] }) };
}
let V = E.Ay.RULES,
    H = A.Ay,
    j = /^<@!?(\d+)>/,
    W = /^<@&(\d+)>/,
    Y = /^<#(\d+)>/,
    K = /^<a?:(\w+):(\d+)>/,
    $ = /(@everyone|@here|@Clyde)\b/,
    z = {
        link: F(s().defaultRules.link),
        autolink: F(s().defaultRules.autolink),
        url: F(s().defaultRules.url),
        inlineCode: F(V.inlineCode),
        codeBlock: F(V.codeBlock),
        rawUserMention: B(j),
        rawRoleMention: B(W),
        rawChannelMention: B(Y),
        rawEmoji: B(K),
        mention: {
            match(e, t, n) {
                if ("@" !== e[0] && "$" !== e[0]) return null;
                let i = n.split(" ").pop() + e,
                    r = n[n.length - 1];
                if (
                    (null == r || !d._j.has(r)) &&
                    (function (e) {
                        let t = e.search(/\s/),
                            n = -1 === t ? e : e.slice(0, t),
                            i = n.indexOf("@", 1);
                        if (-1 === i) return !1;
                        let r = /\.[^.]/g;
                        return ((r.lastIndex = i + 2), r.test(n));
                    })(i)
                )
                    return null;
                let a = k("$", e, t.games, "gameMention");
                if (null != a) return a;
                if ("@" !== e[0]) return null;
                if (
                    null != (a = k("@", e, t.users, "mention")) ||
                    null != (a = k("@", e, t.mentionableRoles, "roleMention"))
                )
                    return a;
                let s = x.get(t.users);
                if (
                    (null == s && ((s = t.users.map((e) => ({ ...e, text: e.text.split("#")[0] }))), x.set(t.users, s)),
                    null == (a = k("@", e, s, "mention")))
                )
                    return null;
                let l = $.exec(e);
                if (null != l && a[0].length <= l[0].length) return null;
                if ("" === n) {
                    let t = h.U1.exec(e);
                    if (null != t && a[0].length <= t[0].length) return null;
                }
                return a;
            },
            parse(e) {
                let [, t, n] = e;
                if ("gameMention" === n) return { type: n, content: `<@$${t}>` };
                let i = "@";
                return ("roleMention" === n && (i += "&"), { type: n, content: `<${i}${t}>` });
            },
        },
        channel: {
            match: (e, t) =>
                (function (e, t) {
                    if ("#" !== e[0]) return;
                    if ('"' !== e[1]) return k("#", e, t, "channel");
                    let n = 2;
                    for (; n < e.length; n++) {
                        if ("\\" === e[n]) {
                            n++;
                            continue;
                        }
                        if ('"' === e[n]) break;
                    }
                    let i = e.substring(0, n + 1),
                        r = (0, o.LG)(e.substring(2, n)),
                        a = t.find((e) => {
                            let { text: t } = e;
                            return r === t;
                        });
                    return null != a ? [i, a.id, "channel"] : void 0;
                })(e, t.channels) ?? null,
            parse: (e) => ({ type: "text", content: `<#${e[1]}>` }),
        },
        emoticon: {
            match(e, t, n) {
                if (!p.j7.getSetting() || (0 !== n.length && !/\s$/.test(n))) return null;
                let i = u.Ay.EMOJI_SHORTCUT_RE.exec(e);
                return null == i || (i[0].length !== e.length && " " !== e[i[0].length] && "\n" !== e[i[0].length])
                    ? null
                    : i;
            },
            parse: (e) => ({ type: "emoticon", content: u.Ay.convertShortcutToName(e[1]), isShortcut: !0 }),
        },
        emoji: {
            order: V.emoji.order,
            match: (e) => u.Ay.EMOJI_NAME_RE.exec(e),
            parse(e, t, n) {
                let [i, r] = e,
                    { customEmoji: a, emojiContext: s } = n,
                    l = (0, _.A)(s, r, a);
                return null != l
                    ? {
                          type: "customEmoticon",
                          content: `<${!0 === l.animated ? "a" : ""}:${l.originalName ?? l.name}:${l.id}>`,
                          emoji: l,
                      }
                    : { type: "text", content: i };
            },
        },
        customEmoticons: {
            match: (e, t) => t.customEmoticonsRegex?.exec(e) ?? null,
            parse(e, t, n) {
                let [i, r] = e,
                    { emojiContext: a } = n,
                    s = a.getEmoticonByName(r);
                return null != s
                    ? {
                          type: "customEmoticon",
                          content: `<${!0 === s.animated ? "a" : ""}:${s.name}:${s.id}>`,
                          emoji: s,
                      }
                    : { type: "text", content: i };
            },
        },
        text: {
            ...H,
            match: (e, t) =>
                "string" == typeof t.textExclusions && "" !== t.textExclusions
                    ? (0, A.VC)(t.textExclusions).exec(e)
                    : null != H.match
                      ? H.match(e, t, "")
                      : null,
        },
    },
    X = {
        inlineCode: F(V.inlineCode),
        codeBlock: F(V.codeBlock),
        mention: {
            match: s().anyScopeRegex(j),
            parse(e, t, n) {
                let { isNotification: i, guild: a, channelId: s } = n,
                    l = y.default.getUser(e[1]);
                if (null == l) return { content: e[0] };
                let o = P.Ay.getUserTag(l, { identifiable: i && R.A.enabled ? "never" : "always" });
                if (i) {
                    let e = v.Ay.getNickname(a?.id, s, l) ?? P.Ay.getGlobalName(l);
                    return { content: null != e ? `@${e}` : `@${o}` };
                }
                {
                    if (l.bot) return { content: `@${o}` };
                    let e = "";
                    if (a?.id != null) {
                        let t = o.toLowerCase();
                        e = r().some(S.A.getUnsafeMutableRoles(a.id), (e) => t.startsWith(e.name.toLowerCase()))
                            ? `#${`${l.discriminator}`.padStart(4, "0")}`
                            : "";
                    }
                    return { content: `@${o}${e}` };
                }
            },
        },
        roleMention: {
            match: s().anyScopeRegex(W),
            parse(e, t, n) {
                let { guild: i } = n;
                if (null != i) {
                    let t = S.A.getRole(i.id, e[1]);
                    if (null != t) return { content: `@${t.name}` };
                }
                return { content: e[0] };
            },
        },
        channel: {
            match: s().anyScopeRegex(Y),
            parse(e) {
                let t = m.A.getChannel(e[1]);
                return { content: null == t ? e[0] : (0, o.m1)(t, y.default, O.A, !0, !0) };
            },
        },
        emoji: {
            match: s().anyScopeRegex(K),
            parse(e, t, n) {
                let [i, r, a] = e,
                    { guild: s } = n,
                    l = c.Ay.getDisambiguatedEmojiContext(s ? s.id : null).getById(a),
                    o = null != l ? l.name : r;
                return { content: `:${o}:`, id: a };
            },
        },
        soundboard: {
            match: s().anyScopeRegex(f.ds),
            parse(e) {
                let [t, n, i] = e;
                return { content: `<sound:${n}:${i}>` };
            },
        },
        unicodeEmoji: {
            match: s().anyScopeRegex(u.Ay.EMOJI_NAME_RE),
            parse(e) {
                let [t, n] = e,
                    i = u.Ay.convertNameToSurrogate(n);
                return { content: "" !== i ? i : t };
            },
        },
        spoiler: {
            match: s().anyScopeRegex(M.VFs),
            parse: () => ({ content: `<${w.intl.string(w.t["F+x38C"]).toLowerCase()}>` }),
        },
        staticRouteLink: { match: s().anyScopeRegex(M.P0V), parse: (e) => ({ content: `<id:${e[1]}>` }) },
        timestamp: {
            ...V.timestamp,
            parse() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                let i = V.timestamp.parse(...t);
                return "text" === i.type ? { content: i.content } : { content: i.formatted };
            },
        },
        text: { ...H },
    };
[z, X].forEach((e) => {
    Object.keys(e).forEach((t, n) => {
        e[t].order = n;
    });
});
let q = s().parserFor(z);
s().parserFor(
    r().mapValues(z, (e, t) => ({
        ...e,
        match: "text" === t ? (e, t) => t.matchText(e) : e.match,
        parse: (t, n, i) => ({ ...e.parse(t, n, i), source: t[0] }),
    })),
);
let Q = /(?:<a?:\w+:(\d+)>)|:(?:([^\s:]+?)(?:::skin-tone-\d)?:)/g;
function J(e, t, n, i) {
    let r = "",
        a = [];
    return (
        e.forEach((e) => {
            if (
                null != i &&
                ("customEmoticon" === e.type && i(e.emoji, !1), "emoticon" === e.type || "text" === e.type)
            ) {
                let n,
                    r = u.Ay.translateSurrogatesToInlineEmoji(e.content);
                for (; null !== (n = Q.exec(r));) {
                    let r;
                    (null != n[1] && "" !== n[1]
                        ? t.emojiContext && (r = t.emojiContext.getById(n[1]))
                        : (r = u.Ay.getByName(n[2])),
                        r && i(r, e.isShortcut || !1));
                }
            }
            if ("string" == typeof e.content)
                switch (e.type) {
                    case "emoji":
                        (a.push({ position: r.length, length: e.content.length, id: e.id }), (r += e.content));
                        break;
                    case "codeBlock":
                    case "inlineCode":
                    case "mention":
                    case "roleMention":
                    case "gameMention":
                    case "channel":
                        !0 === t.isNotification ? (r += (0, l.az)(e.content)) : (r += e.content);
                        break;
                    default:
                        r += n(e.content);
                }
            else if (e.content.constructor === Array) {
                let { content: s, emoji: l } = J(e.content, t, n, i);
                for (let e of l) a.push({ position: r.length + e.position, length: e.length, id: e.id });
                r += s;
            } else console.warn("Unknown message item type: ", e);
        }),
        { content: r, emoji: a }
    );
}
function Z(e, t) {
    let n,
        i = e?.getGuildId(),
        a = null != i ? N.A.getGuild(i) : null,
        s = C.A.can(M.xBc.MENTION_EVERYONE, e);
    if (e?.isPrivate()) {
        n = e.recipients.map((e) => ({ userId: e, nick: null }));
        let t = y.default.getCurrentUser();
        null != t && n.push({ userId: t.id, nick: null });
    } else
        n =
            null != i
                ? T.Ay.getMembers(i).map((e) => {
                      let { userId: t, nick: n } = e;
                      return { userId: t, nick: n };
                  })
                : [];
    let l = r()(
            n.reduce((e, t) => {
                let { userId: n } = t,
                    i = y.default.getUser(n);
                return (null == i || e.push({ id: n, text: i.tag }), e);
            }, []),
        ),
        d = r()(null != a ? S.A.getSortedRoles(a.id) : [])
            .filter((e) => {
                let { mentionable: t } = e;
                return s || t;
            })
            .map((e) => {
                let { id: t, name: n } = e;
                return { id: t, text: n };
            }),
        u = r()(g.A.getTextChannelNameDisambiguations(i)).map((e) => {
            let { id: t, name: n } = e;
            return { id: t, text: n };
        }),
        _ =
            null != i
                ? r()(L.L3)
                      .filter((e) => e !== g.I)
                      .flatMap((e) =>
                          g.A.getChannels(i)[e].map((e) =>
                              e.channel.isCategory() && !C.A.can(M.xBc.VIEW_CHANNEL, e.channel)
                                  ? null
                                  : { id: e.channel.id, text: (0, o.m1)(e.channel, y.default, O.A) },
                          ),
                      )
                      .filter(D.Vq)
                      .value()
                : [],
        E =
            null != i
                ? I.A.computeAllActiveJoinedThreads(i).map((e) => ({ id: e.id, text: (0, o.m1)(e, y.default, O.A) }))
                : [],
        A = c.Ay.getDisambiguatedEmojiContext(i),
        f = A.getEscapedCustomEmoticonNames(),
        h = A.getCustomEmoji(),
        p = A.getCustomEmoticonRegex();
    return {
        inline: !0,
        mentionableRoles: d,
        guild: a,
        users: l,
        games: r()(null != t ? Array.from(t.values()) : []).map((e) => {
            let { id: t, name: n } = e;
            return { id: t, text: n };
        }),
        channels: u.concat(_).concat(E),
        emojiContext: A,
        customEmoticonsRegex: p,
        customEmoji: h,
        textExclusions: f,
        isNotification: !1,
    };
}
function ee(e) {
    return e;
}
function et(e, t, n) {
    let i = m.A.getChannel(t),
        a = null != i ? i.getGuildId() : null,
        l = null != a ? N.A.getGuild(a) : null,
        o = n ? X : r().omit(X, ["spoiler", "timestamp", "unicodeEmoji"]),
        d = n ? ee : u.Ay.translateSurrogatesToInlineEmoji,
        c = s().parserFor(o),
        _ = { inline: !0, guild: l, channelId: t, isNotification: n };
    return J(c(e, _), _, d);
}
n.d(
    t,
    {},
    {
        Ay: {
            parse(e, t) {
                var n, i;
                let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0,
                    a = arguments.length > 3 ? arguments[3] : void 0,
                    s = r ?? Z(e, a),
                    l = { content: t, tts: !1, invalidEmojis: [], validNonShortcutEmojis: [] };
                return (
                    (n = l.content),
                    (i = (t, n) => {
                        b.Ay.isEmojiPremiumLocked({ emoji: t, channel: e, intention: U.EmojiIntention.CHAT })
                            ? l.invalidEmojis.push(t)
                            : n || l.validNonShortcutEmojis.push(t);
                    }),
                    (l.content = J(q(n, s), s, u.Ay.translateInlineEmojiToSurrogates, i).content),
                    l
                );
            },
            parsePreprocessor: (e, t) => q(t, Z(e)),
            unparse: (e, t, n) => et(e, t, n).content,
            unparseWithMeta: et,
        },
    },
);
