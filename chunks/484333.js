n(321073);
var i,
    s,
    l = n(582128),
    r = n(435558),
    a = n.n(r),
    o = n(115560),
    c = n(855986),
    u = n(554375),
    d = n(121681),
    m = n(770335),
    f = n(7584),
    g = n(850992),
    E = n(151271),
    h = n(526292),
    I = n(808728),
    p = n(71393),
    A = n(711014),
    x = n(287809),
    y = n(690521),
    _ = n(474090),
    j = n(822123),
    N = n(818645),
    C = n(316884),
    S = n(732139),
    b = n(307731),
    v = n(682901),
    O = n(792996),
    T = (((i = {})[(i.EMOJI = 0)] = "EMOJI"), (i[(i.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), i);
let R = [b.Am.DISALLOW_EXTERNAL, b.Am.DISALLOW_CUSTOM];
var L = (((s = {})[(s.PREMIUM = 0)] = "PREMIUM"), (s[(s.ROLE_SUBSCRIPTION = 1)] = "ROLE_SUBSCRIPTION"), s);
n.d(
    t,
    {},
    {
        Mq: function (e) {
            let {
                    pickerIntention: t,
                    selectedChannel: n,
                    fallbackGuildId: i,
                    onSelectEmoji: s,
                    setUpsellConfigs: r,
                    emojiSelectAnalytics: a,
                    trackEmojiFavorited: o,
                } = e,
                f = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(n?.getGuildId() ?? i), [i, n]);
            return l.useCallback(
                (e, i) => {
                    if (0 === e.type) {
                        let { emoji: l } = e;
                        if (null == l) return;
                        let c = y.Ay.getEmojiUnavailableReason({ emoji: l, channel: n, intention: t });
                        if (i.toggleFavorite)
                            return void (f.isFavoriteEmojiWithoutFetchingLatest(l) || null != c
                                ? (0, u.Sw)(l)
                                : (o?.(e), (0, u.V4)(l)));
                        if (c !== b.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === b.Am.PREMIUM_LOCKED) {
                                (a?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === b.Am.ROLE_SUBSCRIPTION_LOCKED && l.type === m.i.GUILD) {
                                (a?.(e, c), r({ type: 1, guildId: l.guildId, emojiId: l.id }));
                                return;
                            }
                            c !== b.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (a?.(e), s({ emoji: l, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [n, t, s, r, f, a, o],
            );
        },
        a2: L,
        bm: T,
        cr: function (e) {
            let { emojiListRef: t } = e,
                n = (0, E.RQ)((e) => e.searchQuery),
                i = l.useCallback((e) => t.current?.scrollToSectionTop(e), [t]);
            return l.useCallback(
                (e) => {
                    "" !== n ? ((0, E.Ri)(""), g.Om.setActiveCategoryIndex(e)) : i(e);
                },
                [i, n],
            );
        },
        wu: function (e) {
            let {
                    channel: t,
                    fallbackGuildId: n,
                    collapsedSections: i,
                    pickerIntention: s,
                    emojiSearchResults: r,
                    gridWidth: u,
                    emojiPaddingHorizontal: m,
                    emojiSpriteSize: g,
                    pinnedPacks: E,
                    showOnlyUnicode: T,
                    sortSectionEmojis: L,
                } = e,
                P = (0, c.bG)([d.Ay], () => d.Ay.categories),
                k = l.useMemo(() => (T ? f.Ay.getCategories() : P), [P, T]),
                M = (0, c.bG)([p.A], () => p.A.getGuild(t?.getGuildId()), [t]),
                w = t?.getGuildId() ?? n,
                D = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(w), [w]),
                U = (0, j.XI)(w),
                G = (0, j.Fj)(w),
                F = (0, j.QZ)(w),
                { topEmojis: K, newlyAddedEmojis: J } = (0, C.A)(w, s),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                H = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([x.default], () => x.default.getCurrentUser()),
                W = (0, _.ki)(B),
                z = (0, _.ki)(B, v.PremiumTypes.TIER_2),
                Z = (0, h.k0)(),
                X = D.getGroupedCustomEmoji();
            return l.useMemo(() => {
                let e = [],
                    n = [],
                    l = [],
                    c = [],
                    d = 0,
                    h = 0;
                if (null != D && null != u) {
                    let _ = Math.floor(u / (g + 2 * m)),
                        C = 3 * _;
                    function A(r, o) {
                        let u = L?.(r, o) ?? r,
                            m = new Map(),
                            f = i.has(o.sectionId),
                            [E, I] = a().partition(u, (e) => {
                                let n = y.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: s });
                                return (m.set(e, n), !n);
                            }),
                            p = E.concat(I),
                            A = o.guild,
                            x = p.length > C && null != A && o.isNitroLocked,
                            N = x && !H.has(A.id);
                        N && p.splice(C - 1);
                        let b = Math.ceil((x ? p.length + 1 : p.length) / _),
                            v = [];
                        for (let e = 0; e < b; e++) {
                            let t = e * _,
                                n = t + _,
                                i = p
                                    .slice(t, n)
                                    .map((e, t) => ({
                                        type: 0,
                                        emoji: e,
                                        size: g,
                                        isDisabled: m.get(e),
                                        rowIndex: h,
                                        columnIndex: t,
                                        visibleRowIndex: d,
                                        category: o.type,
                                        subCategory:
                                            o.sectionId === S.s.TOP_GUILD_EMOJI
                                                ? (0, j.DA)(K, J, e.id ?? e.uniqueName ?? e.name)
                                                : S.tm.NONE,
                                    }));
                            if ((v.push(i), !f)) {
                                if (x && e === b - 1) {
                                    let t = v[e];
                                    t.push({
                                        type: 1,
                                        guildId: A.id,
                                        name: O.intl.string(O.t.NZI2Zk),
                                        size: g,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: N,
                                    });
                                }
                                (c.push(i.length), l.push(i), d++);
                            }
                            h++;
                        }
                        let T = { ...o, count: u.length, previewEmojis: p.slice(0, 3) };
                        (n.push(T), e.push(f ? 0 : b));
                    }
                    if (null != r)
                        (0 !== r.unlocked.length &&
                            A(r.unlocked, {
                                type: S.s.SEARCH_RESULTS,
                                sectionId: S.s.SEARCH_RESULTS,
                                count: r.unlocked.length,
                                isNitroLocked: !1,
                            }),
                            0 !== r.locked.length &&
                                A(r.locked, {
                                    type: S.s.PREMIUM_UPSELL,
                                    categoryId: S.R2.PREMIUM_UPSELL,
                                    sectionId: S.s.PREMIUM_UPSELL,
                                    count: r.locked.length,
                                    isNitroLocked: !W,
                                }));
                    else {
                        let e = k.includes(S.R2.CUSTOM) ? S.R2.CUSTOM : f.Ay.getCategories()[0];
                        for (let n of k) {
                            if (n === e)
                                for (let e of E) {
                                    let t = a().compact(
                                        e.emojis.map((e) => {
                                            let { id: t } = e;
                                            return D.getById(t);
                                        }),
                                    );
                                    A(t, {
                                        type: S.s.PACK,
                                        pack: e,
                                        sectionId: `pack:${e.id}`,
                                        count: t.length,
                                        isNitroLocked: !z,
                                    });
                                }
                            if (n === S.R2.CUSTOM) {
                                function x(e) {
                                    let i = X.get(e);
                                    if (null == i) return;
                                    let l = i.filter(
                                        (n) =>
                                            !R.includes(
                                                y.Ay.getEmojiUnavailableReason({
                                                    emoji: n,
                                                    channel: t ?? I.A.getDefaultChannel(e),
                                                    intention: s,
                                                }),
                                            ),
                                    );
                                    if (0 === l.length) return;
                                    let r = p.A.getGuild(e),
                                        a =
                                            Z ||
                                            (!W &&
                                                y.Ay.isEmojiCategoryNitroLocked({
                                                    categoryEmojis: l,
                                                    channel: t,
                                                    intention: s,
                                                }));
                                    A(l, {
                                        categoryId: n,
                                        guild: r,
                                        type: S.s.GUILD,
                                        sectionId: null != r ? r.id : (0, o.A)(),
                                        count: l.length,
                                        isNitroLocked: a,
                                    });
                                }
                                if ((null != M && x(M.id), (0, b.Re)(s)))
                                    for (let e of V) (null == M || M.id !== e) && x(e);
                            } else if (n === S.R2.TOP_GUILD_EMOJI) {
                                if (null != M) {
                                    let { allEmojis: e } = (0, N.W)({ topEmojis: K, newlyAddedEmojis: J });
                                    e.length > 0 &&
                                        A(e, {
                                            categoryId: n,
                                            guild: p.A.getGuild(M.id),
                                            type: S.s.TOP_GUILD_EMOJI,
                                            sectionId: S.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === S.R2.RECENT) {
                                let e = (s === b.EmojiIntention.REACTION ? F : G).filter(
                                    (e) => !y.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: s }),
                                );
                                A(e, {
                                    categoryId: n,
                                    type: S.s.RECENT,
                                    sectionId: S.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === S.R2.FAVORITES) {
                                let e = U.filter((e) => !y.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: s }));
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
                return { columnCounts: c, emojiGrid: l, rowCountBySection: e, sectionDescriptors: n };
            }, [D, u, g, m, r, i, X, H, t, s, K, J, W, z, k, M, V, E, F, G, U, Z, L]);
        },
    },
);
