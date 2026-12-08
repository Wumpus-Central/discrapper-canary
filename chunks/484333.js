n(321073);
var i,
    l,
    s = n(582128),
    r = n(435558),
    a = n.n(r),
    o = n(115560),
    c = n(855986),
    u = n(554375),
    d = n(121681),
    m = n(770335),
    f = n(7584),
    h = n(850992),
    g = n(151271),
    E = n(526292),
    I = n(808728),
    p = n(71393),
    A = n(711014),
    x = n(287809),
    y = n(690521),
    j = n(474090),
    _ = n(822123),
    N = n(818645),
    C = n(316884),
    S = n(732139),
    b = n(307731),
    v = n(682901),
    O = n(792996),
    R = (((i = {})[(i.EMOJI = 0)] = "EMOJI"), (i[(i.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), i);
let T = [b.Am.DISALLOW_EXTERNAL, b.Am.DISALLOW_CUSTOM];
var k = (((l = {})[(l.PREMIUM = 0)] = "PREMIUM"), (l[(l.ROLE_SUBSCRIPTION = 1)] = "ROLE_SUBSCRIPTION"), l);
n.d(
    t,
    {},
    {
        Mq: function (e) {
            let {
                    pickerIntention: t,
                    selectedChannel: n,
                    fallbackGuildId: i,
                    onSelectEmoji: l,
                    setUpsellConfigs: r,
                    emojiSelectAnalytics: a,
                    trackEmojiFavorited: o,
                } = e,
                f = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(n?.getGuildId() ?? i), [i, n]);
            return s.useCallback(
                (e, i) => {
                    if (0 === e.type) {
                        let { emoji: s } = e;
                        if (null == s) return;
                        let c = y.Ay.getEmojiUnavailableReason({ emoji: s, channel: n, intention: t });
                        if (i.toggleFavorite)
                            return void (f.isFavoriteEmojiWithoutFetchingLatest(s) || null != c
                                ? (0, u.Sw)(s)
                                : (o?.(e), (0, u.V4)(s)));
                        if (c !== b.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === b.Am.PREMIUM_LOCKED) {
                                (a?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === b.Am.ROLE_SUBSCRIPTION_LOCKED && s.type === m.i.GUILD) {
                                (a?.(e, c), r({ type: 1, guildId: s.guildId, emojiId: s.id }));
                                return;
                            }
                            c !== b.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (a?.(e), l({ emoji: s, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [n, t, l, r, f, a, o],
            );
        },
        a2: k,
        bm: R,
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
                    emojiSearchResults: r,
                    gridWidth: u,
                    emojiPaddingHorizontal: m,
                    emojiSpriteSize: h,
                    pinnedPacks: g,
                    showOnlyUnicode: R,
                    sortSectionEmojis: k,
                } = e,
                L = (0, c.bG)([d.Ay], () => d.Ay.categories),
                P = s.useMemo(() => (R ? f.Ay.getCategories() : L), [L, R]),
                M = (0, c.bG)([p.A], () => p.A.getGuild(t?.getGuildId()), [t]),
                w = t?.getGuildId() ?? n,
                D = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(w), [w]),
                U = (0, _.XI)(w),
                G = (0, _.Fj)(w),
                F = (0, _.QZ)(w),
                { topEmojis: K, newlyAddedEmojis: J } = (0, C.A)(w, l),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                H = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([x.default], () => x.default.getCurrentUser()),
                $ = (0, j.ki)(B),
                W = (0, j.ki)(B, v.PremiumTypes.TIER_2),
                z = (0, E.k0)(),
                X = D.getGroupedCustomEmoji();
            return s.useMemo(() => {
                let e = [],
                    n = [],
                    s = [],
                    c = [],
                    d = 0,
                    E = 0;
                if (null != D && null != u) {
                    let j = Math.floor(u / (h + 2 * m)),
                        C = 3 * j;
                    function A(r, o) {
                        let u = k?.(r, o) ?? r,
                            m = new Map(),
                            f = i.has(o.sectionId),
                            [g, I] = a().partition(u, (e) => {
                                let n = y.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: l });
                                return (m.set(e, n), !n);
                            }),
                            p = g.concat(I),
                            A = o.guild,
                            x = p.length > C && null != A && o.isNitroLocked,
                            N = x && !H.has(A.id);
                        N && p.splice(C - 1);
                        let b = Math.ceil((x ? p.length + 1 : p.length) / j),
                            v = [];
                        for (let e = 0; e < b; e++) {
                            let t = e * j,
                                n = t + j,
                                i = p
                                    .slice(t, n)
                                    .map((e, t) => ({
                                        type: 0,
                                        emoji: e,
                                        size: h,
                                        isDisabled: m.get(e),
                                        rowIndex: E,
                                        columnIndex: t,
                                        visibleRowIndex: d,
                                        category: o.type,
                                        subCategory:
                                            o.sectionId === S.s.TOP_GUILD_EMOJI
                                                ? (0, _.DA)(K, J, e.id ?? e.uniqueName ?? e.name)
                                                : S.tm.NONE,
                                    }));
                            if ((v.push(i), !f)) {
                                if (x && e === b - 1) {
                                    let t = v[e];
                                    t.push({
                                        type: 1,
                                        guildId: A.id,
                                        name: O.intl.string(O.t.NZI2Zk),
                                        size: h,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: N,
                                    });
                                }
                                (c.push(i.length), s.push(i), d++);
                            }
                            E++;
                        }
                        let R = { ...o, count: u.length, previewEmojis: p.slice(0, 3) };
                        (n.push(R), e.push(f ? 0 : b));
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
                                    isNitroLocked: !$,
                                }));
                    else {
                        let e = P.includes(S.R2.CUSTOM) ? S.R2.CUSTOM : f.Ay.getCategories()[0];
                        for (let n of P) {
                            if (n === e)
                                for (let e of g) {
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
                                        isNitroLocked: !W,
                                    });
                                }
                            if (n === S.R2.CUSTOM) {
                                function x(e) {
                                    let i = X.get(e);
                                    if (null == i) return;
                                    let s = i.filter(
                                        (n) =>
                                            !T.includes(
                                                y.Ay.getEmojiUnavailableReason({
                                                    emoji: n,
                                                    channel: t ?? I.A.getDefaultChannel(e),
                                                    intention: l,
                                                }),
                                            ),
                                    );
                                    if (0 === s.length) return;
                                    let r = p.A.getGuild(e),
                                        a =
                                            z ||
                                            (!$ &&
                                                y.Ay.isEmojiCategoryNitroLocked({
                                                    categoryEmojis: s,
                                                    channel: t,
                                                    intention: l,
                                                }));
                                    A(s, {
                                        categoryId: n,
                                        guild: r,
                                        type: S.s.GUILD,
                                        sectionId: null != r ? r.id : (0, o.A)(),
                                        count: s.length,
                                        isNitroLocked: a,
                                    });
                                }
                                if ((null != M && x(M.id), (0, b.Re)(l)))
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
                                let e = (l === b.EmojiIntention.REACTION ? F : G).filter(
                                    (e) => !y.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }),
                                );
                                A(e, {
                                    categoryId: n,
                                    type: S.s.RECENT,
                                    sectionId: S.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === S.R2.FAVORITES) {
                                let e = U.filter((e) => !y.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }));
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
            }, [D, u, h, m, r, i, X, H, t, l, K, J, $, W, P, M, V, g, F, G, U, z, k]);
        },
    },
);
