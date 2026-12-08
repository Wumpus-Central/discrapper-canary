n.d(t, { Yz: () => V, fZ: () => J, zU: () => K });
var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(462887),
    a = n(403581),
    o = n(834730),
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
    j = n(531685),
    N = n(486020),
    C = n(690521),
    S = n(400041),
    _ = n(974504),
    v = n(377912),
    b = n(750506),
    R = n(865703),
    O = n(60317),
    T = n(815807),
    k = n(421501);
let L = 1600 / 39;
function P(e) {
    let { emoji: t, channelId: n, messageId: r, isEnabled: a, children: o } = e,
        u = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        d = y.Sf.useSetting(),
        m = l.useRef(null),
        [f, h] = l.useState(null),
        [g, E] = l.useState(null),
        [p, I] = l.useState(!1),
        A = a && d && !u,
        [x, j] = l.useState(A);
    x !== A && (j(A), A || (E(null), I(!1)));
    let { id: N, name: S, animated: _ } = (0, T.jq)(t);
    (l.useEffect(() => {
        if (!A) return;
        let e = !0;
        return (
            !(async function () {
                try {
                    let t = await (0, C.D_)({ id: N, name: S });
                    e && Array.isArray(t) && t.length > 0 && h(t[0]);
                } catch {
                    return;
                }
            })(),
            () => {
                e = !1;
            }
        );
    }, [A, N, S]),
        l.useEffect(() => {
            if (!A || null == f) return;
            let e = setTimeout(() => {
                let e = m.current?.firstElementChild?.getBoundingClientRect();
                null == e ||
                    E({
                        effect: {
                            ...(0, O.e)({ id: N, name: S, animated: _ }, f, n, { emojiSize: R.x.LARGE, messageId: r }),
                            cacheKey: `expression-picker-preview:${n}:${r}:${N ?? S}:${f}`,
                        },
                        left: e.left + e.width / 2 - 20,
                        top: e.top + e.height / 2 - 40 - L / 2,
                    });
            }, 200);
            return () => clearTimeout(e);
        }, [A, f, N, S, _, n, r]),
        l.useEffect(() => {
            if (null == g || p) return;
            let e = setTimeout(() => E(null), 1500);
            return () => clearTimeout(e);
        }, [g, p]));
    let v = l.useCallback(() => I(!0), []),
        P = l.useCallback(() => {
            (E(null), I(!1));
        }, []),
        w = A && null != g;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("span", { ref: m, className: w && p ? k.H : void 0, children: o }),
            w
                ? (0, i.jsx)(b.Ay, {
                      children: (0, i.jsx)("div", {
                          className: k.N,
                          style: { left: g.left, top: g.top, width: 40, height: 40 },
                          "aria-hidden": !0,
                          children: (0, i.jsx)(
                              R.A,
                              { className: "", effect: g.effect, emojiSize: L, onStart: v, onComplete: P },
                              g.effect.animationId,
                          ),
                      }),
                  })
                : null,
        ],
    });
}
var w = n(888600),
    M = n(732139),
    D = n(792996),
    U = n(997758),
    G = n(658231);
function F(e) {
    return null != e && "animated" in e;
}
function K(e) {
    let { inspectedEmoji: t, guild: n, pack: l } = e,
        s = F(t);
    return null != n && s
        ? D.intl.format(D.t.KFW2aY, { guildName: n.name })
        : null != l && s
          ? D.intl.format(U.default.VEfeux, {
                packName: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(a.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: G.C5,
                            "aria-label": D.intl.string(U.default.leUgZw),
                        }),
                        " ",
                        l.name,
                    ],
                }),
            })
          : null;
}
function J(e, t) {
    let { allowAnimatedEmoji: l, sectionsExpandedFromThreeRows: s, theme: a } = t;
    if (F(e)) {
        let t = null != e.id ? N.Ay.getEmojiURL({ id: e.id, animated: l && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, i.jsx)(o.E, {
                  variant: "body-md/normal",
                  className: G.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, i.jsx)("img", { alt: (0, C.N)(e) ?? "", src: t, className: G.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            l = n(404828),
            o = n(600003),
            c = n(318121);
        return s.has(e.guildId)
            ? (0, i.jsx)("img", { className: G.Kk, src: (0, r.M)(a) ? o : c, alt: "" })
            : (0, i.jsx)("img", { className: G.Kk, src: (0, r.M)(a) ? t : l, alt: "" });
    }
}
let V = l.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: a, pickerIntention: o, channel: N, burstPreviewMessageId: b = null } = e,
        R = I.Om.useStore((e) => e.inspectedExpressionPosition),
        O = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t, source: n } = R;
            return null == n ? null : (r[e]?.[t] ?? null);
        }, [r, R]),
        { item: T, isClosing: k } = (0, v.A)(O);
    switch (T?.type) {
        case m.bm.EMOJI:
            t = T?.emoji;
            break;
        case m.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: T?.guildId, allNamesString: T?.name };
            break;
        default:
            t = null;
    }
    let L = (0, s.bG)([x.A], () => (null !== t && t.type === h.i.GUILD ? x.A.getGuild(t.guildId) : null), [t]),
        U = (0, s.bG)([g.A], () => (null !== t && t.type === h.i.PACK ? g.A.getPack(t.packId) : null), [t]),
        G = (0, s.bG)([j.A], () => j.A.isFocused()),
        V = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        H = y.Sf.useSetting(),
        $ = (0, u.O7)(a, F(t) ? t : null),
        B = (0, s.bG)([f.Ay], () => f.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: W } = (0, d.A)(a, o),
        z = T?.type === m.bm.EMOJI ? T.subCategory : M.tm.NONE;
    l.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                F(t) &&
                z !== M.tm.NONE &&
                (z === M.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === h.i.GUILD && (0, p.mz)(t.guildId, W[0].id),
                null != R.source &&
                    null != T &&
                    (0, u.yB)({
                        emoji: t,
                        subCategory: z,
                        position: T.columnIndex + 1,
                        newlyAddedHighlight: z === M.tm.NEWLY_ADDED_EMOJI && E.A.isNewerThanLastSeen(a, t.id),
                    }));
        };
    });
    let X = (0, w.A)(T?.type === m.bm.EMOJI ? T.emoji : null);
    if (null == t) return null;
    let Z = J(t, { allowAnimatedEmoji: H, sectionsExpandedFromThreeRows: B, theme: A.A.theme }),
        q = null != L ? (0, i.jsx)(S.A, { guild: L, size: 32, shouldAnimate: !V && G }) : null,
        Y =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? D.intl.string(B.has(t.guildId) ? D.t["/K2RDH"] : D.t.NZI2Zk)
                : (0, C.N)(t),
        Q = K({ inspectedEmoji: t, channel: N, guildId: a, intention: o, guild: L, pack: U });
    return (0, i.jsx)(_.A, {
        isClosing: k,
        className: n,
        graphicPrimary:
            null != b && null != N && F(t)
                ? (0, i.jsx)(P, { emoji: t, channelId: N.id, messageId: b, isEnabled: !k, children: Z }, t.id ?? t.name)
                : Z,
        graphicSecondary: q,
        titlePrimary: Y,
        titleSecondary: Q,
        isFavorite: $,
        isLocked: T?.type === m.bm.EMOJI && T.isDisabled,
        glowColors: X,
        emojiSubCategory: z,
    });
});
