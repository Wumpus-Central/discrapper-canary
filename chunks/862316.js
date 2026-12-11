n.d(t, { r3: () => ei, Ay: () => eE, xS: () => ec });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(478676),
    o = n(939249),
    d = n(933832),
    c = n(624479),
    u = n(140735),
    _ = n(9578),
    E = n(304072),
    A = n(854442),
    f = n(121681),
    h = n(232042),
    I = n(906754),
    p = n(332173),
    m = n(37632),
    g = n(534890),
    T = n(146587),
    S = n(879386);
let N = function () {
    return (0, i.jsx)(g.ChatIcon, {
        size: "md",
        color: "currentColor",
        className: S.K,
        "aria-label": T.intl.string(T.t.BAB0yK),
    });
};
var C = n(632760),
    O = n(930101),
    R = n(302031),
    y = n(441136),
    L = n(71393),
    b = n(957565),
    D = n(143145),
    v = n(392605),
    P = n(678473),
    M = n(192308),
    U = n(588975),
    w = n(442433),
    G = n(975807),
    x = n(235393),
    k = n(679164),
    F = n(652215),
    B = n(24686),
    V = n(924809),
    H = n(556300),
    j = n(990474);
n(938796);
var W = n(380610),
    Y = n(355435),
    K = n(780788),
    $ = n(333421),
    z = n(100392),
    X = n(950980),
    q = n(836156);
let Q = r.lazy(async () => ({
        default: (
            await Promise.all([n.e(503634), n.e(761764), n.e(60800), n.e(218126), n.e(467696)]).then(n.bind(n, 881267))
        ).PlaygroundEmbed,
    })),
    Z = r.lazy(async () => ({
        default: (await Promise.all([n.e(378100), n.e(561065), n.e(886456), n.e(278078)]).then(n.bind(n, 909261)))
            .DevToolsLinkEmbed,
    })),
    J = RegExp("^" + K.st.source, K.st.flags);
var ee = n(454908),
    et = n(654255);
function en(e) {
    let { gameId: t, authorId: n } = e;
    return ((0, ee.I)(t), (0, i.jsx)(et.A, { gameId: t, authorId: n }));
}
function ei() {
    return { gameMention: { react: (e, t, n) => (0, i.jsx)(en, { gameId: e.gameId, authorId: n.authorId }, n.key) } };
}
var er = n(665911),
    ea = n(279538),
    es = n(165648),
    el = n(969490);
let eo = { display: "inline" };
function ed(e) {
    return e.stopPropagation();
}
function ec(e) {
    return {
        ...e,
        react: (t, n, r) => (0, i.jsx)("span", { style: eo, onClick: ed, children: e.react(t, n, r) }, r.key),
    };
}
function eu(e) {
    let { text: t } = e,
        [n, r] = (0, E.A)(!1, 2e3);
    return (0, i.jsx)(o.D, {
        onClick: function () {
            (0, b.C)(
                t,
                () => r(!0),
                () => r(!1),
            );
        },
        children: n
            ? (0, i.jsx)(d.CheckmarkLargeIcon, { size: "xs", color: "currentColor" })
            : (0, i.jsx)(c.CopyIcon, { size: "xs", color: "currentColor" }),
    });
}
let e_ = {
    blockQuote: {
        react: (e, t, n) =>
            (0, i.jsxs)(
                "div",
                {
                    className: es.h,
                    children: [
                        (0, i.jsx)("div", { className: es.r }),
                        (0, i.jsx)("blockquote", { children: t(e.content, n) }),
                    ],
                },
                n.key,
            ),
    },
    s: { react: (e, t, n) => (0, i.jsx)("s", { children: t(e.content, n) }, n.key) },
    highlight: { react: (e, t, n) => (0, i.jsx)("span", { className: "highlight", children: e.content }, n.key) },
    paragraph: { react: (e, t, n) => (0, i.jsx)("p", { children: t(e.content, n) }, n.key) },
    inlineCode: {
        react: (e, t, n) => (0, i.jsx)("code", { className: "inline", children: (0, D.tj)(e, t, n) }, n.key),
    },
    codeBlock: {
        react: (e, t, n) =>
            (0, A.Dm)(
                e.content,
                (0, i.jsx)(
                    "pre",
                    {
                        children: (0, i.jsxs)("div", {
                            className: es.Hy,
                            children: [
                                b.p5
                                    ? (0, i.jsx)("div", {
                                          className: es.lB,
                                          children: (0, i.jsx)(eu, { text: e.content }),
                                      })
                                    : null,
                                (0, i.jsx)(y.E, {
                                    code: e.content,
                                    lang: e.lang,
                                    className: s()(el.kw, "hljs"),
                                    highlightedClassName: ea.H,
                                }),
                            ],
                        }),
                    },
                    n.key,
                ),
                { key: n.key, channelId: n.channelId, messageId: n.messageId },
            ),
    },
    text: {
        react: (e, t, n) =>
            "string" == typeof e.content
                ? (0, i.jsx)("span", { children: e.content }, n.key)
                : (0, i.jsx)("span", { children: t(e.content, n) }, n.key),
    },
    spoiler: {
        react: (e, t, n) =>
            (0, i.jsx)(
                R.Ay,
                {
                    type: R.Ay.Types.TEXT,
                    inline: n.formatInline,
                    renderTextElement: (e, t) =>
                        null == e || e.type !== _.A || t ? e : r.cloneElement(e, { tabIndex: -1 }),
                    children: () => t(e.content, n),
                },
                n.key,
            ),
    },
    soundboard: {
        react: (e, t, n) =>
            (0, i.jsx)(C.Ay, {
                channelId: e.channelId,
                messageId: e.messageId,
                soundId: e.soundId,
                jumbo: e.jumboable,
                messageSounds: n.soundboardSounds,
            }),
    },
    staticRouteLink: {
        react: (e, t, n) =>
            (0, D.dq)(e.id)
                ? (0, i.jsxs)(
                      p.A,
                      {
                          role: "link",
                          onClick: function () {
                              (0, v.i)(e.guildId, e.id, e.itemId);
                          },
                          className: "channelMention",
                          iconType: e.id,
                          children: [
                              t(e.mainContent, n),
                              null != e.itemContent ? (0, i.jsx)(m.A, {}) : null,
                              null != e.itemContent ? t(e.itemContent, n) : null,
                          ],
                      },
                      n.key,
                  )
                : null,
    },
    timestamp: { react: (e, t, n) => (0, i.jsx)(P.A, { node: e }, n.key) },
    list: {
        react: (e, t, n) => {
            let r = e.ordered ? "ol" : "ul",
                a = null == e.start ? void 0 : (e.start + (e.items.length - 1)).toString().length;
            return (0, l.reactElement)(r, `${n.key}`, {
                start: e.start,
                className: n.formatInline ? es.tZ : null,
                style: { "--totalCharacters": a, "--olCounterStart": null == e.start ? void 0 : e.start - 1 },
                children: e.items.map((e, r) => {
                    let a = (0, l.reactElement)("span", `${n.key}-${r}-innerSpan`, { children: t(e, n) });
                    return (0, l.reactElement)("li", `${n.key}-${r}` + r, {
                        children: [a, (0, i.jsx)(u.A, { children: "," }, "screen-reader-pause")],
                    });
                }),
            });
        },
    },
    heading: {
        react: (e, t, n) => {
            let r = (0, l.reactElement)("span", `${n.key}-innerSpan`, { children: t(e.content, n) });
            return (0, l.reactElement)("h" + e.level, n?.key != null ? `${n.key}` : null, {
                children: [r, (0, i.jsx)(u.A, { children: "," }, "screen-reader-pause")],
                className: n.formatInline ? es.tZ : null,
            });
        },
    },
    guild: {
        react: (e, t, n) => {
            let r = L.A.getGuild(e.guildId);
            return (0, i.jsx)(I.A, { guild: r, children: (0, D.tj)(e, t, n) }, n.key);
        },
    },
    channel: { react: (e, t, n) => (0, i.jsx)(h.A, { iconType: e.iconType, children: (0, D.tj)(e, t, n) }, n.key) },
    message: { react: (e, t, n) => (0, i.jsx)(N, {}, n.key) },
    subtext: {
        react: (e, t, n) => {
            let i = (0, l.reactElement)("span", `${n.key}-innerSpan`, { children: t(e.content, n) });
            return (0, l.reactElement)("small", n?.key != null ? `${n.key}` : null, {
                children: i,
                className: n.formatInline ? es.tZ : null,
            });
        },
    },
    silentPrefix: {
        react: (e, t, n) =>
            "string" == typeof e.content
                ? (0, i.jsx)("span", { children: e.content }, n.key)
                : (0, i.jsx)("span", { children: t(e.content, n) }, n.key),
    },
};
function eE(e) {
    let { shouldStopPropagation: t } = e;
    function a(e) {
        return !0 === t ? ec(e) : e;
    }
    return {
        ...e_,
        link: (0, er.A)(e),
        devLink: {
            match: (e, t) => (t.allowLinks && t.allowDevLinks ? J.exec(e) : null),
            parse: (e, t) => ({ target: e, type: "devLink" }),
            react: (e, t, n) => {
                let a = e.target[0];
                return (0, W.h4)(a)
                    ? (0, i.jsxs)(
                          r.Fragment,
                          { children: [(0, i.jsx)("span", { children: a }), (0, i.jsx)(Y.default, { url: a }, a)] },
                          n.key,
                      )
                    : (0, z.W0)(a)
                      ? (0, i.jsxs)(
                            r.Fragment,
                            {
                                children: [
                                    (0, i.jsx)("span", { children: a }),
                                    (0, i.jsx)(X.ExperimentEmbed, { url: a }),
                                ],
                            },
                            n.key,
                        )
                      : (0, q.i)(a)
                        ? (0, i.jsx)(
                              r.Fragment,
                              {
                                  children: (0, i.jsxs)(r.Suspense, {
                                      fallback: null,
                                      children: [(0, i.jsx)("span", { children: a }), (0, i.jsx)(Q, { url: a })],
                                  }),
                              },
                              n.key,
                          )
                        : (0, $.my)(a)
                          ? (0, i.jsx)(
                                r.Fragment,
                                {
                                    children: (0, i.jsxs)(r.Suspense, {
                                        fallback: null,
                                        children: [(0, i.jsx)("span", { children: a }), (0, i.jsx)(Z, { url: a })],
                                    }),
                                },
                                n.key,
                            )
                          : (0, i.jsx)("span", { children: a }, n.key);
            },
            order: 6,
        },
        emoji: a(
            (function (e) {
                let { emojiTooltipPosition: t = "top", enableEmojiClick: n = !0, emojiFocusable: r = !0 } = e;
                return {
                    react(e, a, s) {
                        let { key: l, channelId: o, messageId: d } = s;
                        return e.src
                            ? (0, i.jsx)(
                                  O.H,
                                  {
                                      node: e,
                                      tooltipPosition: t,
                                      enableClick: n,
                                      focusable: r,
                                      channelId: o,
                                      messageId: d,
                                  },
                                  l,
                              )
                            : (0, i.jsx)("span", { children: e.surrogate }, l);
                    },
                };
            })(e),
        ),
        customEmoji: a(
            (function (e) {
                let { emojiTooltipPosition: t = "top", enableEmojiClick: n = !0, emojiFocusable: r = !0 } = e;
                return {
                    react(e, a, s) {
                        let { key: l, guildId: o, channelId: d, messageId: c } = s,
                            u = f.Ay.getDisambiguatedEmojiContext(o).getById(e.emojiId);
                        if (null != u) {
                            let t = u.require_colons;
                            e = { ...e, name: t ? `:${u.name}:` : u.name };
                        }
                        return (0, i.jsx)(
                            O.X,
                            { node: e, tooltipPosition: t, enableClick: n, focusable: r, channelId: d, messageId: c },
                            l,
                        );
                    },
                };
            })(e),
        ),
        channelMention: (0, H.A)(e),
        commandMention: (0, j.Ay)(e),
        attachmentLink: {
            react(t, r, a) {
                let l = a.noStyleAndInteraction
                        ? void 0
                        : async (n) => {
                              let i = await k.AN(t.attachmentUrl);
                              (e.shouldStopPropagation && n?.stopPropagation(),
                                  x.A.trackLinkClicked(i),
                                  e.shouldCloseDefaultModals && (0, M.s7)(),
                                  (0, G.A)(i));
                          },
                    o = a.noStyleAndInteraction
                        ? F.tEg
                        : (e) => {
                              (0, w.L3)(e, async () => {
                                  let { default: e } = await n.e(762529).then(n.bind(n, 740024));
                                  return (n) =>
                                      (0, i.jsx)(e, {
                                          ...n,
                                          attachmentUrl: t.attachmentUrl,
                                          attachmentName: t.attachmentName,
                                      });
                              });
                          };
                return (0, i.jsxs)(
                    p.A,
                    {
                        role: "link",
                        href: t.attachmentUrl,
                        onClick: l,
                        onContextMenu: o,
                        className: "attachmentLink",
                        children: [
                            (0, i.jsx)(U.AttachmentIcon, {
                                size: "xs",
                                className: s()(V.Kk, B.K),
                                color: "currentColor",
                            }),
                            (0, D.tj)(t, r, a),
                        ],
                    },
                    a.key,
                );
            },
        },
        soundboard: a(e_.soundboard),
        gameMention: {
            react(e, t, n) {
                let { gameId: r } = e;
                return (0, i.jsx)(et.A, { gameId: r, authorId: n.authorId }, n.key);
            },
        },
    };
}
