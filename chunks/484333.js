n(321073);
var i,
    l,
    s = n(582128),
    r = n(435558),
    o = n.n(r),
    a = n(115560),
    c = n(855986),
    u = n(554375),
    d = n(121681),
    m = n(770335),
    f = n(7584),
    h = n(850992),
    g = n(151271),
    E = n(526292),
    p = n(808728),
    I = n(71393),
    A = n(711014),
    y = n(287809),
    x = n(690521),
    _ = n(474090),
    j = n(822123),
    C = n(818645),
    N = n(316884),
    S = n(732139),
    v = n(307731),
    b = n(682901),
    R = n(146587),
    O = (((i = {})[(i.EMOJI = 0)] = "EMOJI"), (i[(i.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), i);
let T = [v.Am.DISALLOW_EXTERNAL, v.Am.DISALLOW_CUSTOM];
var k = (((l = {})[(l.PREMIUM = 0)] = "PREMIUM"), (l[(l.ROLE_SUBSCRIPTION = 1)] = "ROLE_SUBSCRIPTION"), l);
n.d(
    t,
    {},
    {
        Mq: function (e) {
            let {
                    pickerIntention: t,
                    bypassPremiumEmojiEntitlement: n = !1,
                    selectedChannel: i,
                    fallbackGuildId: l,
                    onSelectEmoji: r,
                    setUpsellConfigs: o,
                    emojiSelectAnalytics: a,
                    trackEmojiFavorited: f,
                } = e,
                h = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(i?.getGuildId() ?? l), [l, i]);
            return s.useCallback(
                (e, l) => {
                    if (0 === e.type) {
                        let { emoji: s } = e;
                        if (null == s) return;
                        let c = x.Ay.getEmojiUnavailableReason({
                            emoji: s,
                            channel: i,
                            intention: t,
                            bypassPremiumEmojiEntitlement: n,
                        });
                        if (l.toggleFavorite)
                            return void (h.isFavoriteEmojiWithoutFetchingLatest(s) || null != c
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
                                (a?.(e), r({ emoji: s, willClose: l.isFinalSelection, isBurst: l.isBurst }));
                        }
                    }
                },
                [i, t, n, r, o, h, a, f],
            );
        },
        a2: k,
        bm: O,
        cr: function (e) {
            let { emojiListRef: t } = e,
                n = (0, g.RQ)((e) => e.searchQuery),
                i = s.useCallback((e) => t.current?.scrollToSectionTop(e), [t]);
            return s.useCallback(
                (e) => {
                    "" !== n ? ((0, g.Ri)(""), h.Om.setActiveCategoryIndex(e)) : i(e);
                },
                [i, n],
            );
        },
        wu: function (e) {
            let {
                    channel: t,
                    fallbackGuildId: n,
                    collapsedSections: i,
                    pickerIntention: l,
                    bypassPremiumEmojiEntitlement: r = !1,
                    emojiSearchResults: u,
                    gridWidth: m,
                    emojiPaddingHorizontal: h,
                    emojiSpriteSize: g,
                    pinnedPacks: O,
                    showOnlyUnicode: k,
                    sortSectionEmojis: w,
                } = e,
                L = (0, c.bG)([d.Ay], () => d.Ay.categories),
                P = s.useMemo(() => (k ? f.Ay.getCategories() : L), [L, k]),
                M = (0, c.bG)([I.A], () => I.A.getGuild(t?.getGuildId()), [t]),
                D = t?.getGuildId() ?? n,
                U = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(D), [D]),
                G = (0, j.XI)(D),
                F = (0, j.Fj)(D),
                K = (0, j.QZ)(D),
                { topEmojis: J, newlyAddedEmojis: H } = (0, N.A)(D, l),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                $ = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
                W = (0, _.ki)(B),
                z = (0, _.ki)(B, b.PremiumTypes.TIER_2),
                Z = (0, E.k0)(),
                X = U.getGroupedCustomEmoji();
            return s.useMemo(() => {
                let e = [],
                    n = [],
                    s = [],
                    c = [],
                    d = 0,
                    E = 0;
                if (null != U && null != m) {
                    let _ = Math.floor(m / (g + 2 * h)),
                        N = 3 * _;
                    function A(a, u) {
                        let m = w?.(a, u) ?? a,
                            f = new Map(),
                            h = i.has(u.sectionId),
                            [p, I] = o().partition(m, (e) => {
                                let n = x.Ay.isEmojiDisabled({
                                    emoji: e,
                                    channel: t,
                                    intention: l,
                                    bypassPremiumEmojiEntitlement: r,
                                });
                                return (f.set(e, n), !n);
                            }),
                            A = p.concat(I),
                            y = u.guild,
                            C = A.length > N && null != y && u.isNitroLocked,
                            v = C && !$.has(y.id);
                        v && A.splice(N - 1);
                        let b = Math.ceil((C ? A.length + 1 : A.length) / _),
                            O = [];
                        for (let e = 0; e < b; e++) {
                            let t = e * _,
                                n = t + _,
                                i = A.slice(t, n).map((e, t) => ({
                                    type: 0,
                                    emoji: e,
                                    size: g,
                                    isDisabled: f.get(e),
                                    rowIndex: E,
                                    columnIndex: t,
                                    visibleRowIndex: d,
                                    category: u.type,
                                    subCategory:
                                        u.sectionId === S.s.TOP_GUILD_EMOJI
                                            ? (0, j.DA)(J, H, e.id ?? e.uniqueName ?? e.name)
                                            : S.tm.NONE,
                                }));
                            if ((O.push(i), !h)) {
                                if (C && e === b - 1) {
                                    let t = O[e];
                                    t.push({
                                        type: 1,
                                        guildId: y.id,
                                        name: R.intl.string(R.t.NZI2Zk),
                                        size: g,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: v,
                                    });
                                }
                                (c.push(i.length), s.push(i), d++);
                            }
                            E++;
                        }
                        let T = { ...u, count: m.length, previewEmojis: A.slice(0, 3) };
                        (n.push(T), e.push(h ? 0 : b));
                    }
                    if (null != u)
                        (0 !== u.unlocked.length &&
                            A(u.unlocked, {
                                type: S.s.SEARCH_RESULTS,
                                sectionId: S.s.SEARCH_RESULTS,
                                count: u.unlocked.length,
                                isNitroLocked: !1,
                            }),
                            0 !== u.locked.length &&
                                A(u.locked, {
                                    type: S.s.PREMIUM_UPSELL,
                                    categoryId: S.R2.PREMIUM_UPSELL,
                                    sectionId: S.s.PREMIUM_UPSELL,
                                    count: u.locked.length,
                                    isNitroLocked: !W,
                                }));
                    else {
                        let e = P.includes(S.R2.CUSTOM) ? S.R2.CUSTOM : f.Ay.getCategories()[0];
                        for (let n of P) {
                            if (n === e)
                                for (let e of O) {
                                    let t = o().compact(
                                        e.emojis.map((e) => {
                                            let { id: t } = e;
                                            return U.getById(t);
                                        }),
                                    );
                                    A(t, {
                                        type: S.s.PACK,
                                        pack: e,
                                        sectionId: `pack:${e.id}`,
                                        count: t.length,
                                        isNitroLocked: !r && !z,
                                    });
                                }
                            if (n === S.R2.CUSTOM) {
                                function y(e) {
                                    let i = X.get(e);
                                    if (null == i) return;
                                    let s = i.filter(
                                        (n) =>
                                            !T.includes(
                                                x.Ay.getEmojiUnavailableReason({
                                                    emoji: n,
                                                    channel: t ?? p.A.getDefaultChannel(e),
                                                    intention: l,
                                                }),
                                            ),
                                    );
                                    if (0 === s.length) return;
                                    let o = I.A.getGuild(e),
                                        c =
                                            !r &&
                                            (Z ||
                                                (!W &&
                                                    x.Ay.isEmojiCategoryNitroLocked({
                                                        categoryEmojis: s,
                                                        channel: t,
                                                        intention: l,
                                                    })));
                                    A(s, {
                                        categoryId: n,
                                        guild: o,
                                        type: S.s.GUILD,
                                        sectionId: null != o ? o.id : (0, a.A)(),
                                        count: s.length,
                                        isNitroLocked: c,
                                    });
                                }
                                if ((null != M && y(M.id), (0, v.Re)(l)))
                                    for (let e of V) (null == M || M.id !== e) && y(e);
                            } else if (n === S.R2.TOP_GUILD_EMOJI) {
                                if (null != M) {
                                    let { allEmojis: e } = (0, C.W)({ topEmojis: J, newlyAddedEmojis: H });
                                    e.length > 0 &&
                                        A(e, {
                                            categoryId: n,
                                            guild: I.A.getGuild(M.id),
                                            type: S.s.TOP_GUILD_EMOJI,
                                            sectionId: S.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === S.R2.RECENT) {
                                let e = (l === v.EmojiIntention.REACTION ? K : F).filter(
                                    (e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }),
                                );
                                A(e, {
                                    categoryId: n,
                                    type: S.s.RECENT,
                                    sectionId: S.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === S.R2.FAVORITES) {
                                let e = G.filter((e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }));
                                0 !== e.length &&
                                    A(e, {
                                        categoryId: n,
                                        type: S.s.FAVORITES,
                                        sectionId: S.s.FAVORITES,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            } else {
                                let e = f.Ay.getByCategory(n);
                                null != e &&
                                    A(e, {
                                        categoryId: n,
                                        type: S.s.UNICODE,
                                        sectionId: n,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            }
                        }
                    }
                }
                return { columnCounts: c, emojiGrid: s, rowCountBySection: e, sectionDescriptors: n };
            }, [U, m, g, h, u, i, X, $, t, l, r, J, H, W, z, P, M, V, O, K, F, G, Z, w]);
        },
    },
);
