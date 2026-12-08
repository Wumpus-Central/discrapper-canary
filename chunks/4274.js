var i = n(287809),
    r = n(975571),
    a = n(927578),
    s = n(652215),
    l = n(792996);
n.d(
    t,
    {},
    {
        MU: function (e) {
            return null == e || 0 === e || 429 === e || e >= 500;
        },
        Vh: function (e) {
            return e
                ? { title: l.intl.string(l.t.mDFGFj), description: l.intl.string(l.t.fEptJP) }
                : { title: l.intl.string(l.t.u9zxnX), description: l.intl.string(l.t.FWkU6P) };
        },
        g3: function (e) {
            switch (e) {
                case s.t02.TOO_MANY_USER_GUILDS:
                    let t = i.default.getCurrentUser(),
                        n = a.Ay.canUseIncreasedGuildCap(t) || t?.isStaff();
                    return {
                        title: l.intl.formatToPlainString(l.t["ttJ/hj"], { quantity: n ? 200 : 100 }),
                        description: l.intl.string(l.t.iLyuDO),
                    };
                case s.t02.GUILD_AT_CAPACITY:
                    return { title: l.intl.string(l.t.ZZlox4), description: l.intl.string(l.t.ZUEGFn) };
                case s.t02.GUILD_JOIN_INVITE_LIMITED_ACCESS:
                    return { title: l.intl.string(l.t.kJwpBW), description: l.intl.string(l.t.ZUEGFn) };
                case s.t02.USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED:
                    return { title: l.intl.string(l.t["u/xsK9"]), description: l.intl.string(l.t.SxY4IW) };
                case s.t02.UNDER_MINIMUM_AGE:
                    return { title: l.intl.string(l.t["2yTd7D"]), description: l.intl.string(l.t.vRw5lm) };
                case s.t02.AGE_GROUP_UNVERIFIED:
                    return { title: l.intl.string(l.t.TCXgZL), description: l.intl.string(l.t["8Ow7Xi"]) };
                default:
                    return null;
            }
        },
        sp: function (e) {
            switch (e) {
                case s.t02.TOO_MANY_USER_GUILDS:
                    return l.intl.string(l.t.iLyuDO);
                case s.t02.GUILD_AT_CAPACITY:
                    return l.intl.string(l.t.M6unNJ);
                case s.t02.INVALID_COUNTRY_CODE:
                    return l.intl.string(l.t.sRJGR1);
                case s.t02.INVALID_CANNOT_FRIEND_SELF:
                    return l.intl.string(l.t["mY2R+F"]);
                case s.t02.INVITES_DISABLED:
                    return l.intl.format(l.t.RXSeLl, { articleLink: r.A.getArticleURL(s.MVz.INVITE_DISABLED) });
                case s.t02.UNDER_MINIMUM_AGE:
                    return l.intl.string(l.t.vRw5lm);
                case s.t02.AGE_GROUP_UNVERIFIED:
                    return l.intl.string(l.t["8Ow7Xi"]);
                default:
                    return l.intl.string(l.t.dDZRdy);
            }
        },
    },
);
