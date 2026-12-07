var i,
    r = n(624793),
    l = n(975571),
    o = n(652215),
    a = n(792996),
    s = n(997758),
    u = (((i = {}).GET_PREMIUM = "GET_PREMIUM"), (i.JOIN_GUILD = "JOIN_GUILD"), (i.UNAVAILABLE = "UNAVAILABLE"), i);
n.d(
    e,
    {},
    {
        O: function (t) {
            if (t.sourceType === r.rV.PACK)
                return {
                    type: "UNAVAILABLE",
                    text: null,
                    description: null,
                    emojiDescription: a.intl.format(s.default["/jdd/7"], {
                        helpdeskArticle: l.A.getArticleURL(o.MVz.NITRO_EMOJI_PACKS),
                    }),
                    analyticsType: "Custom Emoji Popout (Nitro Emoji Pack)",
                };
            let e = (function (t) {
                    let {
                        sourceType: e,
                        expressionSourceApplication: n,
                        isPremium: i,
                        hasJoinedEmojiSourceGuild: l,
                        isUnusableRoleSubscriptionEmoji: o,
                        isDiscoverable: s,
                        emojiComesFromCurrentGuild: u,
                        userIsRoleSubscriber: d,
                        isRoleSubscriptionEmoji: c,
                        shouldHideRoleSubscriptionCTA: p,
                        onOpenPremiumSettings: E,
                    } = t;
                    return e === r.rV.APPLICATION && null != n
                        ? a.intl.formatToPlainString(a.t.uERlTd, { appName: n.name })
                        : i
                          ? l
                              ? c
                                  ? p && o
                                      ? a.intl.string(a.t.xFb68j)
                                      : o
                                        ? d
                                            ? a.intl.string(a.t.vLklfF)
                                            : a.intl.string(a.t["g8i/bf"])
                                        : a.intl.string(a.t.Eoynp0)
                                  : u
                                    ? a.intl.string(a.t.hU4kIe)
                                    : a.intl.string(a.t.GM0xaX)
                              : s
                                ? a.intl.string(a.t.xE9WGt)
                                : a.intl.string(a.t["0LMpW+"])
                          : l
                            ? p && o
                                ? a.intl.string(a.t.xFb68j)
                                : o
                                  ? d
                                      ? a.intl.string(a.t.vLklfF)
                                      : a.intl.string(a.t["g8i/bf"])
                                  : u
                                    ? a.intl.string(a.t.ICPhqa)
                                    : a.intl.string(a.t.jQy3aM)
                            : s
                              ? a.intl.string(a.t.FJ6Z01)
                              : a.intl.format(a.t.U6vLcA, { openPremiumSettings: E });
                })(t),
                n = (function (t) {
                    let {
                            isPremium: e,
                            hasJoinedEmojiSourceGuild: n,
                            isUnusableRoleSubscriptionEmoji: i,
                            emojiComesFromCurrentGuild: r,
                            isDiscoverable: l,
                        } = t,
                        o = "Custom Emoji Popout";
                    return (
                        e && !n && l
                            ? (o = "Custom Emoji Popout (Cross-Server)")
                            : e || !n || i
                              ? e ||
                                n ||
                                (o = l
                                    ? "Custom Emoji Popout (Upsell Not-Joined Cross-Server)"
                                    : "Custom Emoji Popout (Soft Upsell)")
                              : (o = r
                                    ? "Custom Emoji Popout (Upsell Joined Current-Server)"
                                    : "Custom Emoji Popout (Upsell Joined Cross-Server)"),
                        o
                    );
                })(t);
            return {
                ...(function (t) {
                    let {
                            isPremium: e,
                            hasJoinedEmojiSourceGuild: n,
                            isUnusableRoleSubscriptionEmoji: i,
                            isDiscoverable: r,
                        } = t,
                        l = !n && r;
                    return e && l
                        ? { type: "JOIN_GUILD", text: a.intl.string(a.t.riu2R5), description: null }
                        : !e && ((n && !i) || l)
                          ? { type: "GET_PREMIUM", text: a.intl.string(a.t["gl/XHJ"]), description: null }
                          : { type: "UNAVAILABLE", text: null, description: null };
                })(t),
                emojiDescription: e,
                analyticsType: n,
            };
        },
        u: u,
    },
);
