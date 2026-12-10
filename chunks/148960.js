n.d(t, { Yz: () => V, fZ: () => H, zU: () => J });
var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(462887),
    o = n(403581),
    a = n(834730),
    c = n(775602),
    u = n(822123),
    d = n(316884),
    m = n(484333),
    f = n(121681),
    h = n(770335),
    g = n(956396),
    E = n(598770),
    p = n(451731),
    I = n(850992),
    A = n(413599),
    y = n(253932),
    x = n(71393),
    _ = n(531685),
    j = n(486020),
    C = n(690521),
    N = n(400041),
    S = n(974504),
    v = n(803246),
    b = n(377912),
    R = n(750506),
    O = n(865703),
    T = n(60317),
    k = n(815807),
    w = n(421501);
let L = 1600 / 39;
function P(e) {
    let { emoji: t, channelId: n, messageId: r, isEnabled: o, children: a } = e,
        u = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        d = y.Sf.useSetting(),
        m = l.useRef(null),
        [f, h] = l.useState(null),
        [g, E] = l.useState(null),
        [p, I] = l.useState(!1),
        A = o && d && !u,
        [x, _] = l.useState(A);
    x !== A && (_(A), A || (E(null), I(!1)));
    let { id: j, name: N, animated: S } = (0, k.jq)(t);
    (l.useEffect(() => {
        if (!A) return;
        let e = !0;
        return (
            !(async function () {
                try {
                    let t = await (0, C.D_)({ id: j, name: N });
                    e && Array.isArray(t) && t.length > 0 && h(t[0]);
                } catch {
                    return;
                }
            })(),
            () => {
                e = !1;
            }
        );
    }, [A, j, N]),
        l.useEffect(() => {
            if (!A || null == f) return;
            let e = setTimeout(() => {
                let e = m.current?.firstElementChild?.getBoundingClientRect();
                null == e ||
                    E({
                        effect: {
                            ...(0, T.e)({ id: j, name: N, animated: S }, f, n, { emojiSize: O.x.LARGE, messageId: r }),
                            cacheKey: `expression-picker-preview:${n}:${r}:${j ?? N}:${f}`,
                        },
                        left: e.left + e.width / 2 - 20,
                        top: e.top + e.height / 2 - 40 - L / 2,
                    });
            }, 200);
            return () => clearTimeout(e);
        }, [A, f, j, N, S, n, r]),
        l.useEffect(() => {
            if (null == g || p) return;
            let e = setTimeout(() => E(null), 1500);
            return () => clearTimeout(e);
        }, [g, p]));
    let v = l.useCallback(() => I(!0), []),
        b = l.useCallback(() => {
            (E(null), I(!1));
        }, []),
        P = A && null != g;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("span", { ref: m, className: P && p ? w.H : void 0, children: a }),
            P
                ? (0, i.jsx)(R.Ay, {
                      children: (0, i.jsx)("div", {
                          className: w.N,
                          style: { left: g.left, top: g.top, width: 40, height: 40 },
                          "aria-hidden": !0,
                          children: (0, i.jsx)(
                              O.A,
                              { className: "", effect: g.effect, emojiSize: L, onStart: v, onComplete: b },
                              g.effect.animationId,
                          ),
                      }),
                  })
                : null,
        ],
    });
}
var M = n(888600),
    D = n(732139),
    U = n(792996),
    G = n(997758),
    F = n(658231);
function K(e) {
    return null != e && "animated" in e;
}
function J(e) {
    let { inspectedEmoji: t, guild: n, pack: l } = e,
        s = K(t);
    return null != n && s
        ? U.intl.format(U.t.KFW2aY, { guildName: n.name })
        : null != l && s
          ? U.intl.format(G.default.VEfeux, {
                packName: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: F.C5,
                            "aria-label": U.intl.string(G.default.leUgZw),
                        }),
                        " ",
                        l.name,
                    ],
                }),
            })
          : null;
}
function H(e, t) {
    let { allowAnimatedEmoji: l, sectionsExpandedFromThreeRows: s, theme: o } = t;
    if (K(e)) {
        let t = null != e.id ? j.Ay.getEmojiURL({ id: e.id, animated: l && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, i.jsx)(a.E, {
                  variant: "body-md/normal",
                  className: F.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, i.jsx)("img", { alt: (0, C.N)(e) ?? "", src: t, className: F.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            l = n(404828),
            a = n(600003),
            c = n(318121);
        return s.has(e.guildId)
            ? (0, i.jsx)("img", { className: F.Kk, src: (0, r.M)(o) ? a : c, alt: "" })
            : (0, i.jsx)("img", { className: F.Kk, src: (0, r.M)(o) ? t : l, alt: "" });
    }
}
let V = l.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: o, pickerIntention: a, channel: j, burstPreviewMessageId: R = null } = e,
        O = I.Om.useStore((e) => e.inspectedExpressionPosition),
        T = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = O;
            return (0, v.I)(O) ? (r[e]?.[t] ?? null) : null;
        }, [r, O]),
        { item: k, isClosing: w } = (0, b.A)(T);
    switch (k?.type) {
        case m.bm.EMOJI:
            t = k?.emoji;
            break;
        case m.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: k?.guildId, allNamesString: k?.name };
            break;
        default:
            t = null;
    }
    let L = (0, s.bG)([x.A], () => (null !== t && t.type === h.i.GUILD ? x.A.getGuild(t.guildId) : null), [t]),
        G = (0, s.bG)([g.A], () => (null !== t && t.type === h.i.PACK ? g.A.getPack(t.packId) : null), [t]),
        F = (0, s.bG)([_.A], () => _.A.isFocused()),
        V = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        $ = y.Sf.useSetting(),
        B = (0, u.O7)(o, K(t) ? t : null),
        W = (0, s.bG)([f.Ay], () => f.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: z } = (0, d.A)(o, a),
        Z = k?.type === m.bm.EMOJI ? k.subCategory : D.tm.NONE;
    l.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                K(t) &&
                Z !== D.tm.NONE &&
                (Z === D.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === h.i.GUILD && (0, p.mz)(t.guildId, z[0].id),
                (0, v.I)(O) &&
                    null != k &&
                    (0, u.yB)({
                        emoji: t,
                        subCategory: Z,
                        position: k.columnIndex + 1,
                        newlyAddedHighlight: Z === D.tm.NEWLY_ADDED_EMOJI && E.A.isNewerThanLastSeen(o, t.id),
                    }));
        };
    });
    let X = (0, M.A)(k?.type === m.bm.EMOJI ? k.emoji : null);
    if (null == t) return null;
    let q = H(t, { allowAnimatedEmoji: $, sectionsExpandedFromThreeRows: W, theme: A.A.theme }),
        Y = null != L ? (0, i.jsx)(N.A, { guild: L, size: 32, shouldAnimate: !V && F }) : null,
        Q =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? U.intl.string(W.has(t.guildId) ? U.t["/K2RDH"] : U.t.NZI2Zk)
                : (0, C.N)(t),
        ee = J({ inspectedEmoji: t, channel: j, guildId: o, intention: a, guild: L, pack: G });
    return (0, i.jsx)(S.A, {
        isClosing: w,
        className: n,
        graphicPrimary:
            null != R && null != j && K(t)
                ? (0, i.jsx)(P, { emoji: t, channelId: j.id, messageId: R, isEnabled: !w, children: q }, t.id ?? t.name)
                : q,
        graphicSecondary: Y,
        titlePrimary: Q,
        titleSecondary: ee,
        isFavorite: B,
        isLocked: k?.type === m.bm.EMOJI && k.isDisabled,
        glowColors: X,
        emojiSubCategory: Z,
    });
});
