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
    C = n(531685),
    _ = n(486020),
    j = n(690521),
    S = n(400041),
    N = n(974504),
    v = n(377912),
    b = n(52743),
    R = n(888600),
    O = n(732139),
    T = n(146587),
    k = n(997758),
    L = n(658231);
function w(e) {
    return null != e && "animated" in e;
}
function P(e) {
    let { inspectedEmoji: t, guild: n, pack: l } = e,
        s = w(t);
    return null != n && s
        ? T.intl.format(T.t.KFW2aY, { guildName: n.name })
        : null != l && s
          ? T.intl.format(k.default.VEfeux, {
                packName: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(o.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: L.C5,
                            "aria-label": T.intl.string(k.default.leUgZw),
                        }),
                        " ",
                        l.name,
                    ],
                }),
            })
          : null;
}
function M(e, t) {
    let { allowAnimatedEmoji: l, sectionsExpandedFromThreeRows: s, theme: o } = t;
    if (w(e)) {
        let t = null != e.id ? _.Ay.getEmojiURL({ id: e.id, animated: l && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, i.jsx)(a.E, {
                  variant: "body-md/normal",
                  className: L.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, i.jsx)("img", { alt: (0, j.N)(e) ?? "", src: t, className: L.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            l = n(404828),
            a = n(600003),
            c = n(318121);
        return s.has(e.guildId)
            ? (0, i.jsx)("img", { className: L.Kk, src: (0, r.M)(o) ? a : c, alt: "" })
            : (0, i.jsx)("img", { className: L.Kk, src: (0, r.M)(o) ? t : l, alt: "" });
    }
}
let D = l.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: o, pickerIntention: a, channel: _, burstPreviewMessageId: k = null } = e,
        L = I.Om.useStore((e) => e.inspectedExpressionPosition),
        D = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = L;
            return r[e]?.[t] ?? null;
        }, [r, L]),
        { item: U, isClosing: G } = (0, v.A)(D);
    switch (U?.type) {
        case m.bm.EMOJI:
            t = U?.emoji;
            break;
        case m.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: U?.guildId, allNamesString: U?.name };
            break;
        default:
            t = null;
    }
    let F = (0, s.bG)([x.A], () => (null !== t && t.type === h.i.GUILD ? x.A.getGuild(t.guildId) : null), [t]),
        K = (0, s.bG)([g.A], () => (null !== t && t.type === h.i.PACK ? g.A.getPack(t.packId) : null), [t]),
        J = (0, s.bG)([C.A], () => C.A.isFocused()),
        H = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        V = y.Sf.useSetting(),
        $ = (0, u.O7)(o, w(t) ? t : null),
        B = (0, s.bG)([f.Ay], () => f.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: W } = (0, d.A)(o, a),
        z = U?.type === m.bm.EMOJI ? U.subCategory : O.tm.NONE;
    l.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                w(t) &&
                z !== O.tm.NONE &&
                (z === O.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === h.i.GUILD && (0, p.mz)(t.guildId, W[0].id),
                null != L.source &&
                    null != U &&
                    (0, u.yB)({
                        emoji: t,
                        subCategory: z,
                        position: U.columnIndex + 1,
                        newlyAddedHighlight: z === O.tm.NEWLY_ADDED_EMOJI && E.A.isNewerThanLastSeen(o, t.id),
                    }));
        };
    });
    let Z = (0, R.A)(U?.type === m.bm.EMOJI ? U.emoji : null);
    if (null == t) return null;
    let X = M(t, { allowAnimatedEmoji: V, sectionsExpandedFromThreeRows: B, theme: A.A.theme }),
        q = null != F ? (0, i.jsx)(S.A, { guild: F, size: 32, shouldAnimate: !H && J }) : null,
        Y =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? T.intl.string(B.has(t.guildId) ? T.t["/K2RDH"] : T.t.NZI2Zk)
                : (0, j.N)(t),
        Q = P({ inspectedEmoji: t, channel: _, guildId: o, intention: a, guild: F, pack: K });
    return (0, i.jsx)(N.Ay, {
        isClosing: G,
        className: n,
        graphicPrimary:
            null != k && null != _ && w(t)
                ? (0, i.jsx)(
                      b.A,
                      { emoji: t, channelId: _.id, messageId: k, isEnabled: !G, children: X },
                      t.id ?? t.name,
                  )
                : X,
        graphicSecondary: q,
        titlePrimary: Y,
        titleSecondary: Q,
        isFavorite: $,
        isLocked: U?.type === m.bm.EMOJI && U.isDisabled,
        glowColors: Z,
        emojiSubCategory: z,
    });
});
n.d(t, {}, { Yz: D, fZ: M, zU: P });
