t.d(n, { r3: () => el, Ay: () => eh, xS: () => ed });
var l = t(477900),
    a = t(582128),
    i = t(503698),
    r = t.n(i),
    s = t(478676),
    o = t(939249),
    c = t(933832),
    d = t(624479),
    u = t(140735),
    m = t(9578),
    h = t(304072),
    p = t(854442),
    x = t(121681),
    g = t(232042),
    j = t(906754),
    f = t(332173),
    A = t(37632),
    y = t(534890),
    I = t(792996),
    k = t(879386);
let C = function () {
    return (0, l.jsx)(y.ChatIcon, {
        size: "md",
        color: "currentColor",
        className: k.K,
        "aria-label": I.intl.string(I.t.BAB0yK),
    });
};
var v = t(632760),
    E = t(930101),
    N = t(302031),
    b = t(441136),
    S = t(71393),
    M = t(957565),
    _ = t(143145),
    T = t(392605),
    w = t(678473),
    L = t(192308),
    O = t(588975),
    P = t(442433),
    D = t(975807),
    R = t(235393),
    U = t(679164),
    G = t(652215),
    H = t(24686),
    $ = t(924809),
    B = t(556300),
    V = t(990474);
t(938796);
var z = t(380610),
    K = t(355435),
    F = t(780788),
    Z = t(333421),
    q = t(100392),
    X = t(950980),
    W = t(836156);
let Y = a.lazy(async () => ({
        default: (
            await Promise.all([t.e(503634), t.e(761764), t.e(60800), t.e(218126), t.e(467696)]).then(t.bind(t, 881267))
        ).PlaygroundEmbed,
    })),
    J = a.lazy(async () => ({
        default: (await Promise.all([t.e(378100), t.e(561065), t.e(886456), t.e(278078)]).then(t.bind(t, 909261)))
            .DevToolsLinkEmbed,
    })),
    Q = RegExp("^" + F.st.source, F.st.flags);
var ee = t(454908),
    en = t(654255);
function et(e) {
    let { gameId: n, authorId: t } = e;
    return ((0, ee.I)(n), (0, l.jsx)(en.A, { gameId: n, authorId: t }));
}
function el() {
    return { gameMention: { react: (e, n, t) => (0, l.jsx)(et, { gameId: e.gameId, authorId: t.authorId }, t.key) } };
}
var ea = t(665911),
    ei = t(279538),
    er = t(165648),
    es = t(969490);
let eo = { display: "inline" };
function ec(e) {
    return e.stopPropagation();
}
function ed(e) {
    return {
        ...e,
        react: (n, t, a) => (0, l.jsx)("span", { style: eo, onClick: ec, children: e.react(n, t, a) }, a.key),
    };
}
function eu(e) {
    let { text: n } = e,
        [t, a] = (0, h.A)(!1, 2e3);
    return (0, l.jsx)(o.D, {
        onClick: function () {
            (0, M.C)(
                n,
                () => a(!0),
                () => a(!1),
            );
        },
        children: t
            ? (0, l.jsx)(c.CheckmarkLargeIcon, { size: "xs", color: "currentColor" })
            : (0, l.jsx)(d.CopyIcon, { size: "xs", color: "currentColor" }),
    });
}
let em = {
    blockQuote: {
        react: (e, n, t) =>
            (0, l.jsxs)(
                "div",
                {
                    className: er.h,
                    children: [
                        (0, l.jsx)("div", { className: er.r }),
                        (0, l.jsx)("blockquote", { children: n(e.content, t) }),
                    ],
                },
                t.key,
            ),
    },
    s: { react: (e, n, t) => (0, l.jsx)("s", { children: n(e.content, t) }, t.key) },
    highlight: { react: (e, n, t) => (0, l.jsx)("span", { className: "highlight", children: e.content }, t.key) },
    paragraph: { react: (e, n, t) => (0, l.jsx)("p", { children: n(e.content, t) }, t.key) },
    inlineCode: {
        react: (e, n, t) => (0, l.jsx)("code", { className: "inline", children: (0, _.tj)(e, n, t) }, t.key),
    },
    codeBlock: {
        react: (e, n, t) =>
            (0, p.Dm)(
                e.content,
                (0, l.jsx)(
                    "pre",
                    {
                        children: (0, l.jsxs)("div", {
                            className: er.Hy,
                            children: [
                                M.p5
                                    ? (0, l.jsx)("div", {
                                          className: er.lB,
                                          children: (0, l.jsx)(eu, { text: e.content }),
                                      })
                                    : null,
                                (0, l.jsx)(b.E, {
                                    code: e.content,
                                    lang: e.lang,
                                    className: r()(es.kw, "hljs"),
                                    highlightedClassName: ei.H,
                                }),
                            ],
                        }),
                    },
                    t.key,
                ),
                { key: t.key, channelId: t.channelId, messageId: t.messageId },
            ),
    },
    text: {
        react: (e, n, t) =>
            "string" == typeof e.content
                ? (0, l.jsx)("span", { children: e.content }, t.key)
                : (0, l.jsx)("span", { children: n(e.content, t) }, t.key),
    },
    spoiler: {
        react: (e, n, t) =>
            (0, l.jsx)(
                N.Ay,
                {
                    type: N.Ay.Types.TEXT,
                    inline: t.formatInline,
                    renderTextElement: (e, n) =>
                        null == e || e.type !== m.A || n ? e : a.cloneElement(e, { tabIndex: -1 }),
                    children: () => n(e.content, t),
                },
                t.key,
            ),
    },
    soundboard: {
        react: (e, n, t) =>
            (0, l.jsx)(v.Ay, {
                channelId: e.channelId,
                messageId: e.messageId,
                soundId: e.soundId,
                jumbo: e.jumboable,
                messageSounds: t.soundboardSounds,
            }),
    },
    staticRouteLink: {
        react: (e, n, t) =>
            (0, _.dq)(e.id)
                ? (0, l.jsxs)(
                      f.A,
                      {
                          role: "link",
                          onClick: function () {
                              (0, T.i)(e.guildId, e.id, e.itemId);
                          },
                          className: "channelMention",
                          iconType: e.id,
                          children: [
                              n(e.mainContent, t),
                              null != e.itemContent ? (0, l.jsx)(A.A, {}) : null,
                              null != e.itemContent ? n(e.itemContent, t) : null,
                          ],
                      },
                      t.key,
                  )
                : null,
    },
    timestamp: { react: (e, n, t) => (0, l.jsx)(w.A, { node: e }, t.key) },
    list: {
        react: (e, n, t) => {
            let a = e.ordered ? "ol" : "ul",
                i = null == e.start ? void 0 : (e.start + (e.items.length - 1)).toString().length;
            return (0, s.reactElement)(a, `${t.key}`, {
                start: e.start,
                className: t.formatInline ? er.tZ : null,
                style: { "--totalCharacters": i, "--olCounterStart": null == e.start ? void 0 : e.start - 1 },
                children: e.items.map((e, a) => {
                    let i = (0, s.reactElement)("span", `${t.key}-${a}-innerSpan`, { children: n(e, t) });
                    return (0, s.reactElement)("li", `${t.key}-${a}` + a, {
                        children: [i, (0, l.jsx)(u.A, { children: "," }, "screen-reader-pause")],
                    });
                }),
            });
        },
    },
    heading: {
        react: (e, n, t) => {
            let a = (0, s.reactElement)("span", `${t.key}-innerSpan`, { children: n(e.content, t) });
            return (0, s.reactElement)("h" + e.level, t?.key != null ? `${t.key}` : null, {
                children: [a, (0, l.jsx)(u.A, { children: "," }, "screen-reader-pause")],
                className: t.formatInline ? er.tZ : null,
            });
        },
    },
    guild: {
        react: (e, n, t) => {
            let a = S.A.getGuild(e.guildId);
            return (0, l.jsx)(j.A, { guild: a, children: (0, _.tj)(e, n, t) }, t.key);
        },
    },
    channel: { react: (e, n, t) => (0, l.jsx)(g.A, { iconType: e.iconType, children: (0, _.tj)(e, n, t) }, t.key) },
    message: { react: (e, n, t) => (0, l.jsx)(C, {}, t.key) },
    subtext: {
        react: (e, n, t) => {
            let l = (0, s.reactElement)("span", `${t.key}-innerSpan`, { children: n(e.content, t) });
            return (0, s.reactElement)("small", t?.key != null ? `${t.key}` : null, {
                children: l,
                className: t.formatInline ? er.tZ : null,
            });
        },
    },
    silentPrefix: {
        react: (e, n, t) =>
            "string" == typeof e.content
                ? (0, l.jsx)("span", { children: e.content }, t.key)
                : (0, l.jsx)("span", { children: n(e.content, t) }, t.key),
    },
};
function eh(e) {
    let { shouldStopPropagation: n } = e;
    function i(e) {
        return !0 === n ? ed(e) : e;
    }
    return {
        ...em,
        link: (0, ea.A)(e),
        devLink: {
            match: (e, n) => (n.allowLinks && n.allowDevLinks ? Q.exec(e) : null),
            parse: (e, n) => ({ target: e, type: "devLink" }),
            react: (e, n, t) => {
                let i = e.target[0];
                return (0, z.h4)(i)
                    ? (0, l.jsxs)(
                          a.Fragment,
                          { children: [(0, l.jsx)("span", { children: i }), (0, l.jsx)(K.default, { url: i }, i)] },
                          t.key,
                      )
                    : (0, q.W0)(i)
                      ? (0, l.jsxs)(
                            a.Fragment,
                            {
                                children: [
                                    (0, l.jsx)("span", { children: i }),
                                    (0, l.jsx)(X.ExperimentEmbed, { url: i }),
                                ],
                            },
                            t.key,
                        )
                      : (0, W.i)(i)
                        ? (0, l.jsx)(
                              a.Fragment,
                              {
                                  children: (0, l.jsxs)(a.Suspense, {
                                      fallback: null,
                                      children: [(0, l.jsx)("span", { children: i }), (0, l.jsx)(Y, { url: i })],
                                  }),
                              },
                              t.key,
                          )
                        : (0, Z.my)(i)
                          ? (0, l.jsx)(
                                a.Fragment,
                                {
                                    children: (0, l.jsxs)(a.Suspense, {
                                        fallback: null,
                                        children: [(0, l.jsx)("span", { children: i }), (0, l.jsx)(J, { url: i })],
                                    }),
                                },
                                t.key,
                            )
                          : (0, l.jsx)("span", { children: i }, t.key);
            },
            order: 6,
        },
        emoji: i(
            (function (e) {
                let { emojiTooltipPosition: n = "top", enableEmojiClick: t = !0, emojiFocusable: a = !0 } = e;
                return {
                    react(e, i, r) {
                        let { key: s, channelId: o, messageId: c } = r;
                        return e.src
                            ? (0, l.jsx)(
                                  E.H,
                                  {
                                      node: e,
                                      tooltipPosition: n,
                                      enableClick: t,
                                      focusable: a,
                                      channelId: o,
                                      messageId: c,
                                  },
                                  s,
                              )
                            : (0, l.jsx)("span", { children: e.surrogate }, s);
                    },
                };
            })(e),
        ),
        customEmoji: i(
            (function (e) {
                let { emojiTooltipPosition: n = "top", enableEmojiClick: t = !0, emojiFocusable: a = !0 } = e;
                return {
                    react(e, i, r) {
                        let { key: s, guildId: o, channelId: c, messageId: d } = r,
                            u = x.Ay.getDisambiguatedEmojiContext(o).getById(e.emojiId);
                        if (null != u) {
                            let n = u.require_colons;
                            e = { ...e, name: n ? `:${u.name}:` : u.name };
                        }
                        return (0, l.jsx)(
                            E.X,
                            { node: e, tooltipPosition: n, enableClick: t, focusable: a, channelId: c, messageId: d },
                            s,
                        );
                    },
                };
            })(e),
        ),
        channelMention: (0, B.A)(e),
        commandMention: (0, V.Ay)(e),
        attachmentLink: {
            react(n, a, i) {
                let s = i.noStyleAndInteraction
                        ? void 0
                        : async (t) => {
                              let l = await U.AN(n.attachmentUrl);
                              (e.shouldStopPropagation && t?.stopPropagation(),
                                  R.A.trackLinkClicked(l),
                                  e.shouldCloseDefaultModals && (0, L.s7)(),
                                  (0, D.A)(l));
                          },
                    o = i.noStyleAndInteraction
                        ? G.tEg
                        : (e) => {
                              (0, P.L3)(e, async () => {
                                  let { default: e } = await t.e(762529).then(t.bind(t, 740024));
                                  return (t) =>
                                      (0, l.jsx)(e, {
                                          ...t,
                                          attachmentUrl: n.attachmentUrl,
                                          attachmentName: n.attachmentName,
                                      });
                              });
                          };
                return (0, l.jsxs)(
                    f.A,
                    {
                        role: "link",
                        href: n.attachmentUrl,
                        onClick: s,
                        onContextMenu: o,
                        className: "attachmentLink",
                        children: [
                            (0, l.jsx)(O.AttachmentIcon, {
                                size: "xs",
                                className: r()($.Kk, H.K),
                                color: "currentColor",
                            }),
                            (0, _.tj)(n, a, i),
                        ],
                    },
                    i.key,
                );
            },
        },
        soundboard: i(em.soundboard),
        gameMention: {
            react(e, n, t) {
                let { gameId: a } = e;
                return (0, l.jsx)(en.A, { gameId: a, authorId: t.authorId }, t.key);
            },
        },
    };
}
