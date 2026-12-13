t.d(n, { A: () => eO, N: () => eX });
var l = t(477900),
    r = t(582128),
    i = t(596055),
    a = t(752517),
    u = t(292442),
    s = t(834730),
    o = t(791606),
    c = t(856383),
    d = t(78377),
    h = t(954403),
    f = t(503698),
    m = t.n(f),
    p = t(939249),
    v = t(933832),
    x = t(624479),
    g = t(304072),
    j = t(854442),
    y = t(143145),
    I = t(441136),
    A = t(957565),
    k = t(165648),
    C = t(969490);
function b(e) {
    let { text: n } = e,
        [t, r] = (0, g.A)(!1, 2e3);
    return (0, l.jsx)(p.D, {
        onClick: function () {
            (0, A.C)(
                n,
                () => r(!0),
                () => r(!1),
            );
        },
        children: t
            ? (0, l.jsx)(v.CheckmarkLargeIcon, { size: "xs", color: "currentColor" })
            : (0, l.jsx)(x.CopyIcon, { size: "xs", color: "currentColor" }),
    });
}
var w = t(855986),
    S = t(121681),
    N = t(7584),
    M = t(930101),
    P = t(690521);
t(307731);
let E = r.createContext(!1);
function L(e) {
    let { value: n, jumboable: t } = e,
        r = P.Ay.getURL(n),
        i = N.Ay.convertSurrogateToName(n),
        a = (0, d.p)();
    return (0, l.jsx)(M.H, {
        node: { name: i, src: r, jumboable: t },
        channelId: a?.channelId,
        messageId: a?.messageId,
    });
}
function z(e) {
    let { value: n, jumboable: t } = e,
        r = (0, d.p)(),
        i = r?.guildId,
        a = (0, w.bG)([S.Ay], () => S.Ay.getDisambiguatedEmojiContext(i).getById(String(n.id)), [i, n.id]),
        u = a?.name ?? n.name;
    return (
        null != a && a.require_colons && (u = `:${a.name}:`),
        (0, l.jsx)(M.X, {
            node: { name: u, animated: n.animated, emojiId: String(n.id), jumboable: t },
            channelId: r?.channelId,
            messageId: r?.messageId,
        })
    );
}
function $() {
    return (0, d.p)()?.formatInline === !0 ? k.tZ : void 0;
}
var F = t(588975),
    G = t(442433),
    T = t(9578),
    H = t(975807),
    q = t(380610),
    J = t(235393),
    _ = t(258072),
    D = t(694403),
    W = t(332173),
    B = t(679164),
    Q = t(734057),
    R = t(421682),
    K = t(376943);
function Z(e) {
    let n = K.En.exec(e);
    if (null != n) {
        let [, e, t, l, r] = n;
        return { guildId: e, channelId: l, messageId: r, parentChannelId: t, conversationId: void 0 };
    }
    let t = K.BM.exec(e);
    if (null == t) return null;
    let [, l, r, i, a] = t;
    return null == r || /\D/.test(r) || (null != i && /\D/.test(i))
        ? null
        : { guildId: l, channelId: r, messageId: i, parentChannelId: void 0, conversationId: (0, K.te)(a) };
}
var U = t(333421),
    V = t(100392),
    X = t(836156);
let Y = /^dev:\/\//i,
    O = r.lazy(() => Promise.resolve().then(t.bind(t, 355435))),
    ee = r.lazy(async () => {
        let { ExperimentEmbed: e } = await Promise.resolve().then(t.bind(t, 950980));
        return { default: e };
    }),
    en = r.lazy(async () => {
        let { PlaygroundEmbed: e } = await Promise.all([
            t.e(503634),
            t.e(761764),
            t.e(60800),
            t.e(218126),
            t.e(467696),
        ]).then(t.bind(t, 881267));
        return { default: e };
    }),
    et = r.lazy(async () => {
        let { DevToolsLinkEmbed: e } = await Promise.all([t.e(378100), t.e(561065), t.e(886456), t.e(278078)]).then(
            t.bind(t, 909261),
        );
        return { default: e };
    });
function el(e) {
    let { url: n } = e,
        t =
            (0, q.vS)(n) || (0, q.h4)(n)
                ? (0, l.jsx)(O, { url: n })
                : (0, V.W0)(n)
                  ? (0, l.jsx)(ee, { url: n })
                  : (0, X.i)(n)
                    ? (0, l.jsx)(en, { url: n })
                    : (0, U.my)(n)
                      ? (0, l.jsx)(et, { url: n })
                      : null;
    return null == t ? null : (0, l.jsx)(r.Suspense, { fallback: null, children: t });
}
var er = t(192308),
    ei = t(47167),
    ea = t(499211),
    eu = t(987877),
    es = t(78390),
    eo = t(392605),
    ec = t(990474),
    ed = t(232042),
    eh = t(654255),
    ef = t(906754),
    em = t(37632),
    ep = t(665303),
    ev = t(593284),
    ex = t(288539),
    eg = t(753502),
    ej = t(317525),
    ey = t(71393),
    eI = t(994500),
    eA = t(287809),
    ek = t(147036),
    eC = t(403362),
    eb = t(240248);
let ew = { home: "home", browse: "browse", customize: "customize", guide: "guide", linked_roles: "linked-roles" };
t(73510);
var eS = t(146587);
function eN(e) {
    let n,
        { channelId: t, guildId: r, messageId: i, conversationId: a } = e,
        u = (0, ea.A)(t),
        s = (0, w.bG)([ey.A], () => ey.A.getGuild(r), [r]),
        {
            name: o,
            iconType: c,
            isForumPost: h,
            hasAccess: f,
            parentName: m,
            parentIconType: p,
        } = (0, w.cf)(
            [Q.A, eA.default, eI.A],
            () => {
                let e = Q.A.getChannel(t),
                    n = e?.isForumPost() ? Q.A.getChannel(e.parent_id) : void 0;
                return {
                    name: null != e ? (0, eb.EJ)((0, ei.m1)(e, eA.default, eI.A), 32) : void 0,
                    iconType: (0, ek.QG)(e),
                    isForumPost: e?.isForumPost(),
                    hasAccess: null == e || (0, K.nc)(e),
                    parentName: null != n ? (0, eb.EJ)((0, ei.m1)(n, eA.default, eI.A), 32) : void 0,
                    parentIconType: null != n ? (0, ek.QG)(n) : void 0,
                };
            },
            [t],
        ),
        v = (0, d.p)(),
        x = v?.noStyleAndInteraction !== !0,
        g = (0, ep.A)({ channelId: t, messageId: i }),
        j = x && null == i;
    function y(e) {
        let n = Q.A.getChannel(t);
        null != n && (0, eg.Ay)(e, n);
    }
    if (null == c) return;
    let I = r === v?.guildId || null == r,
        A = (0, l.jsx)(ed.A, {
            iconType: c,
            children: o ?? (0, l.jsx)("em", { children: eS.intl.string(eS.t.J90oLW) }),
        }),
        k = (0, l.jsx)(ed.A, { iconType: h ? "post" : "message" });
    if (f || u.isSubscriptionGated)
        if (I || null == s || null == o)
            if (null != i) {
                let e = h && null != m && null != p;
                n = (0, l.jsxs)(l.Fragment, {
                    children: [e ? (0, l.jsx)(ed.A, { iconType: p, children: m }) : A, (0, l.jsx)(em.A, {}), e ? A : k],
                });
            } else n = A;
        else
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(ef.A, { guild: s, children: (0, eb.EJ)(s.name, 32) }),
                    (0, l.jsx)(em.A, {}),
                    null == i || h ? A : k,
                ],
            });
    else n = (0, l.jsx)(ed.A, { iconType: "locked", children: eS.intl.string(eS.t["/YzI63"]) });
    return (0, l.jsx)(W.A, {
        role: "link",
        onClick: x
            ? function (e) {
                  (e?.stopPropagation(), (0, eu.o)(r, t, i, a), (0, er.s7)());
              }
            : void 0,
        onContextMenu: x ? g : void 0,
        onMouseDown: j ? eg.qQ : void 0,
        onClickCapture: j ? y : void 0,
        onAuxClick: j ? y : void 0,
        className: "channelMention",
        children: n,
    });
}
function eM(e) {
    let { id: n } = e,
        t = (0, d.p)();
    return (0, l.jsx)(ex.A, {
        className: "mention",
        userId: n,
        channelId: t?.channelId,
        viewingChannelId: t?.viewingChannelId,
        parsedUserId: n,
        content: `<@${n}>`,
        inlinePreview: t?.noStyleAndInteraction,
    });
}
function eP(e) {
    let { id: n } = e,
        t = (0, d.p)(),
        r = t?.guildId,
        i = (0, w.bG)([ej.A], () => (null != r ? ej.A.getRole(r, n)?.name : null) ?? eS.intl.string(eS.t["YV4F/n"]), [
            r,
            n,
        ]);
    return (0, l.jsx)(ev.A, {
        roleId: n,
        channelId: t?.channelId,
        guildId: t?.guildId,
        inlinePreview: t?.noStyleAndInteraction,
        children: `@${i}`,
    });
}
function eE(e) {
    let { id: n } = e,
        t = (0, d.p)();
    return (0, l.jsx)(eh.A, { gameId: n, authorId: t?.authorId });
}
function eL(e) {
    let { roleName: n } = e,
        t = (0, d.p)();
    return (0, l.jsx)(ev.A, {
        roleName: n,
        channelId: t?.channelId,
        guildId: t?.guildId,
        inlinePreview: t?.noStyleAndInteraction,
        children: n,
    });
}
function ez(e) {
    let { route: n, itemId: t } = e,
        r = (0, d.p)(),
        i = r?.guildId,
        a = (0, es.Q)(n),
        u = (0, w.bG)([ej.A], () => (0, es.f)(ej.A, n, t, i), [n, t, i]);
    return null == a
        ? null
        : (0, l.jsxs)(W.A, {
              role: "link",
              onClick:
                  r?.noStyleAndInteraction === !0
                      ? void 0
                      : function (e) {
                            (e?.stopPropagation(), (0, eo.i)(i, n, t));
                        },
              className: "channelMention",
              iconType: n,
              children: [a, null != u ? (0, l.jsx)(em.A, {}) : null, u],
          });
}
function e$(e) {
    let { id: n, name: t } = e,
        i = (0, d.p)(),
        a = r.useMemo(() => {
            let [, ...e] = t.split(" ");
            return `${n}${[...e].map((e) => `\0${e}`).join("")}`;
        }, [n, t]),
        u = r.useMemo(
            () => ({ type: "commandMention", channelId: i?.channelId, commandId: n, commandName: t, commandKey: a }),
            [i?.channelId, a, n, t],
        );
    return (0, l.jsx)(ec.gn, { node: u, children: t });
}
var eF = t(924809);
function eG(e) {
    let { guildId: n, channelId: t, messageId: r, parentChannelId: i, conversationId: a } = e,
        u = (0, w.bG)([Q.A], () => (null != i && null == Q.A.getChannel(t) ? i : t), [t, i]);
    return (0, l.jsx)(eN, { channelId: u, guildId: n, messageId: r, conversationId: a });
}
function eT(e) {
    let { url: n, name: i, interactive: a } = e,
        u = r.useCallback(async () => {
            let e = await B.AN(n);
            (J.A.trackLinkClicked(e), (0, H.A)(e));
        }, [n]),
        s = r.useCallback(
            (e) => {
                (0, G.L3)(e, async () => {
                    let { default: e } = await t.e(762529).then(t.bind(t, 740024));
                    return (t) => (0, l.jsx)(e, { ...t, attachmentUrl: n, attachmentName: i });
                });
            },
            [i, n],
        );
    return (0, l.jsxs)(W.A, {
        role: "link",
        href: n,
        onClick: a ? u : void 0,
        onContextMenu: a ? s : void 0,
        className: "attachmentLink",
        children: [(0, l.jsx)(F.AttachmentIcon, { size: "xs", className: eF.Kk, color: "currentColor" }), i],
    });
}
var eH = t(886609),
    eq = t(678473),
    eJ = t(379418),
    e_ = t(152959),
    eD = t(602345);
t(321073);
var eW = t(448767),
    eB = t(886737);
function eQ(e) {
    return "link" === e.type;
}
function eR(e) {
    switch (e.type) {
        case "paragraph":
            return { ...e, value: eK(e.value) };
        case "heading":
            return { ...e, value: { ...e.value, content: eK(e.value.content) } };
        case "subtext":
            return { ...e, value: { content: eK(e.value.content) } };
        case "quote":
            return { ...e, value: e.value.map(eR) };
        case "list":
            return { ...e, value: { ...e.value, items: e.value.items.map((e) => ({ content: e.content.map(eR) })) } };
        default:
            return e;
    }
}
function eK(e) {
    return e.map(eZ);
}
function eZ(e) {
    switch (e.type) {
        case "link":
            if ((null == e.value.text || 0 === e.value.text.length) && null != Z(e.value.url)) return e;
            return { type: "code", value: e.value.url };
        case "emoji":
            return "custom" === e.value.type ? { type: "text", value: (0, eB.u)(e.value.value.name) } : e;
        case "bold":
        case "italic":
        case "underline":
        case "strikethrough":
            return { ...e, value: eK(e.value) };
        case "spoiler":
            return { ...e, value: { ...e.value, content: eK(e.value.content) } };
        default:
            return e;
    }
}
var eU = t(254221);
let eV = [];
function eX(e, n) {
    let { enabled: t, syntax: l } = n,
        i = (0, e_.n9)(t);
    return r.useMemo(() => {
        if (!t || !i || null == e) return null;
        try {
            return { ast: (0, a.qg)(e, l) };
        } catch (e) {
            return { error: e };
        }
    }, [t, i, e, l]);
}
let eY = {
    text: function (e) {
        let { node: n } = e;
        return (0, l.jsx)(h.z, { text: n.value });
    },
    paragraph: function (e) {
        let { siblings: n, index: t, children: r } = e,
            i = (0, d.p)()?.formatInline === !0,
            a = t === n.length - 1;
        return i
            ? (0, l.jsxs)(l.Fragment, { children: [r, a ? null : " "] })
            : (0, l.jsxs)("span", { children: [r, a ? null : (0, l.jsx)("br", {})] });
    },
    empty: function () {
        return (0, d.p)()?.formatInline === !0 ? " " : "\n";
    },
    emoji: function (e) {
        let { value: n, type: t } = e,
            i = r.useContext(E);
        switch (t) {
            case "unicode":
                return (0, l.jsx)(L, { value: n, jumboable: i });
            case "custom":
                return (0, l.jsx)(z, { value: n, jumboable: i });
        }
    },
    link: function (e) {
        let { text: n, url: t, title: r, children: i } = e,
            a = (0, d.p)(),
            u = a?.noStyleAndInteraction === !0,
            s = null == n || 0 === n.length;
        if (s) {
            let e = Z(t);
            if (null != e) return (0, l.jsx)(eG, { ...e });
            let n = (0, _.h)(t);
            if (null != n) return (0, l.jsx)(eT, { url: t, name: n.name, interactive: !u });
        }
        if ((0, q.vS)(t)) return (0, l.jsx)(el, { url: t });
        let o = (0, D.W1)(t),
            c = s
                ? (o?.displayTarget ?? t)
                : (function e(n) {
                      return n
                          .map((n) => {
                              switch (n.type) {
                                  case "text":
                                  case "code":
                                      return n.value;
                                  case "bold":
                                  case "italic":
                                  case "underline":
                                  case "strikethrough":
                                      return e(n.value);
                                  case "spoiler":
                                      return e(n.value.content);
                                  default:
                                      return "";
                              }
                          })
                          .join("");
                  })(n),
            f = s ? (0, l.jsx)(h.z, { text: c }) : i;
        if (Y.test(t))
            return (0, l.jsxs)(l.Fragment, {
                children: [(0, l.jsx)("span", { children: f }), (0, l.jsx)(el, { url: t })],
            });
        let m = r;
        return (s ||
            (m =
                null != r && r.length > 0
                    ? `${r}

(${t})`
                    : t),
        u)
            ? (0, l.jsx)("span", { title: m ?? t, children: f })
            : (0, l.jsx)(T.A, {
                  title: m,
                  href: t,
                  trusted: () => (0, R.m)(o?.target ?? t, null != r && r.length > 0 ? r : c),
                  messageId: a?.messageId,
                  channelId: a?.channelId,
                  children: (0, l.jsx)("span", { children: f }),
              });
    },
    list: function (e) {
        let { type: n, children: t, value: r, items: i } = e,
            a = (0, d.p)()?.formatInline === !0 ? k.tZ : void 0;
        switch (n) {
            case "ordered":
                let u = (r + i.length - 1).toString().length;
                return (0, l.jsx)("ol", {
                    start: r,
                    className: a,
                    style: { "--totalCharacters": u, "--olCounterStart": r - 1 },
                    children: t,
                });
            case "unordered":
                return (0, l.jsx)("ul", { className: a, children: t });
        }
    },
    listItem: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("li", { children: n });
    },
    code: function (e) {
        let { node: n } = e;
        return (0, l.jsx)("code", { className: "inline", children: (0, l.jsx)(h.z, { text: n.value }) });
    },
    code_block: function (e) {
        let { language: n, content: t } = e;
        if ((0, d.p)()?.formatInline === !0) {
            let e = t.replace(/^\n+|\n+$/g, "").replaceAll("\n", " ");
            return (
                n?.toLowerCase() === "ansi" && (e = e.replaceAll(y.Q0, "")),
                (0, l.jsx)("code", { className: "inline", children: e })
            );
        }
        return (0, j.Dm)(
            t,
            (0, l.jsx)("pre", {
                children: (0, l.jsxs)("div", {
                    className: k.Hy,
                    children: [
                        A.p5 ? (0, l.jsx)("div", { className: k.lB, children: (0, l.jsx)(b, { text: t }) }) : null,
                        (0, l.jsx)(I.E, { code: t, lang: n, className: m()(C.kw, "hljs") }),
                    ],
                }),
            }),
        );
    },
    quote: function (e) {
        let { children: n } = e;
        return (0, l.jsxs)("div", {
            className: k.h,
            children: [(0, l.jsx)("div", { className: k.r }), (0, l.jsx)("blockquote", { children: n })],
        });
    },
    bold: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("strong", { children: n });
    },
    italic: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("em", { children: n });
    },
    underline: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("u", { children: n });
    },
    strikethrough: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("s", { children: n });
    },
    mention: function (e) {
        let { type: n, value: t } = e;
        switch (n) {
            case "channel":
                return (0, l.jsx)(eN, { channelId: String(t) });
            case "user":
                return (0, l.jsx)(eM, { id: String(t) });
            case "role":
                return (0, l.jsx)(eP, { id: String(t) });
            case "everyone":
                return (0, l.jsx)(eL, { roleName: "@everyone" });
            case "here":
                return (0, l.jsx)(eL, { roleName: "@here" });
            case "game":
                return (0, l.jsx)(eE, { id: String(t) });
            case "command":
                return (0, l.jsx)(e$, { id: String(t.id), name: t.name });
            case "static":
                return (0, l.jsx)(ez, {
                    route: ew[t.type],
                    itemId: "linked_roles" === t.type && null != t.value ? String(t.value) : void 0,
                });
        }
        (0, eC.xb)(n);
    },
    heading: function (e) {
        let { level: n, children: t } = e,
            r = `h${n}`;
        return (0, l.jsx)(r, { className: $(), children: t });
    },
    subtext: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("small", { className: $(), children: n });
    },
    spoiler: eH.dC,
    timestamp: function (e) {
        let { value: n, style: t } = e,
            r = (0, eJ.EH)(String(n), t);
        return null == r ? null : (0, l.jsx)(eq.A, { node: r });
    },
};
function eO(e) {
    let {
        content: n,
        parsed: t,
        allowJumboEmoji: r = !0,
        hideSingleLinkContent: i = !1,
        redactRestrictedContent: a = !1,
    } = e;
    return (0, l.jsx)(u.tH, {
        fallbackRender: (e) => {
            let { error: t } = e;
            return (0, l.jsx)(e3, { content: n, error: t });
        },
        resetKeys: [t],
        children: (0, l.jsx)(e0, {
            content: n,
            parsed: t,
            allowJumboEmoji: r,
            hideSingleLinkContent: i,
            redactRestrictedContent: a,
        }),
    });
}
function e0(e) {
    let { content: n, parsed: t, allowJumboEmoji: u, hideSingleLinkContent: s, redactRestrictedContent: o } = e;
    if (((0, e_.bf)(null == t), null != t && "error" in t)) throw t.error;
    let c = t?.ast ?? eV,
        d = r.useMemo(
            () =>
                u &&
                (function (e) {
                    let n = 0;
                    for (let t of (0, a.tJ)(e))
                        switch (t.type) {
                            case "emoji":
                                n += 1;
                                break;
                            case "paragraph":
                            case "empty":
                                break;
                            case "text":
                                if ("" !== t.value.trim()) return !1;
                                break;
                            default:
                                return !1;
                        }
                    return n <= 30;
                })(c),
            [u, c],
        ),
        h = r.useMemo(
            () =>
                (function (e, n) {
                    let { hideSingleLinkContent: t, redactRestrictedContent: l = !1 } = n,
                        r = (function (e) {
                            let [n] = e;
                            return 1 !== e.length || "paragraph" !== n.type ? eW.tq : (0, eW.dn)(n.value, eQ);
                        })(e);
                    if (t && (0, eW.iz)(r)) return [];
                    let i = (function (e, n) {
                        let t = [],
                            l = !1;
                        for (let r of e) {
                            if ("paragraph" !== r.type) {
                                t.push(r);
                                continue;
                            }
                            let e = r.value.filter((e) => {
                                let t = eQ(e) ? e.value.url : null;
                                return null == t || !(0, eW.c_)(t, n);
                            });
                            if (e.length === r.value.length) {
                                t.push(r);
                                continue;
                            }
                            ((l = !0), e.length > 0 && t.push({ type: "paragraph", value: e }));
                        }
                        return l ? t : e;
                    })(e, { onlyLinkContent: r.onlyLinks, stripGameServerShareLinks: !0 });
                    return l ? i.map(eR) : i;
                })(c, { hideSingleLinkContent: s, redactRestrictedContent: o }),
            [c, s, o],
        );
    return (0, l.jsx)(E.Provider, {
        value: d,
        children: (0, l.jsx)(eH.L1, { children: (0, l.jsx)(i.$, { nodes: h, renderers: eY }) }, n),
    });
}
function e3(e) {
    let { content: n, error: t } = e;
    return (
        r.useEffect(() => {
            t instanceof eD.X || c.A.captureException(t);
        }, [t]),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)("span", { children: n }),
                (0, l.jsxs)(s.E, {
                    variant: "body-md/normal",
                    color: "text-feedback-critical",
                    className: eU.g,
                    children: [(0, l.jsx)(o.A, { width: 16, height: 16 }), eS.intl.string(eS.t.dpFK4M)],
                }),
            ],
        })
    );
}
