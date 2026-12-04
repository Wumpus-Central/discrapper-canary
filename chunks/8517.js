var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(462887),
    a = n(403581),
    o = n(834730),
    c = n(775602),
    u = n(822123),
    d = n(316884),
    m = n(484333),
    f = n(121681),
    g = n(770335),
    h = n(956396),
    E = n(598770),
    I = n(451731),
    p = n(850992),
    A = n(413599),
    y = n(253932),
    x = n(71393),
    _ = n(531685),
    j = n(486020),
    N = n(690521),
    C = n(400041),
    S = n(974504),
    b = n(888600),
    v = n(732139),
    O = n(792996),
    T = n(997758),
    R = n(658231);
function L(e) {
    return null != e && "animated" in e;
}
function P(e) {
    let { inspectedEmoji: t, guild: n, pack: s } = e,
        l = L(t);
    return null != n && l
        ? O.intl.format(O.t.KFW2aY, { guildName: n.name })
        : null != s && l
          ? O.intl.format(T.default.VEfeux, {
                packName: (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(a.NitroWheelIcon, {
                            size: "custom",
                            width: 10,
                            height: 10,
                            color: "currentColor",
                            className: R.C5,
                            "aria-label": O.intl.string(T.default.leUgZw),
                        }),
                        " ",
                        s.name,
                    ],
                }),
            })
          : null;
}
function k(e, t) {
    let { allowAnimatedEmoji: s, sectionsExpandedFromThreeRows: l, theme: a } = t;
    if (L(e)) {
        let t = null != e.id ? j.Ay.getEmojiURL({ id: e.id, animated: s && e.animated, size: 40 }) : e.url;
        return "" === t
            ? (0, i.jsx)(o.E, {
                  variant: "body-md/normal",
                  className: R.J_,
                  children: "surrogates" in e ? e.surrogates : null,
              })
            : (0, i.jsx)("img", { alt: (0, N.N)(e) ?? "", src: t, className: R.Zg });
    }
    if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
    {
        let t = n(619508),
            s = n(404828),
            o = n(600003),
            c = n(318121);
        return l.has(e.guildId)
            ? (0, i.jsx)("img", { className: R.Kk, src: (0, r.M)(a) ? o : c, alt: "" })
            : (0, i.jsx)("img", { className: R.Kk, src: (0, r.M)(a) ? t : s, alt: "" });
    }
}
let M = s.memo(function (e) {
    let t,
        { className: n, emojiGrid: r, guildId: a, pickerIntention: o, channel: j } = e,
        T = p.Om.useStore((e) => e.inspectedExpressionPosition),
        R = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = T;
            return r[e]?.[t];
        }, [r, T]);
    switch (R?.type) {
        case m.bm.EMOJI:
            t = R?.emoji;
            break;
        case m.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: R?.guildId, allNamesString: R?.name };
            break;
        default:
            t = null;
    }
    let M = (0, l.bG)([x.A], () => (null !== t && t.type === g.i.GUILD ? x.A.getGuild(t.guildId) : null), [t]),
        w = (0, l.bG)([h.A], () => (null !== t && t.type === g.i.PACK ? h.A.getPack(t.packId) : null), [t]),
        D = (0, l.bG)([_.A], () => _.A.isFocused()),
        U = (0, l.bG)([c.Ay], () => c.Ay.useReducedMotion, []),
        G = y.Sf.useSetting(),
        F = (0, u.O7)(a, L(t) ? t : null),
        K = (0, l.bG)([f.Ay], () => f.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: J } = (0, d.A)(a, o),
        V = R?.type === m.bm.EMOJI ? R.subCategory : v.tm.NONE;
    s.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                L(t) &&
                V !== v.tm.NONE &&
                (V === v.tm.NEWLY_ADDED_EMOJI && null !== t && t.type === g.i.GUILD && (0, I.mz)(t.guildId, J[0].id),
                null != T.source &&
                    (0, u.yB)({
                        emoji: t,
                        subCategory: V,
                        position: R.columnIndex + 1,
                        newlyAddedHighlight: V === v.tm.NEWLY_ADDED_EMOJI && E.A.isNewerThanLastSeen(a, t.id),
                    }));
        };
    });
    let H = (0, b.A)(R?.type === m.bm.EMOJI ? R.emoji : null);
    if (null == t || null == T.source) return null;
    let B = k(t, { allowAnimatedEmoji: G, sectionsExpandedFromThreeRows: K, theme: A.A.theme }),
        z = null != M ? (0, i.jsx)(C.A, { guild: M, size: 32, shouldAnimate: !U && D }) : null,
        W =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? O.intl.string(K.has(t.guildId) ? O.t["/K2RDH"] : O.t.NZI2Zk)
                : (0, N.N)(t),
        $ = P({ inspectedEmoji: t, channel: j, guildId: a, intention: o, guild: M, pack: w });
    return (0, i.jsx)(S.A, {
        className: n,
        graphicPrimary: B,
        graphicSecondary: z,
        titlePrimary: W,
        titleSecondary: $,
        isFavorite: F,
        isLocked: R?.type === m.bm.EMOJI && R.isDisabled,
        glowColors: H,
        emojiSubCategory: V,
    });
});
n.d(t, {}, { Yz: M, fZ: k, zU: P });
