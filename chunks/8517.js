var l = n(477900),
    i = n(582128),
    s = n(855986),
    r = n(462887),
    o = n(403581),
    a = n(834730),
    c = n(775602),
    u = n(822123),
    d = n(316884),
    m = n(484333),
    f = n(121681),
    g = n(770335),
    h = n(956396),
    E = n(598770),
    p = n(451731),
    I = n(850992),
    A = n(413599),
    y = n(253932),
    x = n(71393),
    S = n(531685),
    C = n(486020),
    _ = n(690521),
    j = n(400041),
    N = n(974504),
    v = n(377912),
    b = n(52743),
    R = n(888600),
    O = n(732139),
    T = n(146587),
    k = n(203494),
    L = n(658231);
function P(e) {
    return null != e && "animated" in e;
}
function w(e) {
    let { inspectedEmoji: t, guild: n, pack: i } = e,
        s = P(t);
    return null != n && s
        ? T.intl.format(T.t.KFW2aY, { guildName: n.name })
        : null != i && s
          ? T.intl.format(k.default.VEfeux, {
                packName: (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(o.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: L.C5,
                            "aria-label": T.intl.string(k.default.leUgZw),
                        }),
                        " ",
                        i.name,
                    ],
                }),
            })
          : null;
}
function M(e, t) {
    let { allowAnimatedEmoji: i, sectionsExpandedFromThreeRows: s, theme: o } = t;
    if (P(e)) {
        let t = null != e.id ? C.Ay.getEmojiURL({ id: e.id, animated: i && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, l.jsx)(a.E, {
                  variant: "body-md/normal",
                  className: L.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, l.jsx)("img", { alt: (0, _.N)(e) ?? "", src: t, className: L.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            i = n(404828),
            a = n(600003),
            c = n(318121);
        return s.has(e.guildId)
            ? (0, l.jsx)("img", { className: L.Kk, src: (0, r.M)(o) ? a : c, alt: "" })
            : (0, l.jsx)("img", { className: L.Kk, src: (0, r.M)(o) ? t : i, alt: "" });
    }
}
let D = i.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: o, pickerIntention: a, channel: C, burstPreviewMessageId: k = null } = e,
        L = I.Om.useStore((e) => e.inspectedExpressionPosition),
        D = i.useMemo(() => {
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
    let F = (0, s.bG)([x.A], () => (null !== t && t.type === g.i.GUILD ? x.A.getGuild(t.guildId) : null), [t]),
        K = (0, s.bG)([h.A], () => (null !== t && t.type === g.i.PACK ? h.A.getPack(t.packId) : null), [t]),
        J = (0, s.bG)([S.A], () => S.A.isFocused()),
        H = (0, s.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        V = y.Sf.useSetting(),
        $ = (0, u.O7)(o, P(t) ? t : null),
        B = (0, s.bG)([f.Ay], () => f.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: W } = (0, d.A)(o, a),
        z = U?.type === m.bm.EMOJI ? U.subCategory : O.tm.NONE;
    i.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                P(t) &&
                z !== O.tm.NONE &&
                (z === O.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === g.i.GUILD && (0, p.mz)(t.guildId, W[0].id),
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
    let X = (0, R.A)(U?.type === m.bm.EMOJI ? U.emoji : null);
    if (null == t) return null;
    let Z = M(t, { allowAnimatedEmoji: V, sectionsExpandedFromThreeRows: B, theme: A.A.theme }),
        q = null != F ? (0, l.jsx)(j.A, { guild: F, size: 32, shouldAnimate: !H && J }) : null,
        Y =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? T.intl.string(B.has(t.guildId) ? T.t["/K2RDH"] : T.t.NZI2Zk)
                : (0, _.N)(t),
        Q = w({ inspectedEmoji: t, channel: C, guildId: o, intention: a, guild: F, pack: K });
    return (0, l.jsx)(N.Ay, {
        isClosing: G,
        className: n,
        graphicPrimary:
            null != k && null != C && P(t)
                ? (0, l.jsx)(
                      b.A,
                      { emoji: t, channelId: C.id, messageId: k, isEnabled: !G, children: Z },
                      t.id ?? t.name,
                  )
                : Z,
        graphicSecondary: q,
        titlePrimary: Y,
        titleSecondary: Q,
        isFavorite: $,
        isLocked: U?.type === m.bm.EMOJI && U.isDisabled,
        glowColors: X,
        emojiSubCategory: z,
    });
});
n.d(t, {}, { Yz: D, fZ: M, zU: w });
