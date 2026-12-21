var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(462887),
    o = n(403581),
    a = n(834730),
    c = n(554375),
    u = n(775602),
    d = n(822123),
    m = n(316884),
    f = n(484333),
    g = n(121681),
    h = n(770335),
    E = n(956396),
    p = n(598770),
    I = n(451731),
    A = n(850992),
    y = n(413599),
    x = n(253932),
    S = n(71393),
    j = n(531685),
    C = n(486020),
    _ = n(690521),
    N = n(400041),
    v = n(974504),
    b = n(377912),
    R = n(52743),
    O = n(888600),
    T = n(732139),
    k = n(146587),
    L = n(974418),
    P = n(658231);
function w(e) {
    return null != e && "animated" in e;
}
function M(e) {
    let { inspectedEmoji: t, guild: n, pack: l } = e,
        s = w(t);
    return null != n && s
        ? k.intl.format(k.t.KFW2aY, { guildName: n.name })
        : null != l && s
          ? k.intl.format(L.default.VEfeux, {
                packName: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: P.C5,
                            "aria-label": k.intl.string(L.default.leUgZw),
                        }),
                        " ",
                        l.name,
                    ],
                }),
            })
          : null;
}
function D(e, t) {
    let { allowAnimatedEmoji: l, sectionsExpandedFromThreeRows: s, theme: o } = t;
    if (w(e)) {
        let t = null != e.id ? C.Ay.getEmojiURL({ id: e.id, animated: l && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, i.jsx)(a.E, {
                  variant: "body-md/normal",
                  className: P.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, i.jsx)("img", { alt: (0, _.N)(e) ?? "", src: t, className: P.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            l = n(404828),
            a = n(600003),
            c = n(318121);
        return s.has(e.guildId)
            ? (0, i.jsx)("img", { className: P.Kk, src: (0, r.M)(o) ? a : c, alt: "" })
            : (0, i.jsx)("img", { className: P.Kk, src: (0, r.M)(o) ? t : l, alt: "" });
    }
}
let U = l.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: o, pickerIntention: a, channel: C, burstPreviewMessageId: L = null } = e,
        P = A.Om.useStore((e) => e.inspectedExpressionPosition),
        U = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = P;
            return r[e]?.[t] ?? null;
        }, [r, P]),
        { item: G, isClosing: F } = (0, b.A)(U);
    switch (G?.type) {
        case f.bm.EMOJI:
            t = G?.emoji;
            break;
        case f.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: G?.guildId, allNamesString: G?.name };
            break;
        default:
            t = null;
    }
    let K = (0, s.bG)([S.A], () => (null !== t && t.type === h.i.GUILD ? S.A.getGuild(t.guildId) : null), [t]),
        J = (0, s.bG)([E.A], () => (null !== t && t.type === h.i.PACK ? E.A.getPack(t.packId) : null), [t]),
        H = (0, s.bG)([j.A], () => j.A.isFocused()),
        V = (0, s.bG)([u.Ay], () => u.Ay.useReducedMotion, []),
        $ = x.Sf.useSetting(),
        B = (0, d.O7)(o, w(t) ? t : null),
        W = (0, s.bG)([g.Ay], () => g.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: z } = (0, m.A)(o, a),
        X = G?.type === f.bm.EMOJI ? G.subCategory : T.tm.NONE;
    l.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                w(t) &&
                X !== T.tm.NONE &&
                (X === T.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === h.i.GUILD && (0, I.mz)(t.guildId, z[0].id),
                null != P.source &&
                    null != G &&
                    (0, d.yB)({
                        emoji: t,
                        subCategory: X,
                        position: G.columnIndex + 1,
                        newlyAddedHighlight: X === T.tm.NEWLY_ADDED_EMOJI && p.A.isNewerThanLastSeen(o, t.id),
                    }));
        };
    });
    let Z = (0, O.A)(G?.type === f.bm.EMOJI ? G.emoji : null);
    if (null == t) return null;
    let q = D(t, { allowAnimatedEmoji: $, sectionsExpandedFromThreeRows: W, theme: y.A.theme }),
        Y = null != K ? (0, i.jsx)(N.A, { guild: K, size: 32, shouldAnimate: !V && H }) : null,
        Q =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? k.intl.string(W.has(t.guildId) ? k.t["/K2RDH"] : k.t.NZI2Zk)
                : (0, _.N)(t),
        ee = M({ inspectedEmoji: t, channel: C, guildId: o, intention: a, guild: K, pack: J });
    return (0, i.jsx)(v.Ay, {
        isClosing: F,
        className: n,
        graphicPrimary:
            null != L && null != C && w(t)
                ? (0, i.jsx)(
                      R.A,
                      { emoji: t, channelId: C.id, messageId: L, isEnabled: !F, children: q },
                      t.id ?? t.name,
                  )
                : q,
        graphicSecondary: Y,
        titlePrimary: Q,
        titleSecondary: ee,
        isFavorite: B,
        favoriteKey: w(t) ? (0, c.oF)(t) : null,
        isLocked: G?.type === f.bm.EMOJI && G.isDisabled,
        glowColors: Z,
        emojiSubCategory: X,
    });
});
n.d(t, {}, { Yz: U, fZ: D, zU: M });
