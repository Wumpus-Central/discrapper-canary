(n(323874), n(14289), n(35956));
var i,
    r = n(284009),
    a = n.n(r),
    s = n(435558),
    l = n.n(s),
    o = n(920268),
    d = n(317525),
    u = n(71393),
    c = n(998218),
    _ = n(783419),
    E = n(652215),
    f = n(146587),
    A = (((i = {})[(i.AND = 0)] = "AND"), (i[(i.OR = 1)] = "OR"), i);
n.d(
    t,
    {},
    {
        An: function (e, t) {
            if (null == e || "" === e) return null;
            let n = new Date(e);
            return !(n instanceof Date) || isNaN(n.getTime())
                ? null
                : n.toLocaleDateString(t, { month: "short", day: "numeric", year: "numeric" });
        },
        N8: function (e) {
            return e.some((e) => null === e.tags.guild_connections);
        },
        RP: function (e) {
            let { connectionType: t, connectionMetadataField: n, operator: i, operatorText: r, value: a } = e,
                s = null,
                l = Math.round(Number(a));
            switch (i) {
                case _.so.EQUAL:
                    ((s = f.t.H97H4S), t === E.fg2.PAYPAL && n === _.pK.PAYPAL_VERIFIED && (s = f.t["N95b+f"]));
                    break;
                case _.so.NOT_EQUAL:
                    s = f.t["D9B/q2"];
                    break;
                case _.so.LESS_THAN:
                    ((s = f.t["3ru8/N"]), (l = Math.max(0, l - 1)));
                    break;
                case _.so.GREATER_THAN:
                    ((s = f.t.wCVDHn), (l = Math.max(0, l + 1)));
                    break;
                case void 0:
                case null:
                    return null;
            }
            if ((null != r && (s = r), null != s && null != i))
                switch (t) {
                    case E.fg2.REDDIT:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.REDDIT_TOTAL_KARMA:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.P2JAEc, { karma: l }),
                                });
                                break;
                            case _.pK.REDDIT_GOLD:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t["+/5TCx"]) });
                                break;
                            case _.pK.REDDIT_MOD:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t["9rPbEs"]) });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.STEAM:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.STEAM_GAME_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.H9eLoe, { count: l }),
                                });
                                break;
                            case _.pK.STEAM_ITEM_COUNT_TF2:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.MceZJ6, { count: l }),
                                });
                                break;
                            case _.pK.STEAM_ITEM_COUNT_DOTA2:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.dMnRar, { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.BLUESKY:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.BLUESKY_FOLLOWERS_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.xIdKU8, { count: l }),
                                });
                                break;
                            case _.pK.BLUESKY_STATUSES_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t["dy3+NR"], { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.LETTERBOXD:
                        switch (n) {
                            case _.pK.LETTERBOXD_WATCHES:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.szM3Fw, { count: l }),
                                });
                                break;
                            case _.pK.LETTERBOXD_FILMS_IN_DIARY_THIS_YEAR:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t["6SIEpt"], { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.TWITTER:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.TWITTER_VERIFIED:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t.xRygZL) });
                                break;
                            case _.pK.TWITTER_FOLLOWERS_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.bkajar, { count: l }),
                                });
                                break;
                            case _.pK.TWITTER_STATUSES_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.MI7NKi, { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.PAYPAL:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.PAYPAL_VERIFIED:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t.slSQuB) });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.EBAY:
                        switch (n) {
                            case _.pK.CREATED_AT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.TPbtEu, { days: l }),
                                });
                                break;
                            case _.pK.EBAY_TOP_RATED_SELLER:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t.TEEYwa) });
                                break;
                            case _.pK.EBAY_POSITIVE_FEEDBACK_PERCENTAGE:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.rl9Vgy, { value: l }),
                                });
                                break;
                            case _.pK.EBAY_UNIQUE_POSITIVE_FEEDBACK_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.QP5W1R, { count: l }),
                                });
                                break;
                            case _.pK.EBAY_UNIQUE_NEGATIVE_FEEDBACK_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t["6ZFYdK"], { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    case E.fg2.TIKTOK:
                        switch (n) {
                            case _.pK.TIKTOK_VERIFIED:
                                s = f.intl.format(s, { platformQuantityHook: () => f.intl.string(f.t.uv7ety) });
                                break;
                            case _.pK.TIKTOK_FOLLOWER_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.qIPDRy, { count: l }),
                                });
                                break;
                            case _.pK.TIKTOK_FOLLOWING_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t.zRta4X, { count: l }),
                                });
                                break;
                            case _.pK.TIKTOK_LIKES_COUNT:
                                s = f.intl.format(s, {
                                    platformQuantityHook: () => f.intl.formatToPlainString(f.t["ar0WW+"], { count: l }),
                                });
                                break;
                            default:
                                return null;
                        }
                        break;
                    default:
                        return null;
                }
            return s;
        },
        _g: function (e) {
            let { guildMember: t, guild: n, sortedGuildRoles: i, channel: r, onlyChannelConnectionRoles: a = !1 } = e;
            if (null == t || (null == n && null != r && (n = u.A.getGuild(r.getGuildId())), null == n)) return null;
            let { id: s } = n;
            null == i && (i = d.A.getSortedRoles(s));
            let c = i.filter((e) => null === e.tags.guild_connections && t.roles.includes(e.id)),
                _ = l().intersection(c, (0, o.A)(r));
            return _.length > 0 ? (_[0] ?? null) : a ? null : (c[0] ?? null);
        },
        iC: [
            "426537812993638400",
            "1042836142560645130",
            "296023718839451649",
            "979802510766268446",
            "1031611223235637258",
            "512333785338216465",
        ],
        jO: A,
        vA: function (e) {
            let { searchParams: t } = c.A.toURLSafe(e) ?? { searchParams: new URLSearchParams() },
                { code: n, state: i, error: r, error_description: s } = Object.fromEntries(t);
            return (
                a()(!Array.isArray(n), "Received multiple query param values for code"),
                a()(!Array.isArray(i), "Received multiple query param values for state"),
                a()(!Array.isArray(r), "Received multiple query param values for error"),
                a()(!Array.isArray(s), "Received multiple query param values for error_description"),
                { code: n, state: i, error: r, errorDescription: s }
            );
        },
    },
);
