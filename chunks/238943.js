n.d(t, { A: () => es });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(632760),
    o = n(855986),
    u = n(866665),
    c = n(778712),
    d = n(545442),
    h = n(265872),
    f = n(565645),
    m = n(730134),
    p = n(775602),
    g = n(47167),
    x = n(442247),
    S = n(454908),
    E = n(545868),
    y = n(376943),
    A = n(465365),
    C = n(78390),
    I = n(678473),
    b = n(654255),
    v = n(332173),
    N = n(37632),
    k = n(665303),
    T = n(650620),
    j = n(31797),
    _ = n(593284),
    R = n(967144);
n(209932);
var O = n(342296),
    P = n(734057),
    w = n(317525),
    L = n(994500),
    D = n(351906),
    M = n(287809),
    U = n(147036),
    V = n(562153),
    W = n(427262),
    F = n(650583),
    B = n(146587),
    G = n(307126);
function K(e) {
    let { emoji: t } = e;
    return (0, l.jsx)(u.m, {
        text: t.name,
        delay: 750,
        position: "top",
        children: (0, l.jsx)(f.A, { src: t.src, emojiName: t.name, animated: !1, surrogate: t.surrogate }),
    });
}
function H(e) {
    let { emoji: t } = e;
    return (0, l.jsx)(u.m, {
        text: t.name,
        delay: 750,
        position: "top",
        children: (0, l.jsx)(f.A, { emojiId: t.emojiId, emojiName: t.name, animated: t.animated }),
    });
}
function z(e) {
    let { text: t } = e;
    return (0, l.jsx)(v.A, { children: t });
}
function q(e) {
    (e.key === F.dh.ENTER || e.key === F.dh.SPACE) && e.stopPropagation();
}
function Q(e) {
    let { id: t, name: n, targetRef: i, popoutProps: r, onContextMenu: s } = e;
    return (0, l.jsx)(v.A, {
        ref: i,
        ...r,
        onContextMenu: s,
        onKeyDown: (e) => {
            (r?.onKeyDown(e), q(e));
        },
        children: null == n ? `<@${t}>` : `@${n}`,
    });
}
function $(e) {
    let { id: t, guildId: n, channelId: r } = e,
        s = (0, o.bG)([M.default], () => M.default.getUser(t)),
        a = (0, o.bG)([D.A], () => D.A.hidePersonalInformation),
        d = i.useRef(null),
        h = (0, j.A)({ channelId: r, userId: t }),
        f = V.Ay.useName(n, r, s),
        p = i.useCallback(
            (e) => (0, l.jsx)(Q, { id: t, name: f, targetRef: d, popoutProps: e, onContextMenu: h }),
            [t, f, h],
        );
    if (null != s) {
        let e = a || s.hasUniqueUsername() ? null : `#${s.discriminator}`;
        return (0, l.jsx)(u.m, {
            __unsupportedReactNodeAsText: (0, l.jsxs)("div", {
                className: G.fX,
                children: [
                    (0, l.jsx)(m.A, { user: s, animate: !0, size: c._3.SIZE_16, className: G.my }),
                    W.Ay.getUserTag(s, { mode: "username", identifiable: a ? "never" : "always" }),
                    (0, l.jsx)("span", { className: G.D2, children: e }),
                ],
            }),
            delay: 750,
            position: "top",
            "aria-label": W.Ay.getUserTag(s, { decoration: "never" }),
            asContainer: !0,
            children: (0, l.jsx)(O.A, {
                targetElementRef: d,
                user: s,
                guildId: n,
                channelId: r,
                position: "top",
                clickTrap: !0,
                children: p,
            }),
        });
    }
    return (0, l.jsx)(Q, { id: t, name: f, targetRef: d, onContextMenu: h });
}
function Z(e) {
    let { id: t, guildId: n, channelId: r } = e,
        s = (0, o.bG)([w.A], () => (null != n ? w.A.getRole(n, t) : void 0)),
        a = (0, T.A)(n, t),
        u = (0, o.bG)([p.Ay], () => p.Ay.roleStyle),
        c = (0, R.X_)(n, s, s?.colorStrings),
        f = i.useRef(null);
    if (null == s) return (0, l.jsxs)("span", { children: ["@", B.intl.string(B.t["YV4F/n"])] });
    let m = null != s.color && 0 !== s.color,
        g = "dot" === u,
        x = "username" === u && m;
    function S(e) {
        return null == s
            ? null
            : (0, l.jsxs)(v.A, {
                  ref: f,
                  color: x ? s.color : null,
                  roleColors: x ? c : null,
                  ...e,
                  onContextMenu: a,
                  children: [
                      g && (0, l.jsx)(d.W, { color: s.colorString, colors: c, background: !1, tooltip: !1 }),
                      "@",
                      s.name,
                  ],
              });
    }
    return null == n || null == r
        ? S()
        : (0, l.jsx)(h.Y, {
              targetElementRef: f,
              preload: async () => {
                  await (0, E.a)(n, t);
              },
              renderPopout: (e) => (0, l.jsx)(_.Y, { guildId: n, channelId: r, roleId: t, popoutProps: e }),
              position: "top",
              children: S,
          });
}
function X(e) {
    let { id: t } = e,
        n = (0, o.bG)([P.A], () => P.A.getChannel(t)),
        i = (0, k.A)({ channelId: t }),
        r = B.intl.string(B.t.zLZPmk).toLowerCase(),
        s = "text",
        a = !0;
    return (null != n &&
        ((r = (0, y.nc)(n) ? (0, g.m1)(n, M.default, L.A) : B.intl.string(B.t["/YzI63"])),
        (s = (0, y.nc)(n) ? ((0, U.QG)(n) ?? "text") : "locked"),
        (a = (0, A.Y)(n.type))),
    a)
        ? (0, l.jsx)(v.A, { iconType: s, onContextMenu: null == n ? void 0 : i, children: r })
        : (0, l.jsx)("span", { children: "#" + r });
}
function Y(e) {
    let { id: t, itemId: n, guildId: i } = e,
        r = (0, C.Q)(t),
        s = (0, o.bG)([w.A], () => (0, C.f)(w.A, t, n, i), [t, n, i]);
    return (0, l.jsxs)(v.A, { iconType: t, children: [r, null != s && (0, l.jsx)(N.A, {}), s] });
}
function J(e) {
    let { text: t, id: n } = e;
    return (0, l.jsxs)(v.A, { children: [t, "(", n, ")"] });
}
function ee(e) {
    let { timestamp: t } = e;
    return (0, l.jsx)(I.A, { node: t, className: "R" === t.format ? G.gS : null });
}
function et(e) {
    let { id: t } = e,
        n = (0, x.K)(t);
    return ((0, S.I)(null != n ? void 0 : t), (0, l.jsx)(b.A, { gameId: t, onKeyDown: q }));
}
var en = n(249431),
    el = n(891031),
    ei = n(106972),
    er = n(165648);
function es(e, t, n, i) {
    let { attributes: r, children: o, element: u, decorations: c } = e,
        d = c?.some((e) => "characterLimitOverflow" in e),
        h = s()(
            Object.entries(c?.[0] ?? {})
                .filter((e) => {
                    let [t] = e;
                    return "anchor" !== t && "focus" !== t;
                })
                .map((e) => {
                    let [t, n] = e;
                    return !0 === n && t in en.Y ? en.Y[t] : null;
                })
                .filter((e) => null != e)
                .join(" "),
            { [ei.Hl]: d, [ei.$2]: d },
        );
    switch (u.type) {
        case "line":
            if (u.codeBlockState?.isInCodeBlock)
                return (0, l.jsx)("div", {
                    className: el.codeLine,
                    spellCheck: !1 !== i && (null == u.codeBlockState || null == u.codeBlockState.lang),
                    ...r,
                    children: o,
                });
            return (0, l.jsx)("div", { ...r, children: o });
        case "blockQuote": {
            let e = s()(er.h, er.MN);
            return (0, l.jsxs)("div", {
                ...r,
                className: e,
                children: [
                    (0, l.jsx)("span", { contentEditable: !1, className: er.r }),
                    (0, l.jsx)("blockquote", { children: o }),
                ],
            });
        }
        case "emoji":
            return (0, l.jsxs)(eo, { attributes: r, className: h, children: [(0, l.jsx)(K, { emoji: u.emoji }), o] });
        case "customEmoji":
            return (0, l.jsxs)(eo, { attributes: r, className: h, children: [(0, l.jsx)(H, { emoji: u.emoji }), o] });
        case "textMention":
            return (0, l.jsxs)(eo, { attributes: r, className: h, children: [(0, l.jsx)(z, { text: u.name }), o] });
        case "userMention":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                preventSelection: !0,
                children: [(0, l.jsx)($, { id: u.userId, channelId: n, guildId: t }), o],
            });
        case "roleMention":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                preventSelection: !0,
                children: [(0, l.jsx)(Z, { id: u.roleId, guildId: t, channelId: n }), o],
            });
        case "channelMention":
            return (0, l.jsxs)(eo, { attributes: r, className: h, children: [(0, l.jsx)(X, { id: u.channelId }), o] });
        case "staticRouteLink":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                children: [(0, l.jsx)(Y, { id: u.id, itemId: u.itemId, guildId: t }), o],
            });
        case "soundboard":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                children: [(0, l.jsx)(a.LF, { soundId: u.soundId }), o],
            });
        case "commandMention":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                children: [(0, l.jsx)(J, { text: u.commandName, id: u.commandId }), o],
            });
        case "timestamp":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                children: [(0, l.jsx)(ee, { timestamp: u.parsed }), o],
            });
        case "gameMention":
            return (0, l.jsxs)(eo, {
                attributes: r,
                className: h,
                preventSelection: !0,
                children: [(0, l.jsx)(et, { id: u.gameId }), o],
            });
        default:
            return null;
    }
}
function ea(e) {
    (e.preventDefault(), e.stopPropagation());
}
function eo(e) {
    let { className: t, attributes: n, children: i, preventSelection: r } = e,
        a = s()(ei.S0, ei.Cj, t);
    return (0, l.jsx)("span", {
        ...n,
        className: a,
        contentEditable: !1,
        onMouseDown: r ? ea : void 0,
        onClick: r ? ea : void 0,
        children: i,
    });
}
