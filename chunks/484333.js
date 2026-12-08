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
    p = n(808728),
    I = n(71393),
    A = n(711014),
    y = n(287809),
    x = n(690521),
    j = n(474090),
    N = n(822123),
    C = n(818645),
    S = n(316884),
    _ = n(732139),
    v = n(307731),
    b = n(682901),
    R = n(792996),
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
                        let c = x.Ay.getEmojiUnavailableReason({ emoji: s, channel: n, intention: t });
                        if (i.toggleFavorite)
                            return void (f.isFavoriteEmojiWithoutFetchingLatest(s) || null != c
                                ? (0, u.Sw)(s)
                                : (o?.(e), (0, u.V4)(s)));
                        if (c !== v.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === v.Am.PREMIUM_LOCKED) {
                                (a?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === v.Am.ROLE_SUBSCRIPTION_LOCKED && s.type === m.i.GUILD) {
                                (a?.(e, c), r({ type: 1, guildId: s.guildId, emojiId: s.id }));
                                return;
                            }
                            c !== v.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (a?.(e), l({ emoji: s, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [n, t, l, r, f, a, o],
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
                    emojiSearchResults: r,
                    gridWidth: u,
                    emojiPaddingHorizontal: m,
                    emojiSpriteSize: h,
                    pinnedPacks: g,
                    showOnlyUnicode: O,
                    sortSectionEmojis: k,
                } = e,
                L = (0, c.bG)([d.Ay], () => d.Ay.categories),
                P = s.useMemo(() => (O ? f.Ay.getCategories() : L), [L, O]),
                w = (0, c.bG)([I.A], () => I.A.getGuild(t?.getGuildId()), [t]),
                M = t?.getGuildId() ?? n,
                D = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(M), [M]),
                U = (0, N.XI)(M),
                G = (0, N.Fj)(M),
                F = (0, N.QZ)(M),
                { topEmojis: K, newlyAddedEmojis: J } = (0, S.A)(M, l),
                V = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                H = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                $ = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
                B = (0, j.ki)($),
                W = (0, j.ki)($, b.PremiumTypes.TIER_2),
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
                        S = 3 * j;
                    function A(r, o) {
                        let u = k?.(r, o) ?? r,
                            m = new Map(),
                            f = i.has(o.sectionId),
                            [g, p] = a().partition(u, (e) => {
                                let n = x.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: l });
                                return (m.set(e, n), !n);
                            }),
                            I = g.concat(p),
                            A = o.guild,
                            y = I.length > S && null != A && o.isNitroLocked,
                            C = y && !H.has(A.id);
                        C && I.splice(S - 1);
                        let v = Math.ceil((y ? I.length + 1 : I.length) / j),
                            b = [];
                        for (let e = 0; e < v; e++) {
                            let t = e * j,
                                n = t + j,
                                i = I.slice(t, n).map((e, t) => ({
                                    type: 0,
                                    emoji: e,
                                    size: h,
                                    isDisabled: m.get(e),
                                    rowIndex: E,
                                    columnIndex: t,
                                    visibleRowIndex: d,
                                    category: o.type,
                                    subCategory:
                                        o.sectionId === _.s.TOP_GUILD_EMOJI
                                            ? (0, N.DA)(K, J, e.id ?? e.uniqueName ?? e.name)
                                            : _.tm.NONE,
                                }));
                            if ((b.push(i), !f)) {
                                if (y && e === v - 1) {
                                    let t = b[e];
                                    t.push({
                                        type: 1,
                                        guildId: A.id,
                                        name: R.intl.string(R.t.NZI2Zk),
                                        size: h,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: C,
                                    });
                                }
                                (c.push(i.length), s.push(i), d++);
                            }
                            E++;
                        }
                        let O = { ...o, count: u.length, previewEmojis: I.slice(0, 3) };
                        (n.push(O), e.push(f ? 0 : v));
                    }
                    if (null != r)
                        (0 !== r.unlocked.length &&
                            A(r.unlocked, {
                                type: _.s.SEARCH_RESULTS,
                                sectionId: _.s.SEARCH_RESULTS,
                                count: r.unlocked.length,
                                isNitroLocked: !1,
                            }),
                            0 !== r.locked.length &&
                                A(r.locked, {
                                    type: _.s.PREMIUM_UPSELL,
                                    categoryId: _.R2.PREMIUM_UPSELL,
                                    sectionId: _.s.PREMIUM_UPSELL,
                                    count: r.locked.length,
                                    isNitroLocked: !B,
                                }));
                    else {
                        let e = P.includes(_.R2.CUSTOM) ? _.R2.CUSTOM : f.Ay.getCategories()[0];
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
                                        type: _.s.PACK,
                                        pack: e,
                                        sectionId: `pack:${e.id}`,
                                        count: t.length,
                                        isNitroLocked: !W,
                                    });
                                }
                            if (n === _.R2.CUSTOM) {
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
                                    let r = I.A.getGuild(e),
                                        a =
                                            z ||
                                            (!B &&
                                                x.Ay.isEmojiCategoryNitroLocked({
                                                    categoryEmojis: s,
                                                    channel: t,
                                                    intention: l,
                                                }));
                                    A(s, {
                                        categoryId: n,
                                        guild: r,
                                        type: _.s.GUILD,
                                        sectionId: null != r ? r.id : (0, o.A)(),
                                        count: s.length,
                                        isNitroLocked: a,
                                    });
                                }
                                if ((null != w && y(w.id), (0, v.Re)(l)))
                                    for (let e of V) (null == w || w.id !== e) && y(e);
                            } else if (n === _.R2.TOP_GUILD_EMOJI) {
                                if (null != w) {
                                    let { allEmojis: e } = (0, C.W)({ topEmojis: K, newlyAddedEmojis: J });
                                    e.length > 0 &&
                                        A(e, {
                                            categoryId: n,
                                            guild: I.A.getGuild(w.id),
                                            type: _.s.TOP_GUILD_EMOJI,
                                            sectionId: _.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === _.R2.RECENT) {
                                let e = (l === v.EmojiIntention.REACTION ? F : G).filter(
                                    (e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }),
                                );
                                A(e, {
                                    categoryId: n,
                                    type: _.s.RECENT,
                                    sectionId: _.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === _.R2.FAVORITES) {
                                let e = U.filter((e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }));
                                0 !== e.length &&
                                    A(e, {
                                        categoryId: n,
                                        type: _.s.FAVORITES,
                                        sectionId: _.s.FAVORITES,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            } else {
                                let e = f.Ay.getByCategory(n);
                                null != e &&
                                    A(e, {
                                        categoryId: n,
                                        type: _.s.UNICODE,
                                        sectionId: n,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            }
                        }
                    }
                }
                return { columnCounts: c, emojiGrid: s, rowCountBySection: e, sectionDescriptors: n };
            }, [D, u, h, m, r, i, X, H, t, l, K, J, B, W, P, w, V, g, F, G, U, z, k]);
        },
    },
);
