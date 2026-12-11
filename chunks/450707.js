var i,
    l = n(624793),
    r = n(975571),
    a = n(652215),
    s = n(146587),
    o = n(997758),
    u = (((i = {}).GET_PREMIUM = "GET_PREMIUM"), (i.JOIN_GUILD = "JOIN_GUILD"), (i.UNAVAILABLE = "UNAVAILABLE"), i);
n.d(
    t,
    {},
    {
        O: function (e) {
            if (e.sourceType === l.rV.PACK)
                return {
                    type: "UNAVAILABLE",
                    text: null,
                    description: null,
                    emojiDescription: s.intl.format(o.default["/jdd/7"], {
                        helpdeskArticle: r.A.getArticleURL(a.MVz.NITRO_EMOJI_PACKS),
                    }),
                    analyticsType: "Custom Emoji Popout (Nitro Emoji Pack)",
                };
            let t = (function (e) {
                    let {
                        sourceType: t,
                        expressionSourceApplication: n,
                        isPremium: i,
                        hasJoinedEmojiSourceGuild: r,
                        isUnusableRoleSubscriptionEmoji: a,
                        isDiscoverable: o,
                        emojiComesFromCurrentGuild: u,
                        userIsRoleSubscriber: d,
                        isRoleSubscriptionEmoji: c,
                        shouldHideRoleSubscriptionCTA: m,
                        onOpenPremiumSettings: f,
                    } = e;
                    return t === l.rV.APPLICATION && null != n
                        ? s.intl.formatToPlainString(s.t.uERlTd, { appName: n.name })
                        : i
                          ? r
                              ? c
                                  ? m && a
                                      ? s.intl.string(s.t.xFb68j)
                                      : a
                                        ? d
                                            ? s.intl.string(s.t.vLklfF)
                                            : s.intl.string(s.t["g8i/bf"])
                                        : s.intl.string(s.t.Eoynp0)
                                  : u
                                    ? s.intl.string(s.t.hU4kIe)
                                    : s.intl.string(s.t.GM0xaX)
                              : o
                                ? s.intl.string(s.t.xE9WGt)
                                : s.intl.string(s.t["0LMpW+"])
                          : r
                            ? m && a
                                ? s.intl.string(s.t.xFb68j)
                                : a
                                  ? d
                                      ? s.intl.string(s.t.vLklfF)
                                      : s.intl.string(s.t["g8i/bf"])
                                  : u
                                    ? s.intl.string(s.t.ICPhqa)
                                    : s.intl.string(s.t.jQy3aM)
                            : o
                              ? s.intl.string(s.t.FJ6Z01)
                              : s.intl.format(s.t.U6vLcA, { openPremiumSettings: f });
                })(e),
                n = (function (e) {
                    let {
                            isPremium: t,
                            hasJoinedEmojiSourceGuild: n,
                            isUnusableRoleSubscriptionEmoji: i,
                            emojiComesFromCurrentGuild: l,
                            isDiscoverable: r,
                        } = e,
                        a = "Custom Emoji Popout";
                    return (
                        t && !n && r
                            ? (a = "Custom Emoji Popout (Cross-Server)")
                            : t || !n || i
                              ? t ||
                                n ||
                                (a = r
                                    ? "Custom Emoji Popout (Upsell Not-Joined Cross-Server)"
                                    : "Custom Emoji Popout (Soft Upsell)")
                              : (a = l
                                    ? "Custom Emoji Popout (Upsell Joined Current-Server)"
                                    : "Custom Emoji Popout (Upsell Joined Cross-Server)"),
                        a
                    );
                })(e);
            return {
                ...(function (e) {
                    let {
                            isPremium: t,
                            hasJoinedEmojiSourceGuild: n,
                            isUnusableRoleSubscriptionEmoji: i,
                            isDiscoverable: l,
                        } = e,
                        r = !n && l;
                    return t && r
                        ? { type: "JOIN_GUILD", text: s.intl.string(s.t.riu2R5), description: null }
                        : !t && ((n && !i) || r)
                          ? { type: "GET_PREMIUM", text: s.intl.string(s.t["gl/XHJ"]), description: null }
                          : { type: "UNAVAILABLE", text: null, description: null };
                })(e),
                emojiDescription: t,
                analyticsType: n,
            };
        },
        u: u,
    },
);
