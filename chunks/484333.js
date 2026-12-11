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
                    selectedChannel: n,
                    fallbackGuildId: i,
                    onSelectEmoji: l,
                    setUpsellConfigs: r,
                    emojiSelectAnalytics: o,
                    trackEmojiFavorited: a,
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
                                : (a?.(e), (0, u.V4)(s)));
                        if (c !== v.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === v.Am.PREMIUM_LOCKED) {
                                (o?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === v.Am.ROLE_SUBSCRIPTION_LOCKED && s.type === m.i.GUILD) {
                                (o?.(e, c), r({ type: 1, guildId: s.guildId, emojiId: s.id }));
                                return;
                            }
                            c !== v.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (o?.(e), l({ emoji: s, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [n, t, l, r, f, o, a],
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
                w = (0, c.bG)([d.Ay], () => d.Ay.categories),
                L = s.useMemo(() => (O ? f.Ay.getCategories() : w), [w, O]),
                P = (0, c.bG)([I.A], () => I.A.getGuild(t?.getGuildId()), [t]),
                M = t?.getGuildId() ?? n,
                D = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(M), [M]),
                U = (0, j.XI)(M),
                G = (0, j.Fj)(M),
                F = (0, j.QZ)(M),
                { topEmojis: K, newlyAddedEmojis: J } = (0, N.A)(M, l),
                H = (0, c.yK)([A.Ay], () => A.Ay.getFlattenedGuildIds(), []),
                V = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                $ = (0, c.bG)([y.default], () => y.default.getCurrentUser()),
                B = (0, _.ki)($),
                W = (0, _.ki)($, b.PremiumTypes.TIER_2),
                z = (0, E.k0)(),
                Z = D.getGroupedCustomEmoji();
            return s.useMemo(() => {
                let e = [],
                    n = [],
                    s = [],
                    c = [],
                    d = 0,
                    E = 0;
                if (null != D && null != u) {
                    let _ = Math.floor(u / (h + 2 * m)),
                        N = 3 * _;
                    function A(r, a) {
                        let u = k?.(r, a) ?? r,
                            m = new Map(),
                            f = i.has(a.sectionId),
                            [g, p] = o().partition(u, (e) => {
                                let n = x.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: l });
                                return (m.set(e, n), !n);
                            }),
                            I = g.concat(p),
                            A = a.guild,
                            y = I.length > N && null != A && a.isNitroLocked,
                            C = y && !V.has(A.id);
                        C && I.splice(N - 1);
                        let v = Math.ceil((y ? I.length + 1 : I.length) / _),
                            b = [];
                        for (let e = 0; e < v; e++) {
                            let t = e * _,
                                n = t + _,
                                i = I.slice(t, n).map((e, t) => ({
                                    type: 0,
                                    emoji: e,
                                    size: h,
                                    isDisabled: m.get(e),
                                    rowIndex: E,
                                    columnIndex: t,
                                    visibleRowIndex: d,
                                    category: a.type,
                                    subCategory:
                                        a.sectionId === S.s.TOP_GUILD_EMOJI
                                            ? (0, j.DA)(K, J, e.id ?? e.uniqueName ?? e.name)
                                            : S.tm.NONE,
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
                        let O = { ...a, count: u.length, previewEmojis: I.slice(0, 3) };
                        (n.push(O), e.push(f ? 0 : v));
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
                                    isNitroLocked: !B,
                                }));
                    else {
                        let e = L.includes(S.R2.CUSTOM) ? S.R2.CUSTOM : f.Ay.getCategories()[0];
                        for (let n of L) {
                            if (n === e)
                                for (let e of g) {
                                    let t = o().compact(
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
                                function y(e) {
                                    let i = Z.get(e);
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
                                        o =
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
                                        type: S.s.GUILD,
                                        sectionId: null != r ? r.id : (0, a.A)(),
                                        count: s.length,
                                        isNitroLocked: o,
                                    });
                                }
                                if ((null != P && y(P.id), (0, v.Re)(l)))
                                    for (let e of H) (null == P || P.id !== e) && y(e);
                            } else if (n === S.R2.TOP_GUILD_EMOJI) {
                                if (null != P) {
                                    let { allEmojis: e } = (0, C.W)({ topEmojis: K, newlyAddedEmojis: J });
                                    e.length > 0 &&
                                        A(e, {
                                            categoryId: n,
                                            guild: I.A.getGuild(P.id),
                                            type: S.s.TOP_GUILD_EMOJI,
                                            sectionId: S.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === S.R2.RECENT) {
                                let e = (l === v.EmojiIntention.REACTION ? F : G).filter(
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
                                let e = U.filter((e) => !x.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: l }));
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
            }, [D, u, h, m, r, i, Z, V, t, l, K, J, B, W, L, P, H, g, F, G, U, z, k]);
        },
    },
);
