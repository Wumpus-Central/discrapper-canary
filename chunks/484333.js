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
    E = n(850992),
    h = n(151271),
    g = n(526292),
    I = n(808728),
    p = n(71393),
    A = n(711014),
    _ = n(287809),
    y = n(690521),
    x = n(474090),
    N = n(822123),
    j = n(818645),
    C = n(316884),
    S = n(732139),
    v = n(307731),
    b = n(682901),
    O = n(792996),
    T = (((i = {})[(i.EMOJI = 0)] = "EMOJI"), (i[(i.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), i);
let R = [v.Am.DISALLOW_EXTERNAL, v.Am.DISALLOW_CUSTOM];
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
                        if (c !== v.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === v.Am.PREMIUM_LOCKED) {
                                (a?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === v.Am.ROLE_SUBSCRIPTION_LOCKED && l.type === m.i.GUILD) {
                                (a?.(e, c), r({ type: 1, guildId: l.guildId, emojiId: l.id }));
                                return;
                            }
                            c !== v.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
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
                n = (0, h.RQ)((e) => e.searchQuery),
                i = l.useCallback((e) => t.current?.scrollToSectionTop(e), [t]);
            return l.useCallback(
                (e) => {
                    "" !== n ? ((0, h.Ri)(""), E.Om.setActiveCategoryIndex(e)) : i(e);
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
                    emojiSpriteSize: E,
                    pinnedPacks: h,
                    showOnlyUnicode: T,
                    sortSectionEmojis: L,
                } = e,
                P = (0, c.bG)([d.Ay], () => d.Ay.categories),
                k = l.useMemo(() => (T ? f.Ay.getCategories() : P), [P, T]),
                M = (0, c.bG)([p.A], () => p.A.getGuild(t?.getGuildId()), [t]),
                D = t?.getGuildId() ?? n,
                w = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(D), [D]),
                U = (0, N.XI)(D),
                G = (0, N.Fj)(D),
                F = (0, N.QZ)(D),
                { topEmojis: K, newlyAddedEmojis: J } = (0, C.A)(D, s),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                H = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([_.default], () => _.default.getCurrentUser()),
                W = (0, x.ki)(B),
                z = (0, x.ki)(B, b.PremiumTypes.TIER_2),
                Z = (0, g.k0)(),
                X = w.getGroupedCustomEmoji();
            return l.useMemo(() => {
                let e = [],
                    n = [],
                    l = [],
                    c = [],
                    d = 0,
                    g = 0;
                if (null != w && null != u) {
                    let x = Math.floor(u / (E + 2 * m)),
                        C = 3 * x;
                    function A(r, o) {
                        let u = L?.(r, o) ?? r,
                            m = new Map(),
                            f = i.has(o.sectionId),
                            [h, I] = a().partition(u, (e) => {
                                let n = y.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: s });
                                return (m.set(e, n), !n);
                            }),
                            p = h.concat(I),
                            A = o.guild,
                            _ = p.length > C && null != A && o.isNitroLocked,
                            j = _ && !H.has(A.id);
                        j && p.splice(C - 1);
                        let v = Math.ceil((_ ? p.length + 1 : p.length) / x),
                            b = [];
                        for (let e = 0; e < v; e++) {
                            let t = e * x,
                                n = t + x,
                                i = p
                                    .slice(t, n)
                                    .map((e, t) => ({
                                        type: 0,
                                        emoji: e,
                                        size: E,
                                        isDisabled: m.get(e),
                                        rowIndex: g,
                                        columnIndex: t,
                                        visibleRowIndex: d,
                                        category: o.type,
                                        subCategory:
                                            o.sectionId === S.s.TOP_GUILD_EMOJI
                                                ? (0, N.DA)(K, J, e.id ?? e.uniqueName ?? e.name)
                                                : S.tm.NONE,
                                    }));
                            if ((b.push(i), !f)) {
                                if (_ && e === v - 1) {
                                    let t = b[e];
                                    t.push({
                                        type: 1,
                                        guildId: A.id,
                                        name: O.intl.string(O.t.NZI2Zk),
                                        size: E,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: j,
                                    });
                                }
                                (c.push(i.length), l.push(i), d++);
                            }
                            g++;
                        }
                        let T = { ...o, count: u.length, previewEmojis: p.slice(0, 3) };
                        (n.push(T), e.push(f ? 0 : v));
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
                                for (let e of h) {
                                    let t = a().compact(
                                        e.emojis.map((e) => {
                                            let { id: t } = e;
                                            return w.getById(t);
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
                                function _(e) {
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
                                if ((null != M && _(M.id), (0, v.Re)(s)))
                                    for (let e of V) (null == M || M.id !== e) && _(e);
                            } else if (n === S.R2.TOP_GUILD_EMOJI) {
                                if (null != M) {
                                    let { allEmojis: e } = (0, j.W)({ topEmojis: K, newlyAddedEmojis: J });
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
                                let e = (s === v.EmojiIntention.REACTION ? F : G).filter(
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
            }, [w, u, E, m, r, i, X, H, t, s, K, J, W, z, k, M, V, h, F, G, U, Z, L]);
        },
    },
);
