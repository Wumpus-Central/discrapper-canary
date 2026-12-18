var i = n(115560),
    r = n(773669),
    a = n(129230),
    s = n(403362),
    l = n(449054),
    o = n(324580),
    d = n(652215),
    u = n(146587);
n.d(
    t,
    {},
    {
        Kv: function () {
            let [e] = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [r.default],
                t = (0, o.tO)(),
                n = e.locale;
            return (t.find((e) => e.code === n) ?? t[0]).code;
        },
        M9: function (e) {
            return null == e || Date.now() - e > o.WV;
        },
        MC: function (e) {
            return {
                id: e.id,
                name: e.name,
                description: e.description,
                splash: e.splash,
                banner: e.banner,
                icon: e.icon,
                features: new Set(e.features),
                presenceCount: e.approximate_presence_count,
                memberCount: e.approximate_member_count,
                premiumSubscriptionCount: e.premium_subscription_count,
                preferredLocale: e.preferred_locale,
                discoverySplash: e.discovery_splash,
                emojis: e.emojis,
                emojiCount: e.emoji_count,
            };
        },
        Ot: function (e) {
            switch (e) {
                case o.o.FEATURED:
                    return u.intl.string(u.t.SdMhrk);
                case o.o.GAMING:
                    return u.intl.string(u.t.AAJ5ov);
                case o.o.MUSIC:
                    return u.intl.string(u.t["SOio+D"]);
                case o.o.ENTERTAINMENT:
                    return u.intl.string(u.t.R09vf0);
                case o.o.TECH:
                    return u.intl.string(u.t.Ew4d56);
                case o.o.EDUCATION:
                    return u.intl.string(u.t.sasIWU);
                case o.o.HUBS:
                    return u.intl.string(u.t["F/IQCI"]);
                default:
                    throw Error(`[getGlobalDiscoveryServerTabTitle] Unsupported tab: ${e}`);
            }
        },
        UW: function (e) {
            switch (e) {
                case o.o.FEATURED:
                    return u.intl.string(u.t.crt84X);
                case o.o.GAMING:
                    return u.intl.string(u.t.fWbIpf);
                case o.o.MUSIC:
                    return u.intl.string(u.t.nfgDzz);
                case o.o.ENTERTAINMENT:
                    return u.intl.string(u.t.k1CYxv);
                case o.o.TECH:
                    return u.intl.string(u.t["4dawps"]);
                case o.o.EDUCATION:
                    return u.intl.string(u.t.uexPgT);
                default:
                    return null;
            }
        },
        Ub: function (e) {
            switch (e) {
                case o.o.FEATURED:
                    return -1;
                case o.o.GAMING:
                    return o.wz.Activity;
                case o.o.MUSIC:
                    return o.wz.Music;
                case o.o.ENTERTAINMENT:
                    return o.wz.Television;
                case o.o.TECH:
                    return o.wz.Science;
                case o.o.EDUCATION:
                    return o.wz.Education;
                case o.o.HUBS:
                    return -2;
                default:
                    (0, s.xb)(e);
            }
        },
        Wl: async function (e) {
            let { loadId: t, guildId: n, index: i, categoryId: r, analyticsLocation: s, options: o } = e,
                u = { ...o, loadId: t };
            (await l.Z2(n, s, u),
                a.default.track(d.HAw.GUILD_DISCOVERY_GUILD_SELECTED, {
                    guild_id: n,
                    load_id: t,
                    card_index: i,
                    category_id: r,
                    location: s,
                }));
        },
        YP: function () {
            return (0, i.A)().replace(/-/g, "");
        },
        jR: function (e) {
            switch (e) {
                case o.o.FEATURED:
                    return u.intl.string(u.t["RU+DCe"]);
                case o.o.GAMING:
                    return u.intl.string(u.t["CD/USA"]);
                case o.o.MUSIC:
                    return u.intl.string(u.t["nt9PL+"]);
                case o.o.ENTERTAINMENT:
                    return u.intl.string(u.t.gSbmdt);
                case o.o.TECH:
                    return u.intl.string(u.t["0A0By5"]);
                case o.o.EDUCATION:
                    return u.intl.string(u.t.Gy9woq);
                case o.o.HUBS:
                    return u.intl.string(u.t["q469/Z"]);
            }
        },
        kc: function (e) {
            switch (e) {
                case o.o.FEATURED:
                    return u.intl.string(u.t.OlDfzP);
                case o.o.GAMING:
                    return u.intl.string(u.t["CD/USA"]);
                case o.o.MUSIC:
                    return u.intl.string(u.t["nt9PL+"]);
                case o.o.ENTERTAINMENT:
                    return u.intl.string(u.t.gSbmdt);
                case o.o.TECH:
                    return u.intl.string(u.t["0A0By5"]);
                case o.o.EDUCATION:
                    return u.intl.string(u.t.Gy9woq);
                case o.o.HUBS:
                    return u.intl.string(u.t.X5xPlb);
                default:
                    throw Error(`[getGlobalDiscoveryServerTabTitle] Unsupported tab: ${e}`);
            }
        },
        uk: function (e) {
            return {
                id: e.id,
                name: e.name,
                description: e.description,
                splash: e.splash,
                banner: e.banner,
                icon: e.icon,
                features: new Set(e.features),
                presenceCount: e.approximate_presence_count,
                memberCount: e.approximate_member_count,
                premiumSubscriptionCount: void 0,
                preferredLocale: void 0,
                discoverySplash: e.discovery_splash,
                emojis: [],
            };
        },
    },
);
