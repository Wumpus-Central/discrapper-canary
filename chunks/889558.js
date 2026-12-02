n.d(t, { h: () => K, m: () => Y });
var i = n(478676),
    r = n.n(i),
    a = n(157559),
    s = n(73153);
function l(e) {
    s.h.dispatch({ type: "MASKED_LINK_ADD_TRUSTED_DOMAIN", url: e });
}
function o(e) {
    s.h.dispatch({ type: "MASKED_LINK_ADD_TRUSTED_PROTOCOL", url: e });
}
var d = n(975807),
    c = n(477900);
n(582128);
var u = n(192308);
let _ = {
    show(e) {
        (0, u.mM)(async () => {
            let { default: t } = await Promise.all([
                n.e(364956),
                n.e(454048),
                n.e(257709),
                n.e(710911),
                n.e(420577),
                n.e(335681),
                n.e(690611),
            ]).then(n.bind(n, 443198));
            return (n) => (0, c.jsx)(t, { ...n, url: e });
        });
    },
};
var E = n(306173),
    A = n(129230),
    f = n(652215);
let h = class {
    static isBlockedDomain(e) {
        let t = (0, E.xd)() ? (0, E.tR)(e) : null;
        return ("" !== t && null !== t && A.default.track(f.HAw.LINK_SECURITY_CHECK_BLOCKED, { blocked_domain: t }), t);
    }
};
var I = n(343328),
    p = n(235393),
    m = n(694403),
    g = n(367920);
let T = new Set(),
    S = {
        show(e) {
            let { url: t, trustUrl: i, onConfirm: r, onCancel: a, isProtocol: s, contextKey: l = (0, u.lx)() } = e,
                o = `masked-link-${t}`;
            if (T.has(o)) return void a();
            T.add(o);
            let d = (0, g.Y)(l),
                _ = !1;
            function E(e) {
                _ || ((_ = !0), d(), T.delete(o), e ? r() : a());
            }
            !(async function () {
                try {
                    await (0, u.mM)(
                        async () => {
                            let { default: e } = await Promise.all([
                                n.e(384540),
                                n.e(710911),
                                n.e(165595),
                                n.e(335681),
                                n.e(914782),
                            ]).then(n.bind(n, 885293));
                            return (n) =>
                                (0, c.jsx)(e, {
                                    ...n,
                                    url: t,
                                    isProtocol: s,
                                    trustUrl: i,
                                    onConfirm: () => E(!0),
                                    onCancel: () => E(!1),
                                });
                        },
                        { contextKey: l, modalKey: o, onCloseCallback: () => E(!1) },
                    );
                } finally {
                    d();
                }
            })();
        },
    },
    N = new Set([
        ...new Set([
            "https://account.riotgames.com/#connected-accounts",
            "https://aes.sgp.pvp.net/providers/discord/link/v1",
            "https://aes.sgp.pvp.net/providers/discord/link/v1?origin=Discord",
            "https://marvelrivals.com/discord",
            "https://wutheringwaves-dc.kurogames-global.com/",
            "https://id.embark.games/id/connected-platforms",
            "https://myaccount.ea.com/am/ui/connected-accounts",
            "https://playbpsr.com/discord_bind",
            "https://infinitynikki.infoldgames.com/proj/dcbd.html",
            "https://vrchat.com/home/profile",
            "https://account.1047games.com/",
            "https://discord.facepunch.com/",
            "https://account.battle.net/connections/discord",
        ]),
    ]);
var C = n(11376),
    O = n(432518),
    R = n(734057),
    L = n(71393),
    y = n(855986),
    D = n(506774),
    b = n(998218),
    v = n(155078),
    P = n(272984);
let M = "MaskedLinkStore",
    U = new Set(),
    w = new Set(),
    G = window.GLOBAL_ENV.MEDIA_PROXY_ENDPOINT?.replace("//", "");
function x(e) {
    let t = (0, v.E)(e);
    switch (t) {
        case window.GLOBAL_ENV.INVITE_HOST:
        case window.GLOBAL_ENV.GIFT_CODE_HOST:
        case window.GLOBAL_ENV.GUILD_TEMPLATE_HOST:
        case G:
        case location.hostname:
            return !0;
        default:
            return P.UN.includes(t) || b.A.isDiscordHostname(t) || U.has(t);
    }
}
function k(e) {
    let t = (0, v.J)(e);
    return w.has(t);
}
class F extends y.Ay.Store {
    static displayName = "MaskedLinkStore";
    initialize() {
        let e = D.w.get(M) ?? {};
        if (Array.isArray(e)) ((U = new Set(null != e ? Array.from(e) : null)), (w = new Set()));
        else {
            let { trustedDomains: t, trustedProtocols: n } = e;
            ((U = new Set(null != t ? Array.from(t) : null)), (w = new Set(null != n ? Array.from(n) : null)));
        }
    }
    isTrustedDomain(e) {
        return x(e);
    }
    isTrustedProtocol(e) {
        return k(e);
    }
}
let B = new F(s.h, {
    MASKED_LINK_ADD_TRUSTED_DOMAIN: function (e) {
        let { url: t } = e;
        if (x(t)) return !1;
        (U.add((0, v.E)(t)), D.w.set(M, { trustedDomains: U, trustedProtocols: w }));
    },
    MASKED_LINK_ADD_TRUSTED_PROTOCOL: function (e) {
        let { url: t } = e;
        if (k(t)) return !1;
        (w.add((0, v.J)(t)), D.w.set(M, { trustedDomains: U, trustedProtocols: w }));
    },
});
var V = n(596344),
    H = n(994500),
    j = n(309010),
    W = n(792996);
function Y(e, t) {
    let n = R.A.getChannel(j.Ay.getChannelId());
    return (null == n || n.type !== f.rbe.DM || !!H.A.isFriend(n.getRecipientId() ?? "")) && e === t;
}
function K(e, t) {
    let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        s = arguments.length > 3 ? arguments[3] : void 0,
        { trusted: c, onClick: u, onConfirm: E, onCancel: g, shouldConfirm: T, messageId: y, channelId: D } = e,
        b = g ?? (() => {}),
        P = r().sanitizeUrl(e.href);
    if (null == P) {
        (null != t && t.preventDefault(),
            a.A.show({
                title: W.intl.string(W.t.x87gan),
                body: W.intl.format(W.t["9rqRwl"], { url: e.href }),
                isDismissable: !0,
                contextKey: s,
            }),
            b());
        return;
    }
    let M = P;
    try {
        decodeURI(P);
    } catch (e) {
        M = encodeURI(P);
    }
    let U = null,
        w = !1,
        G = y,
        x = D,
        k = null;
    if (null != y && null != D) {
        let e = V.A.getMessage(D, y),
            t = R.A.getBasicChannel(D);
        U = t?.guild_id ?? null;
        let n = L.A.getGuild(U),
            i =
                e?.messageReference?.guild_id != null &&
                e?.webhookId != null &&
                e?.hasFlag(f.pr7.IS_CROSSPOST) &&
                null != U;
        i && e?.messageReference?.guild_id != null
            ? ((G = e.messageReference.message_id),
              (x = e.messageReference.channel_id),
              (k = e.messageReference.guild_id))
            : (k = U);
        let r = t?.type === f.rbe.GUILD_ANNOUNCEMENT && n?.features.has(f.GuildFeatures.COMMUNITY) === !0,
            a = e?.hasFlag(f.pr7.EPHEMERAL) === !0;
        w = null != e && !a && (i || r);
    }
    if (null != D) {
        let e = R.A.getChannel(D),
            t = L.A.getGuild(e?.getGuildId());
        (null != e &&
            null != t &&
            t.features.has(f.GuildFeatures.DISCOVERABLE) &&
            A.default.track(f.HAw.URL_CLICKED, { url_domain: (0, v.E)(M), guild_id: t.id, channel_id: e.id }),
            (0, I.A)(D) && A.default.track(f.HAw.CHANGE_LOG_CTA_CLICKED, { cta_type: "inline_link", target: M }));
    }
    if ((p.A.trackLinkClicked(M), null != u)) {
        if (u(t)) return;
    } else {
        let { default: e } = n(697794),
            r = e(M, { skipExtensionCheck: void 0, analyticsLocations: i, messageId: y, channelId: D });
        if (null != r && r(t)) return;
    }
    function F() {
        (w &&
            p.A.trackAnnouncementMessageLinkClicked({
                messageId: G,
                channelId: D,
                guildId: U,
                sourceChannelId: x,
                sourceGuildId: k,
            }),
        null != E)
            ? E()
            : (0, d.A)(M);
    }
    if (null !== h.isBlockedDomain(M)) {
        (t?.preventDefault(), _.show(M), b());
        return;
    }
    if (null != (0, O.m)(M)) {
        (t?.preventDefault(), C.A.show(M), b());
        return;
    }
    let H = ("function" == typeof c ? c() : c) || N.has(M),
        j = (0, v.J)(M),
        Y = "http:" !== j && "https:" !== j;
    if ((!Y && (H || B.isTrustedDomain(M))) || (Y && B.isTrustedProtocol(M)))
        return void (null == t || (null != T && T)
            ? F()
            : w &&
              p.A.trackAnnouncementMessageLinkClicked({
                  messageId: G,
                  channelId: D,
                  guildId: U,
                  sourceChannelId: x,
                  sourceGuildId: k,
              }));
    if ((null != t && t.preventDefault(), Y))
        S.show({ url: M, trustUrl: o, onConfirm: F, onCancel: b, isProtocol: !0, contextKey: s });
    else {
        let e = (0, m.W1)(M),
            t = null != e ? e.displayTarget : M;
        S.show({ url: t, trustUrl: l, onConfirm: F, onCancel: b, isProtocol: !1, contextKey: s });
    }
}
