(n(667532), n(321073));
var i = n(582128),
    r = n(435558),
    a = n(115560),
    s = n(855986),
    l = n(149468),
    o = n(121681),
    d = n(7584),
    c = n(17591),
    u = n(850992),
    _ = n(607180),
    E = n(594061),
    A = n(71393),
    f = n(711014),
    h = n(287809),
    I = n(129230),
    p = n(927813),
    m = n(690521),
    g = n(474090),
    T = n(818645),
    S = n(316884),
    N = n(732139),
    C = n(652215),
    O = n(307731),
    R = n(698279),
    y = n(682901),
    L = n(146587);
let b = /-/g;
function D(e) {
    switch (e) {
        case O.EmojiIntention.REACTION:
            return C.I4_.EMOJI_REACTION;
        case O.EmojiIntention.AUTO_SUGGESTION:
            return C.I4_.EMOJI_AUTO_SUGGESTION;
        default:
            return C.I4_.EMOJI;
    }
}
function v(e) {
    return null != e && "" !== e ? { load_id: e } : {};
}
function P(e) {
    return (
        i.useEffect(() => {
            E.bW.loadIfNecessary();
        }, []),
        (0, s.yK)([o.Ay], () => o.Ay.getDisambiguatedEmojiContext(e).getFrequentlyUsedEmojisWithoutFetchingLatest())
    );
}
function M(e) {
    return (
        i.useEffect(() => {
            E.bW.loadIfNecessary();
        }, []),
        (0, s.yK)([o.Ay], () =>
            o.Ay.getDisambiguatedEmojiContext(e).getFrequentlyUsedReactionEmojisWithoutFetchingLatest(),
        )
    );
}
function U(e) {
    return (
        i.useEffect(() => {
            E.bW.loadIfNecessary();
        }, []),
        (0, s.yK)([o.Ay], () => o.Ay.getDisambiguatedEmojiContext(e).favoriteEmojisWithoutFetchingLatest)
    );
}
((0, r.throttle)(
    (e) => {
        let { emojiSuggestions: t, analyticsLocation: n } = e;
        l.Ay.trackWithMetadata(C.HAw.AUTO_SUGGEST_DISPLAYED, {
            suggestion_type: C.ndy.EMOJI,
            suggestion_quantity: t.results.length,
            custom_quantity: t.results.filter((e) => {
                let { emoji: t } = e;
                return null != t.id;
            }).length,
            load_id: t.loadId,
            location: n,
        });
    },
    p.A.Millis.HALF_SECOND,
    { leading: !1, trailing: !0 },
),
    n.d(
        t,
        {},
        {
            C5: function (e) {
                let { emoji: t, location: n } = e,
                    i = t.uniqueName ?? t.name;
                l.Ay.trackWithMetadata(C.HAw.EXPRESSION_FAVORITED, {
                    location: n,
                    expression_type: R.kx.EMOJI,
                    expression_id: t.id,
                    expression_name: i,
                    expression_guild_id: t.guildId,
                    is_custom: null != t.id,
                    is_animated: t.animated,
                });
            },
            CQ: function () {
                return d.Ay.getCategories().map((e) => ({ type: N.s.UNICODE, id: e, name: e, isNitroLocked: !1 }));
            },
            D6: function (e) {
                return (
                    i.useEffect(() => {
                        E.bW.loadIfNecessary();
                    }, []),
                    (0, s.yK)([o.Ay], () =>
                        o.Ay.getDisambiguatedEmojiContext(e).getEmojiInPriorityOrderWithoutFetchingLatest(),
                    )
                );
            },
            DA: function (e, t, n) {
                if (null == n) return N.tm.NONE;
                let i = e.map((e) => e.id ?? e.uniqueName ?? e.name),
                    r = t.map((e) => e.id);
                return i.includes(n) ? N.tm.TOP_GUILD_EMOJI : r.includes(n) ? N.tm.NEWLY_ADDED_EMOJI : N.tm.NONE;
            },
            EG: function (e, t) {
                ((0, _.S6)(),
                    l.Ay.trackWithMetadata(C.HAw.SEARCH_STARTED, {
                        ...(0, _.v9)(),
                        search_type: D(t),
                        location: e,
                        ...v(u.Om.getAnalyticsId()),
                    }));
            },
            Fj: P,
            Nu: function (e, t) {
                switch (e) {
                    case N.R2.TOP_GUILD_EMOJI:
                        return L.intl.formatToPlainString(L.t.W6Wi1X, { guildName: t });
                    case N.R2.RECENT:
                        return L.intl.string(L.t["5TvaSm"]);
                    case N.R2.FAVORITES:
                        return L.intl.string(L.t.y3LQCG);
                    case N.R2.ACTIVITY:
                        return L.intl.string(L.t.O783tR);
                    case N.R2.FLAGS:
                        return L.intl.string(L.t.vvaizu);
                    case N.R2.FOOD:
                        return L.intl.string(L.t.ldm9aY);
                    case N.R2.NATURE:
                        return L.intl.string(L.t.egIBDH);
                    case N.R2.OBJECTS:
                        return L.intl.string(L.t.gWm7Mk);
                    case N.R2.PEOPLE:
                        return L.intl.string(L.t.GX594D);
                    case N.R2.SYMBOLS:
                        return L.intl.string(L.t.QXMYAb);
                    case N.R2.TRAVEL:
                        return L.intl.string(L.t.w33hIP);
                    case N.R2.PREMIUM_UPSELL:
                        return L.intl.string(L.t.pAF6xE);
                    default:
                        return t ?? e;
                }
            },
            O7: function (e, t) {
                return (
                    i.useEffect(() => {
                        E.bW.loadIfNecessary();
                    }, []),
                    (0, s.bG)(
                        [o.Ay],
                        () => null != t && o.Ay.getDisambiguatedEmojiContext(e).isFavoriteEmojiWithoutFetchingLatest(t),
                    )
                );
            },
            QZ: M,
            V$: function (e) {
                let { intention: t, location: n } = e,
                    i = (0, a.A)().replace(b, "");
                (u.Om.setAnalyticsId(i),
                    l.Ay.trackWithMetadata(C.HAw.SEARCH_OPENED, {
                        ...(0, _.v9)(),
                        search_type: D(t),
                        load_id: i,
                        location: n,
                    }));
            },
            Wf: function (e) {
                let {
                    emoji: t,
                    emojiSuggestions: n,
                    searchQuery: i,
                    isLocked: r,
                    location: a,
                    intention: s,
                    index: o,
                    messageId: d,
                } = e;
                (0, _.Kh)();
                let c = t.uniqueName ?? t.name,
                    E = D(s);
                l.Ay.trackWithMetadata(C.HAw.SEARCH_RESULT_SELECTED, {
                    ...(0, _.v9)(),
                    search_type: E,
                    location: a,
                    expression_guild_id: t.guildId,
                    emoji_id: t.id,
                    emoji_name: c,
                    is_custom: null != t.id,
                    is_animated: t.animated,
                    is_locked: r,
                    query: i,
                    index_num: o,
                    ...v(n?.loadId ?? u.Om.getAnalyticsId()),
                    total_results: n?.results?.length,
                    emoji_suggestion_ids: n?.results
                        ?.map((e) => {
                            let { emoji: t } = e;
                            return t.id;
                        })
                        .filter((e) => null != e),
                    message_id: d,
                });
            },
            Wi: function (e) {
                let { totalResults: t, numEmojiLocked: n, location: i, searchQuery: r, intention: a, loadId: s } = e;
                l.Ay.trackWithMetadata(C.HAw.SEARCH_RESULT_VIEWED, {
                    ...(0, _.v9)(),
                    search_type: D(a),
                    total_results: t,
                    num_results_locked: n,
                    query: r,
                    location: i,
                    ...v(s),
                });
            },
            XI: U,
            _7: function (e) {
                let t,
                    {
                        emoji: n,
                        location: i,
                        pickerIntention: r,
                        category: a,
                        subCategory: s = N.tm.NONE,
                        position: o,
                        newlyAddedHighlight: d,
                        isBurstReaction: c,
                        messageId: u,
                        lockedReason: E,
                        visibleRowIndex: A,
                    } = e;
                switch (((0, _.Kh)(), r)) {
                    case O.EmojiIntention.REACTION:
                        t = c ? y.e.EMOJI_PICKER_SUPER_REACTION_EMOJI_CLICKED : y.e.EMOJI_PICKER_REACTION_EMOJI_CLICKED;
                        break;
                    case O.EmojiIntention.STATUS:
                        t = y.e.EMOJI_PICKER_STATUS_EMOJI_CLICKED;
                        break;
                    default:
                        t = y.e.EMOJI_PICKER_EMOJI_CLICKED;
                }
                let f = n.uniqueName ?? n.name;
                l.Ay.trackWithMetadata(
                    null != E
                        ? C.HAw.EXPRESSION_PICKER_LOCKED_EXPRESSION_SELECTED
                        : C.HAw.EXPRESSION_PICKER_EXPRESSION_SELECTED,
                    {
                        type: t,
                        location: i,
                        expression_id: n.id,
                        expression_name: f,
                        expression_guild_id: n.guildId,
                        is_custom: null != n.id,
                        is_animated: n.animated,
                        expression_picker_section: a,
                        expression_section: s?.toString(),
                        emoji_position: o,
                        newly_added_highlight: d,
                        is_burst: c,
                        message_id: u,
                        ...(null != E && { locked_reason: O.Am[E], visible_row_index: A }),
                    },
                );
            },
            bo: function (e) {
                let { location: t, searchQuery: n, intention: i, loadId: r } = e;
                l.Ay.trackWithMetadata(C.HAw.SEARCH_RESULT_EMPTY, {
                    ...(0, _.v9)(),
                    search_type: D(i),
                    query: n,
                    location: t,
                    ...v(r),
                });
            },
            sL: function (e, t, n) {
                let { showOnlyUnicode: r = !1, bypassPremiumEmojiEntitlement: a = !1 } =
                    arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                i.useEffect(() => {
                    E.bW.loadIfNecessary();
                }, []);
                let l = (0, O.Re)(n);
                return (0, s.bG)(
                    [o.Ay],
                    () => {
                        let i = e.replace(/^:/, "").replace(/:$/, "");
                        return "" === i
                            ? null
                            : o.Ay.searchWithoutFetchingLatest({
                                  channel: t,
                                  query: i,
                                  count: 0,
                                  intention: n,
                                  includeExternalGuilds: l,
                                  showOnlyUnicode: r,
                                  bypassPremiumEmojiEntitlement: a,
                              });
                    },
                    [e, t, n, l, r, a],
                    s.My,
                );
            },
            ss: function (e, t) {
                let {
                    guildId: n = t?.getGuildId(),
                    bypassPremiumEmojiEntitlement: r = !1,
                    suggestedEmojis: a,
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                (0, c.V)(n);
                let l = (0, O.Re)(e),
                    d = P(n),
                    u = M(n),
                    _ = U(n),
                    { topEmojis: E, newlyAddedEmojis: I } = (0, S.A)(n, e),
                    { allEmojis: p } = (0, T.A)({ topEmojis: E, newlyAddedEmojis: I }),
                    C = (0, s.bG)([o.Ay], () => o.Ay.getDisambiguatedEmojiContext(n), [n]),
                    R = (0, s.bG)([A.A], () => A.A.getGuild(n)?.name),
                    y = (0, s.bG)([h.default], () => h.default.getCurrentUser()),
                    b = (0, g.ki)(y),
                    D = i.useMemo(() => {
                        let i = C.getGroupedCustomEmoji(),
                            a = f.Ay.getFlattenedGuildIds(),
                            s = [];
                        function c(i) {
                            return m.Ay.getEmojiUnavailableReasons({
                                categoryEmojis: i,
                                channel: t,
                                guildId: n,
                                intention: e,
                                bypassPremiumEmojiEntitlement: r,
                            });
                        }
                        return (
                            !(function (e, t) {
                                for (let r of e) {
                                    let e;
                                    if ((t === N.s.GUILD && (e = A.A.getGuild(r)), null == e)) continue;
                                    let a = i.get(e.id);
                                    if (null == a || 0 === a.length) continue;
                                    let {
                                        emojisDisabled: l,
                                        emojisUnfiltered: d,
                                        emojisPremiumLockedCount: u,
                                        emojiNitroLocked: _,
                                    } = c(a);
                                    if (0 === d.length) continue;
                                    let E = o.Ay.getHiddenEmojiIds(e.id),
                                        f = null;
                                    (t === N.s.GUILD &&
                                        (f = {
                                            type: N.s.GUILD,
                                            guild: e,
                                            isNitroLocked: !b && _ && u === a.length,
                                            emojis: a,
                                            emojisDisabled: l,
                                            emojisHidden: E,
                                        }),
                                        null != f && (e.id === n ? s.unshift(f) : s.push(f)));
                                }
                            })(a, N.s.GUILD),
                            o.Ay.categories.reduce((t, i) => {
                                if (i === N.R2.TOP_GUILD_EMOJI) {
                                    let { emojisDisabled: e, emojisUnfiltered: n } = c(p);
                                    if (null == n || 0 === n.length) return t;
                                    t.push({
                                        type: N.s.TOP_GUILD_EMOJI,
                                        id: i,
                                        name: L.intl.formatToPlainString(L.t.W6Wi1X, { guildName: R }),
                                        isNitroLocked: !1,
                                        emojis: n,
                                        emojisDisabled: e,
                                    });
                                } else if (i === N.R2.RECENT) {
                                    let { emojisDisabled: n, emojisUnfiltered: r } = c(
                                        [O.EmojiIntention.REACTION, O.EmojiIntention.DEFAULT_REACT_EMOJI].includes(e)
                                            ? u
                                            : d,
                                    );
                                    if (null == r || 0 === r.length) return t;
                                    t.push({
                                        type: N.s.RECENT,
                                        id: i,
                                        name: L.intl.string(L.t["5TvaSm"]),
                                        isNitroLocked: !1,
                                        emojis: r,
                                        emojisDisabled: n,
                                    });
                                } else if (i === N.R2.FAVORITES) {
                                    let { emojisDisabled: e, emojisUnfiltered: n } = c(_);
                                    if (null == n || 0 === n.length) return t;
                                    t.push({
                                        type: N.s.FAVORITES,
                                        id: i,
                                        name: L.intl.string(L.t.y3LQCG),
                                        isNitroLocked: !1,
                                        emojis: n,
                                        emojisDisabled: e,
                                    });
                                } else if (i === N.R2.CUSTOM) {
                                    let e = s;
                                    (l ||
                                        (e = s.filter((e) => (e.type === N.s.GUILD ? e.guild.id === n : (e.type, !1)))),
                                        t.push(...e));
                                } else t.push({ type: N.s.UNICODE, id: i, name: i, isNitroLocked: !1 });
                                return t;
                            }, [])
                        );
                    }, [C, t, n, e, b, p, R, u, d, _, l, r]),
                    v = i.useMemo(() => {
                        if (e !== O.EmojiIntention.CHAT || null == a) return null;
                        let { unlocked: t, locked: n } = a;
                        if (0 === t.length && 0 === n.length) return null;
                        let i = new Set();
                        for (let e of n) null != e.id && i.add(e.id);
                        return {
                            type: N.s.SUGGESTED,
                            id: N.R2.SUGGESTED,
                            name: L.intl.string(L.t.YUcvdQ),
                            isNitroLocked: !1,
                            emojis: [...t, ...n],
                            emojisDisabled: i,
                        };
                    }, [e, a]);
                return null != v ? [v, ...D] : D;
            },
            wT: function (e, t) {
                return e === O.EmojiIntention.REACTION
                    ? t
                        ? L.intl.string(L.t["h7ES+n"])
                        : L.intl.string(L.t["6any2A"])
                    : L.intl.string(L.t.KgK5qg);
            },
            wt: function (e, t) {
                return e.type !== N.s.GUILD ? e.id : null != t ? t.name : "";
            },
            xf: function (e) {
                let t = e?.getGuildId() != null;
                I.default.track(C.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_page: t ? C.liQ.GUILD_CHANNEL : C.liQ.DM_CHANNEL,
                    location_section: null != e ? C.JJy.EMOJI_PICKER_POPOUT : C.JJy.CUSTOM_STATUS_MODAL,
                });
            },
            yB: function (e) {
                let { emoji: t, subCategory: n, position: i, newlyAddedHighlight: r } = e;
                l.Ay.trackWithMetadata(C.HAw.EXPRESSION_PICKER_EXPRESSION_FOCUS, {
                    expression_section: n?.toString(),
                    newly_added_highlight: r,
                    emoji_id: t.id,
                    emoji_name: t.name,
                    emoji_animated: t.animated,
                    emoji_position: i,
                });
            },
        },
    ));
