n(321073);
var l,
    i,
    s = n(582128),
    r = n(435558),
    o = n.n(r),
    a = n(115560),
    c = n(855986),
    u = n(554375),
    d = n(121681),
    m = n(770335),
    f = n(7584),
    g = n(850992),
    h = n(151271),
    E = n(526292),
    p = n(808728),
    I = n(71393),
    A = n(711014),
    y = n(287809),
    x = n(690521),
    S = n(474090),
    C = n(822123),
    _ = n(818645),
    j = n(316884),
    N = n(732139),
    v = n(307731),
    b = n(682901),
    R = n(146587),
    O = (((l = {})[(l.EMOJI = 0)] = "EMOJI"), (l[(l.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), l);
let T = [v.Am.DISALLOW_EXTERNAL, v.Am.DISALLOW_CUSTOM];
var k = (((i = {})[(i.PREMIUM = 0)] = "PREMIUM"), (i[(i.ROLE_SUBSCRIPTION = 1)] = "ROLE_SUBSCRIPTION"), i);
n.d(
    t,
    {},
    {
        Mq: function (e) {
            let {
                    pickerIntention: t,
                    bypassPremiumEmojiEntitlement: n = !1,
                    selectedChannel: l,
                    fallbackGuildId: i,
                    onSelectEmoji: r,
                    setUpsellConfigs: o,
                    emojiSelectAnalytics: a,
                    trackEmojiFavorited: f,
                } = e,
                g = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(l?.getGuildId() ?? i), [i, l]);
            return s.useCallback(
                (e, i) => {
                    if (0 === e.type) {
                        let { emoji: s } = e;
                        if (null == s) return;
                        let c = x.Ay.getEmojiUnavailableReason({
                            emoji: s,
                            channel: l,
                            intention: t,
                            bypassPremiumEmojiEntitlement: n,
                        });
                        if (i.toggleFavorite)
                            return void (g.isFavoriteEmojiWithoutFetchingLatest(s) || null != c
                                ? (0, u.Sw)(s)
                                : (f?.(e), (0, u.V4)(s)));
                        if (c !== v.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === v.Am.PREMIUM_LOCKED) {
                                (a?.(e, c), o({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === v.Am.ROLE_SUBSCRIPTION_LOCKED && s.type === m.i.GUILD) {
                                (a?.(e, c), o({ type: 1, guildId: s.guildId, emojiId: s.id }));
                                return;
                            }
                            c !== v.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (a?.(e), r({ emoji: s, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [l, t, n, r, o, g, a, f],
            );
        },
        a2: k,
        bm: O,
        cr: function (e) {
            let { emojiListRef: t } = e,
                n = (0, h.RQ)((e) => e.searchQuery),
                l = s.useCallback((e) => t.current?.scrollToSectionTop(e), [t]);
            return s.useCallback(
                (e) => {
                    "" !== n ? ((0, h.Ri)(""), g.Om.setActiveCategoryIndex(e)) : l(e);
                },
                [l, n],
            );
        },
        wu: function (e) {
            let {
                    channel: t,
                    fallbackGuildId: n,
                    collapsedSections: l,
                    pickerIntention: i,
                    bypassPremiumEmojiEntitlement: r = !1,
                    emojiSearchResults: u,
                    gridWidth: m,
                    emojiPaddingHorizontal: g,
                    emojiSpriteSize: h,
                    pinnedPacks: O,
                    showOnlyUnicode: k,
                    sortSectionEmojis: L,
                } = e,
                P = (0, c.bG)([d.Ay], () => d.Ay.categories),
                w = s.useMemo(() => (k ? f.Ay.getCategories() : P), [P, k]),
                M = (0, c.bG)([I.A], () => I.A.getGuild(t?.getGuildId()), [t]),
                D = t?.getGuildId() ?? n,
                U = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(D), [D]),
                G = (0, C.XI)(D),
                F = (0, C.Fj)(D),
                K = (0, C.QZ)(D),
                { topEmojis: J, newlyAddedEmojis: H } = (0, j.A)(D, i),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                $ = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
                W = (0, S.ki)(B),
                z = (0, S.ki)(B, b.PremiumTypes.TIER_2),
                X = (0, E.k0)(),
                Z = U.getGroupedCustomEmoji();
            return s.useMemo(() => {
                let e = [],
                    n = [],
                    s = [],
                    c = [],
                    d = 0,
                    E = 0;
                if (null != U && null != m) {
                    let S = Math.floor(m / (h + 2 * g)),
                        j = 3 * S;
                    function A(a, u) {
                        let m = L?.(a, u) ?? a,
                            f = new Map(),
                            g = l.has(u.sectionId),
                            [p, I] = o().partition(m, (e) => {
                                let n = x.Ay.isEmojiDisabled({
                                    emoji: e,
                                    channel: t,
                                    intention: i,
                                    bypassPremiumEmojiEntitlement: r,
                                });
                                return (f.set(e, n), !n);
                            }),
                            A = p.concat(I),
                            y = u.guild,
                            _ = A.length > j && null != y && u.isNitroLocked,
                            v = _ && !$.has(y.id);
                        v && A.splice(j - 1);
                        let b = Math.ceil((_ ? A.length + 1 : A.length) / S),
                            O = [];
                        for (let e = 0; e < b; e++) {
                            let t = e * S,
                                n = t + S,
                                l = A.slice(t, n).map((e, t) => ({
                                    type: 0,
                                    emoji: e,
                                    size: h,
                                    isDisabled: f.get(e),
                                    rowIndex: E,
                                    columnIndex: t,
                                    visibleRowIndex: d,
                                    category: u.type,
                                    subCategory:
                                        u.sectionId === N.s.TOP_GUILD_EMOJI
                                            ? (0, C.DA)(J, H, e.id ?? e.uniqueName ?? e.name)
                                            : N.tm.NONE,
                                }));
                            if ((O.push(l), !g)) {
                                if (_ && e === b - 1) {
                                    let t = O[e];
                                    t.push({
                                        type: 1,
                                        guildId: y.id,
                                        name: R.intl.string(R.t.NZI2Zk),
                                        size: h,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: v,
                                    });
                                }
                                (c.push(l.length), s.push(l), d++);
                            }
                            E++;
                        }
                        let T = { ...u, count: m.length, previewEmojis: A.slice(0, 3) };
                        (n.push(T), e.push(g ? 0 : b));
                    }
                    if (null != u)
                        (0 !== u.unlocked.length &&
                            A(u.unlocked, {
                                type: N.s.SEARCH_RESULTS,
                                sectionId: N.s.SEARCH_RESULTS,
                                count: u.unlocked.length,
                                isNitroLocked: !1,
                            }),
                            0 !== u.locked.length &&
                                A(u.locked, {
                                    type: N.s.PREMIUM_UPSELL,
                                    categoryId: N.R2.PREMIUM_UPSELL,
                                    sectionId: N.s.PREMIUM_UPSELL,
                                    count: u.locked.length,
                                    isNitroLocked: !W,
                                }));
                    else {
                        let e = w.includes(N.R2.CUSTOM) ? N.R2.CUSTOM : f.Ay.getCategories()[0];
                        for (let n of w) {
                            if (n === e)
                                for (let e of O) {
                                    let t = o().compact(
                                        e.emojis.map((e) => {
                                            let { id: t } = e;
                                            return U.getById(t);
                                        }),
                                    );
                                    A(t, {
                                        type: N.s.PACK,
                                        pack: e,
                                        sectionId: `pack:${e.id}`,
                                        count: t.length,
                                        isNitroLocked: !r && !z,
                                    });
                                }
                            if (n === N.R2.CUSTOM) {
                                function y(e) {
                                    let l = Z.get(e);
                                    if (null == l) return;
                                    let s = l.filter(
                                        (n) =>
                                            !T.includes(
                                                x.Ay.getEmojiUnavailableReason({
                                                    emoji: n,
                                                    channel: t ?? p.A.getDefaultChannel(e),
                                                    intention: i,
                                                }),
                                            ),
                                    );
                                    if (0 === s.length) return;
                                    let o = I.A.getGuild(e),
                                        c =
                                            !r &&
                                            (X ||
                                                (!W &&
                                                    x.Ay.isEmojiCategoryNitroLocked({
                                                        categoryEmojis: s,
                                                        channel: t,
                                                        intention: i,
                                                    })));
                                    A(s, {
                                        categoryId: n,
                                        guild: o,
                                        type: N.s.GUILD,
                                        sectionId: null != o ? o.id : (0, a.A)(),
                                        count: s.length,
                                        isNitroLocked: c,
                                    });
                                }
                                if ((null != M && y(M.id), (0, v.Re)(i)))
                                    for (let e of V) (null == M || M.id !== e) && y(e);
                            } else if (n === N.R2.TOP_GUILD_EMOJI) {
                                if (null != M) {
                                    let { allEmojis: e } = (0, _.W)({ topEmojis: J, newlyAddedEmojis: H });
                                    e.length > 0 &&
                                        A(e, {
                                            categoryId: n,
                                            guild: I.A.getGuild(M.id),
                                            type: N.s.TOP_GUILD_EMOJI,
                                            sectionId: N.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === N.R2.RECENT) {
                                let e = (i === v.EmojiIntention.REACTION ? K : F).filter(
                                    (e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: i }),
                                );
                                A(e, {
                                    categoryId: n,
                                    type: N.s.RECENT,
                                    sectionId: N.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === N.R2.FAVORITES) {
                                let e = G.filter((e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: i }));
                                0 !== e.length &&
                                    A(e, {
                                        categoryId: n,
                                        type: N.s.FAVORITES,
                                        sectionId: N.s.FAVORITES,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            } else {
                                let e = f.Ay.getByCategory(n);
                                null != e &&
                                    A(e, {
                                        categoryId: n,
                                        type: N.s.UNICODE,
                                        sectionId: n,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            }
                        }
                    }
                }
                return { columnCounts: c, emojiGrid: s, rowCountBySection: e, sectionDescriptors: n };
            }, [U, m, h, g, u, l, Z, $, t, i, r, J, H, W, z, w, M, V, O, K, F, G, X, L]);
        },
    },
);
