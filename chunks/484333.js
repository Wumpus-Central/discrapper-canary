n(321073);
var i,
    s,
    l = n(582128),
    r = n(435558),
    o = n.n(r),
    a = n(115560),
    c = n(855986),
    u = n(554375),
    d = n(121681),
    m = n(770335),
    E = n(7584),
    f = n(850992),
    I = n(151271),
    g = n(526292),
    h = n(808728),
    A = n(71393),
    p = n(711014),
    N = n(287809),
    _ = n(690521),
    C = n(474090),
    j = n(822123),
    y = n(818645),
    x = n(316884),
    S = n(732139),
    O = n(307731),
    b = n(682901),
    v = n(792996),
    T = (((i = {})[(i.EMOJI = 0)] = "EMOJI"), (i[(i.EXPAND_OR_COLLAPSE_EMOJIS = 1)] = "EXPAND_OR_COLLAPSE_EMOJIS"), i);
let R = [O.Am.DISALLOW_EXTERNAL, O.Am.DISALLOW_CUSTOM];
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
                    emojiSelectAnalytics: o,
                    trackEmojiFavorited: a,
                } = e,
                E = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(n?.getGuildId() ?? i), [i, n]);
            return l.useCallback(
                (e, i) => {
                    if (0 === e.type) {
                        let { emoji: l } = e;
                        if (null == l) return;
                        let c = _.Ay.getEmojiUnavailableReason({ emoji: l, channel: n, intention: t });
                        if (i.toggleFavorite)
                            return void (E.isFavoriteEmojiWithoutFetchingLatest(l) || null != c
                                ? (0, u.Sw)(l)
                                : (a?.(e), (0, u.V4)(l)));
                        if (c !== O.Am.GUILD_SUBSCRIPTION_UNAVAILABLE) {
                            if (c === O.Am.PREMIUM_LOCKED) {
                                (o?.(e, c), r({ type: 0, emojiDescriptor: e }));
                                return;
                            }
                            if (c === O.Am.ROLE_SUBSCRIPTION_LOCKED && l.type === m.i.GUILD) {
                                (o?.(e, c), r({ type: 1, guildId: l.guildId, emojiId: l.id }));
                                return;
                            }
                            c !== O.Am.ROLE_SUBSCRIPTION_UNAVAILABLE &&
                                (o?.(e), s({ emoji: l, willClose: i.isFinalSelection, isBurst: i.isBurst }));
                        }
                    }
                },
                [n, t, s, r, E, o, a],
            );
        },
        a2: L,
        bm: T,
        cr: function (e) {
            let { emojiListRef: t } = e,
                n = (0, I.RQ)((e) => e.searchQuery),
                i = l.useCallback((e) => t.current?.scrollToSectionTop(e), [t]);
            return l.useCallback(
                (e) => {
                    "" !== n ? ((0, I.Ri)(""), f.Om.setActiveCategoryIndex(e)) : i(e);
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
                    emojiSpriteSize: f,
                    pinnedPacks: I,
                    showOnlyUnicode: T,
                    sortSectionEmojis: L,
                } = e,
                P = (0, c.bG)([d.Ay], () => d.Ay.categories),
                M = l.useMemo(() => (T ? E.Ay.getCategories() : P), [P, T]),
                D = (0, c.bG)([A.A], () => A.A.getGuild(t?.getGuildId()), [t]),
                w = t?.getGuildId() ?? n,
                k = (0, c.bG)([d.Ay], () => d.Ay.getDisambiguatedEmojiContext(w), [w]),
                U = (0, j.XI)(w),
                G = (0, j.Fj)(w),
                F = (0, j.QZ)(w),
                { topEmojis: J, newlyAddedEmojis: K } = (0, x.A)(w, s),
                V = (0, c.yK)([p.Ay], () => p.Ay.getFlattenedGuildIds(), []),
                H = (0, c.bG)([d.Ay], () => d.Ay.expandedSectionsByGuildIds),
                B = (0, c.bG)([N.default], () => N.default.getCurrentUser()),
                W = (0, C.ki)(B),
                z = (0, C.ki)(B, b.PremiumTypes.TIER_2),
                X = (0, g.k0)(),
                Z = k.getGroupedCustomEmoji();
            return l.useMemo(() => {
                let e = [],
                    n = [],
                    l = [],
                    c = [],
                    d = 0,
                    g = 0;
                if (null != k && null != u) {
                    let C = Math.floor(u / (f + 2 * m)),
                        x = 3 * C;
                    function p(r, a) {
                        let u = L?.(r, a) ?? r,
                            m = new Map(),
                            E = i.has(a.sectionId),
                            [I, h] = o().partition(u, (e) => {
                                let n = _.Ay.isEmojiDisabled({ emoji: e, channel: t, intention: s });
                                return (m.set(e, n), !n);
                            }),
                            A = I.concat(h),
                            p = a.guild,
                            N = A.length > x && null != p && a.isNitroLocked,
                            y = N && !H.has(p.id);
                        y && A.splice(x - 1);
                        let O = Math.ceil((N ? A.length + 1 : A.length) / C),
                            b = [];
                        for (let e = 0; e < O; e++) {
                            let t = e * C,
                                n = t + C,
                                i = A.slice(t, n).map((e, t) => ({
                                    type: 0,
                                    emoji: e,
                                    size: f,
                                    isDisabled: m.get(e),
                                    rowIndex: g,
                                    columnIndex: t,
                                    visibleRowIndex: d,
                                    category: a.type,
                                    subCategory:
                                        a.sectionId === S.s.TOP_GUILD_EMOJI
                                            ? (0, j.DA)(J, K, e.id ?? e.uniqueName ?? e.name)
                                            : S.tm.NONE,
                                }));
                            if ((b.push(i), !E)) {
                                if (N && e === O - 1) {
                                    let t = b[e];
                                    t.push({
                                        type: 1,
                                        guildId: p.id,
                                        name: v.intl.string(v.t.NZI2Zk),
                                        size: f,
                                        rowIndex: e,
                                        columnIndex: t.length,
                                        visibleRowIndex: d,
                                        sectionCollapsedToThreeRows: y,
                                    });
                                }
                                (c.push(i.length), l.push(i), d++);
                            }
                            g++;
                        }
                        let T = { ...a, count: u.length, previewEmojis: A.slice(0, 3) };
                        (n.push(T), e.push(E ? 0 : O));
                    }
                    if (null != r)
                        (0 !== r.unlocked.length &&
                            p(r.unlocked, {
                                type: S.s.SEARCH_RESULTS,
                                sectionId: S.s.SEARCH_RESULTS,
                                count: r.unlocked.length,
                                isNitroLocked: !1,
                            }),
                            0 !== r.locked.length &&
                                p(r.locked, {
                                    type: S.s.PREMIUM_UPSELL,
                                    categoryId: S.R2.PREMIUM_UPSELL,
                                    sectionId: S.s.PREMIUM_UPSELL,
                                    count: r.locked.length,
                                    isNitroLocked: !W,
                                }));
                    else {
                        let e = M.includes(S.R2.CUSTOM) ? S.R2.CUSTOM : E.Ay.getCategories()[0];
                        for (let n of M) {
                            if (n === e)
                                for (let e of I) {
                                    let t = o().compact(
                                        e.emojis.map((e) => {
                                            let { id: t } = e;
                                            return k.getById(t);
                                        }),
                                    );
                                    p(t, {
                                        type: S.s.PACK,
                                        pack: e,
                                        sectionId: `pack:${e.id}`,
                                        count: t.length,
                                        isNitroLocked: !z,
                                    });
                                }
                            if (n === S.R2.CUSTOM) {
                                function N(e) {
                                    let i = Z.get(e);
                                    if (null == i) return;
                                    let l = i.filter(
                                        (n) =>
                                            !R.includes(
                                                _.Ay.getEmojiUnavailableReason({
                                                    emoji: n,
                                                    channel: t ?? h.A.getDefaultChannel(e),
                                                    intention: s,
                                                }),
                                            ),
                                    );
                                    if (0 === l.length) return;
                                    let r = A.A.getGuild(e),
                                        o =
                                            X ||
                                            (!W &&
                                                _.Ay.isEmojiCategoryNitroLocked({
                                                    categoryEmojis: l,
                                                    channel: t,
                                                    intention: s,
                                                }));
                                    p(l, {
                                        categoryId: n,
                                        guild: r,
                                        type: S.s.GUILD,
                                        sectionId: null != r ? r.id : (0, a.A)(),
                                        count: l.length,
                                        isNitroLocked: o,
                                    });
                                }
                                if ((null != D && N(D.id), (0, O.Re)(s)))
                                    for (let e of V) (null == D || D.id !== e) && N(e);
                            } else if (n === S.R2.TOP_GUILD_EMOJI) {
                                if (null != D) {
                                    let { allEmojis: e } = (0, y.W)({ topEmojis: J, newlyAddedEmojis: K });
                                    e.length > 0 &&
                                        p(e, {
                                            categoryId: n,
                                            guild: A.A.getGuild(D.id),
                                            type: S.s.TOP_GUILD_EMOJI,
                                            sectionId: S.s.TOP_GUILD_EMOJI,
                                            count: e.length,
                                            isNitroLocked: !1,
                                        });
                                }
                            } else if (n === S.R2.RECENT) {
                                let e = (s === O.EmojiIntention.REACTION ? F : G).filter(
                                    (e) => !_.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: s }),
                                );
                                p(e, {
                                    categoryId: n,
                                    type: S.s.RECENT,
                                    sectionId: S.s.RECENT,
                                    count: e.length,
                                    isNitroLocked: !1,
                                });
                            } else if (n === S.R2.FAVORITES) {
                                let e = U.filter((e) => !_.Ay.isEmojiFiltered({ emoji: e, channel: t, intention: s }));
                                0 !== e.length &&
                                    p(e, {
                                        categoryId: n,
                                        type: S.s.FAVORITES,
                                        sectionId: S.s.FAVORITES,
                                        count: e.length,
                                        isNitroLocked: !1,
                                    });
                            } else {
                                let e = E.Ay.getByCategory(n);
                                null != e &&
                                    p(e, {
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
            }, [k, u, f, m, r, i, Z, H, t, s, J, K, W, z, M, D, V, I, F, G, U, X, L]);
        },
    },
);
