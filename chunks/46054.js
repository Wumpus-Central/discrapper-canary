var i = n(435558),
    r = n.n(i),
    a = n(826059),
    s = n(862316),
    l = n(605275),
    o = n(551965);
let d = null,
    c = a.aV,
    u = (e) => c(e.link?.react != null ? e : { ...e, link: { ...e.link, react: (e, t, n) => t(e.content, n) } });
d = n(937767).A;
let _ = ["url", "autolink", "link", "mailto", "tel"];
function E(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = {};
    return (
        null != e.mention && null != d && (i = { mention: !0 === n.shouldStopPropagation ? (0, s.xS)(d) : d }),
        (0, o.A)([e, ...t, i])
    );
}
let A = { enableBuildOverrides: !1, enableEmojiClick: !0 },
    f = r().once(() => E(l.Ay.RULES, [(0, s.Ay)({ enableBuildOverrides: !0 })])),
    h = r().once(() => (0, o.A)([f(), (0, s.r3)()])),
    I = r().once(() => r().omit(E(l.Ay.RULES, [(0, s.Ay)(A)]), "paragraph", "newline"));
function p() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return (0, s.Ay)({
        ...A,
        emojiTooltipPosition: "bottom",
        shouldCloseDefaultModals: !0,
        shouldStopPropagation: !0,
        ...e,
    });
}
let m = r().once(() =>
        E(l.Ay.CHANNEL_TOPIC_RULES, [p(), (0, s.r3)(), { codeBlock: { react: l.Ay.RULES.text.react } }], {
            shouldStopPropagation: !0,
        }),
    ),
    g = r().once(() =>
        E(
            l.Ay.CHANNEL_TOPIC_RULES,
            [p({ emojiFocusable: !1 }), (0, s.r3)(), { codeBlock: { react: l.Ay.RULES.text.react } }],
            { shouldStopPropagation: !0 },
        ),
    ),
    T = r().once(() => E(l.Ay.VOICE_CHANNEL_STATUS_RULES, [(0, s.Ay)({ ...A, enableEmojiClick: !1 })])),
    S = r().once(() => E(l.Ay.EMBED_TITLE_RULES, [(0, s.Ay)(A)])),
    N = r().once(() => r().omit(E(l.Ay.EMBED_TITLE_RULES, [(0, s.Ay)(A)]), _, "channelOrMessageUrl", "mediaPostLink")),
    C = r().once(() => E(l.Ay.INLINE_REPLY_RULES, [(0, s.Ay)(A)])),
    O = r().once(() => E(l.Ay.GUILD_VERIFICATION_FORM_RULES, [(0, s.Ay)(A)])),
    R = r().once(() => {
        let e = { ...A, shouldStopPropagation: !0 };
        return E(l.Ay.GUILD_EVENT_RULES, [(0, s.Ay)(e)], e);
    }),
    y = r().once(() => r().omit(R(), "subtext")),
    L = r().once(() => (0, o.A)([l.Ay.POLL_RULES, (0, s.Ay)(A)])),
    b = r().once(() => E(l.Ay.AUTO_MODERATION_SYSTEM_MESSAGE_RULES, [(0, s.Ay)(A)])),
    D = r().once(() =>
        r().omit(
            E(l.Ay.RULES, [(0, s.Ay)(A)]),
            "paragraph",
            "newline",
            "strong",
            "codeBlock",
            "inlineCode",
            "u",
            "list",
            "heading",
            "subtext",
            ..._,
        ),
    ),
    v = { text: l.Ay.RULES.text },
    P = r().once(() => u(f())),
    M = r().once(() => u(h())),
    U = r().once(() => u(m())),
    w = r().once(() => u(g())),
    G = r().once(() => u(T())),
    x = r().once(() => u(S())),
    k = r().once(() => u(N())),
    F = r().once(() => u(C())),
    B = r().once(() => u(O())),
    V = r().once(() => u(R())),
    H = r().once(() => u(b())),
    j = r().once(() => u(I())),
    W = r().once(() => u(L())),
    Y = r().once(() => a.X(f())),
    K = r().once(() => a.X(m())),
    $ = r().once(() => a.X(S())),
    z = r().once(() => a.X(N())),
    X = r().once(() => a.X(C())),
    q = r().once(() => a.X(b())),
    Q = r().once(() => a.X(L())),
    Z = {
        combineAndInjectMentionRule: E,
        createReactRules: s.Ay,
        defaultReactRuleOptions: A,
        get defaultRules() {
            return f();
        },
        get topicRules() {
            return m();
        },
        get guildEventRules() {
            return R();
        },
        get guildEventLocationRules() {
            return y();
        },
        get notifCenterV2MessagePreviewRules() {
            return D();
        },
        lockscreenWidgetMessageRules: v,
        astParserFor: a.X,
        reactParserFor: u,
        parse: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return P()(...t);
        },
        parseRichEmbedText: (e, t, n, i) => M()(e, t, { allowGameMentions: !0, ...n }, i),
        parseTopic: (e, t, n, i) => U()(e, t, { allowLinks: !0, allowGameMentions: !0, ...n }, i),
        parseTruncatedTopic: (e, t, n, i) => w()(e, t, { allowLinks: !0, allowGameMentions: !0, ...n }, i),
        parseVoiceChannelStatus: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return G()(...t);
        },
        parseEmbedTitle: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return x()(...t);
        },
        parseEmbedTitleWithoutLinks: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return k()(...t);
        },
        parseInlineReply: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return F()(...t);
        },
        parseGuildVerificationFormRule: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return B()(...t);
        },
        parseGuildEventDescription: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return V()(...t);
        },
        parseAutoModerationSystemMessage: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return H()(...t);
        },
        parseForumPostGuidelines: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return j()(...t);
        },
        parsePoll: function (e, t, n) {
            return W()(e, t, n);
        },
        parseToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return Y()(...t);
        },
        parseTopicToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return K()(...t);
        },
        parseEmbedTitleToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return $()(...t);
        },
        parseEmbedTitleWithoutLinksToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return z()(...t);
        },
        parseInlineReplyToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return X()(...t);
        },
        parseAutoModerationSystemMessageToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return q()(...t);
        },
        parsePollToAST: function () {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return Q()(...t);
        },
    };
n.d(t, {}, { A: Z });
