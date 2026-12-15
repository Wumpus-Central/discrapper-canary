t.d(n, { A: () => e0, N: () => eY });
var l = t(477900),
    r = t(582128),
    i = t(596055),
    a = t(752517),
    u = t(292442),
    s = t(855986),
    o = t(834730),
    c = t(791606),
    d = t(856383),
    h = t(571293),
    f = t(78377),
    m = t(954403),
    p = t(503698),
    x = t.n(p),
    v = t(939249),
    g = t(933832),
    j = t(624479),
    y = t(304072),
    I = t(854442),
    A = t(143145),
    k = t(441136),
    C = t(957565),
    b = t(165648),
    w = t(969490);
function S(e) {
    let { text: n } = e,
        [t, r] = (0, y.A)(!1, 2e3);
    return (0, l.jsx)(v.D, {
        onClick: function () {
            (0, C.C)(
                n,
                () => r(!0),
                () => r(!1),
            );
        },
        children: t
            ? (0, l.jsx)(g.CheckmarkLargeIcon, { size: "xs", color: "currentColor" })
            : (0, l.jsx)(j.CopyIcon, { size: "xs", color: "currentColor" }),
    });
}
var N = t(121681),
    M = t(7584),
    P = t(930101),
    E = t(690521);
t(307731);
let L = r.createContext(!1);
function z(e) {
    let { value: n, jumboable: t } = e,
        r = E.Ay.getURL(n),
        i = M.Ay.convertSurrogateToName(n),
        a = (0, f.p)();
    return (0, l.jsx)(P.H, {
        node: { name: i, src: r, jumboable: t },
        channelId: a?.channelId,
        messageId: a?.messageId,
    });
}
function $(e) {
    let { value: n, jumboable: t } = e,
        r = (0, f.p)(),
        i = r?.guildId,
        a = (0, s.bG)([N.Ay], () => N.Ay.getDisambiguatedEmojiContext(i).getById(String(n.id)), [i, n.id]),
        u = a?.name ?? n.name;
    return (
        null != a && a.require_colons && (u = `:${a.name}:`),
        (0, l.jsx)(P.X, {
            node: { name: u, animated: n.animated, emojiId: String(n.id), jumboable: t },
            channelId: r?.channelId,
            messageId: r?.messageId,
        })
    );
}
function F() {
    return (0, f.p)()?.formatInline === !0 ? b.tZ : void 0;
}
var G = t(588975),
    T = t(442433),
    H = t(9578),
    q = t(975807),
    J = t(380610),
    _ = t(235393),
    D = t(258072),
    W = t(694403),
    B = t(332173),
    Q = t(679164),
    R = t(734057),
    K = t(421682),
    V = t(376943);
function X(e) {
    let n = V.En.exec(e);
    if (null != n) {
        let [, e, t, l, r] = n;
        return { guildId: e, channelId: l, messageId: r, parentChannelId: t, conversationId: void 0 };
    }
    let t = V.BM.exec(e);
    if (null == t) return null;
    let [, l, r, i, a] = t;
    return null == r || /\D/.test(r) || (null != i && /\D/.test(i))
        ? null
        : { guildId: l, channelId: r, messageId: i, parentChannelId: void 0, conversationId: (0, V.te)(a) };
}
var Z = t(333421),
    U = t(100392),
    Y = t(836156);
let O = /^dev:\/\//i,
    ee = r.lazy(() => Promise.resolve().then(t.bind(t, 355435))),
    en = r.lazy(async () => {
        let { ExperimentEmbed: e } = await Promise.resolve().then(t.bind(t, 950980));
        return { default: e };
    }),
    et = r.lazy(async () => {
        let { PlaygroundEmbed: e } = await Promise.all([
            t.e(503634),
            t.e(761764),
            t.e(60800),
            t.e(218126),
            t.e(467696),
        ]).then(t.bind(t, 881267));
        return { default: e };
    }),
    el = r.lazy(async () => {
        let { DevToolsLinkEmbed: e } = await Promise.all([t.e(378100), t.e(561065), t.e(886456), t.e(278078)]).then(
            t.bind(t, 909261),
        );
        return { default: e };
    });
function er(e) {
    let { url: n } = e,
        t =
            (0, J.vS)(n) || (0, J.h4)(n)
                ? (0, l.jsx)(ee, { url: n })
                : (0, U.W0)(n)
                  ? (0, l.jsx)(en, { url: n })
                  : (0, Y.i)(n)
                    ? (0, l.jsx)(et, { url: n })
                    : (0, Z.my)(n)
                      ? (0, l.jsx)(el, { url: n })
                      : null;
    return null == t ? null : (0, l.jsx)(r.Suspense, { fallback: null, children: t });
}
var ei = t(192308),
    ea = t(47167),
    eu = t(499211),
    es = t(987877),
    eo = t(78390),
    ec = t(392605),
    ed = t(990474),
    eh = t(232042),
    ef = t(654255),
    em = t(906754),
    ep = t(37632),
    ex = t(665303),
    ev = t(593284),
    eg = t(288539),
    ej = t(753502),
    ey = t(317525),
    eI = t(71393),
    eA = t(994500),
    ek = t(287809),
    eC = t(147036),
    eb = t(403362),
    ew = t(240248);
let eS = { home: "home", browse: "browse", customize: "customize", guide: "guide", linked_roles: "linked-roles" };
t(73510);
var eN = t(146587);
function eM(e) {
    let n,
        { channelId: t, guildId: r, messageId: i, conversationId: a } = e,
        u = (0, eu.A)(t),
        o = (0, s.bG)([eI.A], () => eI.A.getGuild(r), [r]),
        {
            name: c,
            iconType: d,
            isForumPost: h,
            hasAccess: m,
            parentName: p,
            parentIconType: x,
        } = (0, s.cf)(
            [R.A, ek.default, eA.A],
            () => {
                let e = R.A.getChannel(t),
                    n = e?.isForumPost() ? R.A.getChannel(e.parent_id) : void 0;
                return {
                    name: null != e ? (0, ew.EJ)((0, ea.m1)(e, ek.default, eA.A), 32) : void 0,
                    iconType: (0, eC.QG)(e),
                    isForumPost: e?.isForumPost(),
                    hasAccess: null == e || (0, V.nc)(e),
                    parentName: null != n ? (0, ew.EJ)((0, ea.m1)(n, ek.default, eA.A), 32) : void 0,
                    parentIconType: null != n ? (0, eC.QG)(n) : void 0,
                };
            },
            [t],
        ),
        v = (0, f.p)(),
        g = v?.noStyleAndInteraction !== !0,
        j = (0, ex.A)({ channelId: t, messageId: i }),
        y = g && null == i;
    function I(e) {
        let n = R.A.getChannel(t);
        null != n && (0, ej.Ay)(e, n);
    }
    if (null == d) return;
    let A = r === v?.guildId || null == r,
        k = (0, l.jsx)(eh.A, {
            iconType: d,
            children: c ?? (0, l.jsx)("em", { children: eN.intl.string(eN.t.J90oLW) }),
        }),
        C = (0, l.jsx)(eh.A, { iconType: h ? "post" : "message" });
    if (m || u.isSubscriptionGated)
        if (A || null == o || null == c)
            if (null != i) {
                let e = h && null != p && null != x;
                n = (0, l.jsxs)(l.Fragment, {
                    children: [e ? (0, l.jsx)(eh.A, { iconType: x, children: p }) : k, (0, l.jsx)(ep.A, {}), e ? k : C],
                });
            } else n = k;
        else
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(em.A, { guild: o, children: (0, ew.EJ)(o.name, 32) }),
                    (0, l.jsx)(ep.A, {}),
                    null == i || h ? k : C,
                ],
            });
    else n = (0, l.jsx)(eh.A, { iconType: "locked", children: eN.intl.string(eN.t["/YzI63"]) });
    return (0, l.jsx)(B.A, {
        role: "link",
        onClick: g
            ? function (e) {
                  (e?.stopPropagation(), (0, es.o)(r, t, i, a), (0, ei.s7)());
              }
            : void 0,
        onContextMenu: g ? j : void 0,
        onMouseDown: y ? ej.qQ : void 0,
        onClickCapture: y ? I : void 0,
        onAuxClick: y ? I : void 0,
        className: "channelMention",
        children: n,
    });
}
function eP(e) {
    let { id: n } = e,
        t = (0, f.p)();
    return (0, l.jsx)(eg.A, {
        className: "mention",
        userId: n,
        channelId: t?.channelId,
        viewingChannelId: t?.viewingChannelId,
        parsedUserId: n,
        content: `<@${n}>`,
        inlinePreview: t?.noStyleAndInteraction,
    });
}
function eE(e) {
    let { id: n } = e,
        t = (0, f.p)(),
        r = t?.guildId,
        i = (0, s.bG)([ey.A], () => (null != r ? ey.A.getRole(r, n)?.name : null) ?? eN.intl.string(eN.t["YV4F/n"]), [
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
function eL(e) {
    let { id: n } = e,
        t = (0, f.p)();
    return (0, l.jsx)(ef.A, { gameId: n, authorId: t?.authorId });
}
function ez(e) {
    let { roleName: n } = e,
        t = (0, f.p)();
    return (0, l.jsx)(ev.A, {
        roleName: n,
        channelId: t?.channelId,
        guildId: t?.guildId,
        inlinePreview: t?.noStyleAndInteraction,
        children: n,
    });
}
function e$(e) {
    let { route: n, itemId: t } = e,
        r = (0, f.p)(),
        i = r?.guildId,
        a = (0, eo.Q)(n),
        u = (0, s.bG)([ey.A], () => (0, eo.f)(ey.A, n, t, i), [n, t, i]);
    return null == a
        ? null
        : (0, l.jsxs)(B.A, {
              role: "link",
              onClick:
                  r?.noStyleAndInteraction === !0
                      ? void 0
                      : function (e) {
                            (e?.stopPropagation(), (0, ec.i)(i, n, t));
                        },
              className: "channelMention",
              iconType: n,
              children: [a, null != u ? (0, l.jsx)(ep.A, {}) : null, u],
          });
}
function eF(e) {
    let { id: n, name: t } = e,
        i = (0, f.p)(),
        a = r.useMemo(() => {
            let [, ...e] = t.split(" ");
            return `${n}${[...e].map((e) => `\0${e}`).join("")}`;
        }, [n, t]),
        u = r.useMemo(
            () => ({ type: "commandMention", channelId: i?.channelId, commandId: n, commandName: t, commandKey: a }),
            [i?.channelId, a, n, t],
        );
    return (0, l.jsx)(ed.gn, { node: u, children: t });
}
var eG = t(924809);
function eT(e) {
    let { guildId: n, channelId: t, messageId: r, parentChannelId: i, conversationId: a } = e,
        u = (0, s.bG)([R.A], () => (null != i && null == R.A.getChannel(t) ? i : t), [t, i]);
    return (0, l.jsx)(eM, { channelId: u, guildId: n, messageId: r, conversationId: a });
}
function eH(e) {
    let { url: n, name: i, interactive: a } = e,
        u = r.useCallback(async () => {
            let e = await Q.AN(n);
            (_.A.trackLinkClicked(e), (0, q.A)(e));
        }, [n]),
        s = r.useCallback(
            (e) => {
                (0, T.L3)(e, async () => {
                    let { default: e } = await t.e(762529).then(t.bind(t, 740024));
                    return (t) => (0, l.jsx)(e, { ...t, attachmentUrl: n, attachmentName: i });
                });
            },
            [i, n],
        );
    return (0, l.jsxs)(B.A, {
        role: "link",
        href: n,
        onClick: a ? u : void 0,
        onContextMenu: a ? s : void 0,
        className: "attachmentLink",
        children: [(0, l.jsx)(G.AttachmentIcon, { size: "xs", className: eG.Kk, color: "currentColor" }), i],
    });
}
var eq = t(886609),
    eJ = t(678473),
    e_ = t(379418),
    eD = t(152959),
    eW = t(602345);
t(321073);
var eB = t(448767),
    eQ = t(886737);
function eR(e) {
    return "link" === e.type;
}
function eK(e) {
    switch (e.type) {
        case "paragraph":
            return { ...e, value: eV(e.value) };
        case "heading":
            return { ...e, value: { ...e.value, content: eV(e.value.content) } };
        case "subtext":
            return { ...e, value: { content: eV(e.value.content) } };
        case "quote":
            return { ...e, value: e.value.map(eK) };
        case "list":
            return { ...e, value: { ...e.value, items: e.value.items.map((e) => ({ content: e.content.map(eK) })) } };
        default:
            return e;
    }
}
function eV(e) {
    return e.map(eX);
}
function eX(e) {
    switch (e.type) {
        case "link":
            if ((null == e.value.text || 0 === e.value.text.length) && null != X(e.value.url)) return e;
            return { type: "code", value: e.value.url };
        case "emoji":
            return "custom" === e.value.type ? { type: "text", value: (0, eQ.u)(e.value.value.name) } : e;
        case "bold":
        case "italic":
        case "underline":
        case "strikethrough":
            return { ...e, value: eV(e.value) };
        case "spoiler":
            return { ...e, value: { ...e.value, content: eV(e.value.content) } };
        default:
            return e;
    }
}
var eZ = t(254221);
let eU = [];
function eY(e, n) {
    let { enabled: t, syntax: l } = n,
        i = (0, eD.n9)(t);
    return r.useMemo(() => {
        if (!t || !i || null == e) return null;
        try {
            return { ast: (0, a.qg)(e, l) };
        } catch (e) {
            return { error: e };
        }
    }, [t, i, e, l]);
}
let eO = {
    text: function (e) {
        let { node: n } = e;
        return (0, l.jsx)(m.z, { text: n.value });
    },
    paragraph: function (e) {
        let { siblings: n, index: t, children: r } = e,
            i = (0, f.p)()?.formatInline === !0,
            a = t === n.length - 1;
        return i
            ? (0, l.jsxs)(l.Fragment, { children: [r, a ? null : " "] })
            : (0, l.jsxs)("span", { children: [r, a ? null : (0, l.jsx)("br", {})] });
    },
    empty: function () {
        return (0, f.p)()?.formatInline === !0 ? " " : "\n";
    },
    emoji: function (e) {
        let { value: n, type: t } = e,
            i = r.useContext(L);
        switch (t) {
            case "unicode":
                return (0, l.jsx)(z, { value: n, jumboable: i });
            case "custom":
                return (0, l.jsx)($, { value: n, jumboable: i });
        }
    },
    link: function (e) {
        let { text: n, url: t, title: r, children: i } = e,
            a = (0, f.p)(),
            u = a?.noStyleAndInteraction === !0,
            s = null == n || 0 === n.length;
        if (s) {
            let e = X(t);
            if (null != e) return (0, l.jsx)(eT, { ...e });
            let n = (0, D.h)(t);
            if (null != n) return (0, l.jsx)(eH, { url: t, name: n.name, interactive: !u });
        }
        if ((0, J.vS)(t)) return (0, l.jsx)(er, { url: t });
        let o = (0, W.W1)(t),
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
            d = s ? (0, l.jsx)(m.z, { text: c }) : i;
        if (O.test(t))
            return (0, l.jsxs)(l.Fragment, {
                children: [(0, l.jsx)("span", { children: d }), (0, l.jsx)(er, { url: t })],
            });
        let h = r;
        return (s ||
            (h =
                null != r && r.length > 0
                    ? `${r}

(${t})`
                    : t),
        u)
            ? (0, l.jsx)("span", { title: h ?? t, children: d })
            : (0, l.jsx)(H.A, {
                  title: h,
                  href: t,
                  trusted: () => (0, K.m)(o?.target ?? t, null != r && r.length > 0 ? r : c),
                  messageId: a?.messageId,
                  channelId: a?.channelId,
                  children: (0, l.jsx)("span", { children: d }),
              });
    },
    list: function (e) {
        let { type: n, children: t, value: r, items: i } = e,
            a = (0, f.p)()?.formatInline === !0 ? b.tZ : void 0;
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
        return (0, l.jsx)("code", { className: "inline", children: (0, l.jsx)(m.z, { text: n.value }) });
    },
    code_block: function (e) {
        let { language: n, content: t } = e;
        if ((0, f.p)()?.formatInline === !0) {
            let e = t.replace(/^\n+|\n+$/g, "").replaceAll("\n", " ");
            return (
                n?.toLowerCase() === "ansi" && (e = e.replaceAll(A.Q0, "")),
                (0, l.jsx)("code", { className: "inline", children: e })
            );
        }
        return (0, I.Dm)(
            t,
            (0, l.jsx)("pre", {
                children: (0, l.jsxs)("div", {
                    className: b.Hy,
                    children: [
                        C.p5 ? (0, l.jsx)("div", { className: b.lB, children: (0, l.jsx)(S, { text: t }) }) : null,
                        (0, l.jsx)(k.E, { code: t, lang: n, className: x()(w.kw, "hljs") }),
                    ],
                }),
            }),
        );
    },
    quote: function (e) {
        let { children: n } = e;
        return (0, l.jsxs)("div", {
            className: b.h,
            children: [(0, l.jsx)("div", { className: b.r }), (0, l.jsx)("blockquote", { children: n })],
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
                return (0, l.jsx)(eM, { channelId: String(t) });
            case "user":
                return (0, l.jsx)(eP, { id: String(t) });
            case "role":
                return (0, l.jsx)(eE, { id: String(t) });
            case "everyone":
                return (0, l.jsx)(ez, { roleName: "@everyone" });
            case "here":
                return (0, l.jsx)(ez, { roleName: "@here" });
            case "game":
                return (0, l.jsx)(eL, { id: String(t) });
            case "command":
                return (0, l.jsx)(eF, { id: String(t.id), name: t.name });
            case "static":
                return (0, l.jsx)(e$, {
                    route: eS[t.type],
                    itemId: "linked_roles" === t.type && null != t.value ? String(t.value) : void 0,
                });
        }
        (0, eb.xb)(n);
    },
    heading: function (e) {
        let { level: n, children: t } = e,
            r = `h${n}`;
        return (0, l.jsx)(r, { className: F(), children: t });
    },
    subtext: function (e) {
        let { children: n } = e;
        return (0, l.jsx)("small", { className: F(), children: n });
    },
    spoiler: eq.dC,
    timestamp: function (e) {
        let { value: n, style: t } = e,
            r = (0, e_.EH)(String(n), t);
        return null == r ? null : (0, l.jsx)(eJ.A, { node: r });
    },
};
function e0(e) {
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
            return (0, l.jsx)(e1, { content: n, error: t });
        },
        resetKeys: [t],
        children: (0, l.jsx)(e3, {
            content: n,
            parsed: t,
            allowJumboEmoji: r,
            hideSingleLinkContent: i,
            redactRestrictedContent: a,
        }),
    });
}
function e3(e) {
    let { content: n, parsed: t, allowJumboEmoji: u, hideSingleLinkContent: s, redactRestrictedContent: o } = e;
    if (((0, eD.bf)(null == t), null != t && "error" in t)) throw t.error;
    let c = t?.ast ?? eU,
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
                            return 1 !== e.length || "paragraph" !== n.type ? eB.tq : (0, eB.dn)(n.value, eR);
                        })(e);
                    if (t && (0, eB.iz)(r)) return [];
                    let i = (function (e, n) {
                        let t = [],
                            l = !1;
                        for (let r of e) {
                            if ("paragraph" !== r.type) {
                                t.push(r);
                                continue;
                            }
                            let e = r.value.filter((e) => {
                                let t = eR(e) ? e.value.url : null;
                                return null == t || !(0, eB.c_)(t, n);
                            });
                            if (e.length === r.value.length) {
                                t.push(r);
                                continue;
                            }
                            ((l = !0), e.length > 0 && t.push({ type: "paragraph", value: e }));
                        }
                        return l ? t : e;
                    })(e, { onlyLinkContent: r.onlyLinks, stripGameServerShareLinks: !0 });
                    return l ? i.map(eK) : i;
                })(c, { hideSingleLinkContent: s, redactRestrictedContent: o }),
            [c, s, o],
        );
    return (0, l.jsx)(L.Provider, {
        value: d,
        children: (0, l.jsx)(eq.L1, { children: (0, l.jsx)(i.$, { nodes: h, renderers: eO }) }, n),
    });
}
function e1(e) {
    let { content: n, error: t } = e,
        i = (0, s.bG)([h.A], () => h.A.isNoticeVisible());
    return (r.useEffect(() => {
        t instanceof eW.X || d.A.captureException(t);
    }, [t]),
    t instanceof eW.X && i)
        ? (0, l.jsx)("span", { children: n })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("span", { children: n }),
                  (0, l.jsxs)(o.E, {
                      variant: "body-md/normal",
                      color: "text-feedback-critical",
                      className: eZ.g,
                      children: [(0, l.jsx)(c.A, { width: 16, height: 16 }), eN.intl.string(eN.t.dpFK4M)],
                  }),
              ],
          });
}
