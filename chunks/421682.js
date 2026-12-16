n.d(t, { h: () => $, m: () => K });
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
            let { default: t } = await Promise.all([n.e(364956), n.e(420577), n.e(335681), n.e(690611)]).then(
                n.bind(n, 443198),
            );
            return (n) => (0, c.jsx)(t, { ...n, url: e });
        });
    },
};
var E = n(306173),
    A = n(129230),
    f = n(652215);
let h = class {
    static isBlockedDomain(e) {
        let t = (0, E.isLibdiscoreInitialized)() ? (0, E.tR)(e) : null;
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
                            let { default: e } = await Promise.all([n.e(384540), n.e(335681), n.e(914782)]).then(
                                n.bind(n, 885293),
                            );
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
(n(323874), n(14289), n(35956));
var C = n(729160),
    O = n(11376),
    R = n(432518),
    y = n(734057),
    L = n(71393),
    b = n(855986),
    D = n(506774),
    v = n(998218),
    P = n(155078),
    M = n(272984);
let U = "MaskedLinkStore",
    w = new Set(),
    G = new Set(),
    x = window.GLOBAL_ENV.MEDIA_PROXY_ENDPOINT?.replace("//", "");
function k(e) {
    let t = (0, P.E)(e);
    switch (t) {
        case window.GLOBAL_ENV.INVITE_HOST:
        case window.GLOBAL_ENV.GIFT_CODE_HOST:
        case window.GLOBAL_ENV.GUILD_TEMPLATE_HOST:
        case x:
        case location.hostname:
            return !0;
        default:
            return M.UN.includes(t) || v.A.isDiscordHostname(t) || w.has(t);
    }
}
function F(e) {
    let t = (0, P.J)(e);
    return G.has(t);
}
class B extends b.Ay.Store {
    static displayName = "MaskedLinkStore";
    initialize() {
        let e = D.w.get(U) ?? {};
        if (Array.isArray(e)) ((w = new Set(null != e ? Array.from(e) : null)), (G = new Set()));
        else {
            let { trustedDomains: t, trustedProtocols: n } = e;
            ((w = new Set(null != t ? Array.from(t) : null)), (G = new Set(null != n ? Array.from(n) : null)));
        }
    }
    isTrustedDomain(e) {
        return k(e);
    }
    isTrustedProtocol(e) {
        return F(e);
    }
}
let V = new B(s.h, {
    MASKED_LINK_ADD_TRUSTED_DOMAIN: function (e) {
        let { url: t } = e;
        if (k(t)) return !1;
        (w.add((0, P.E)(t)), D.w.set(U, { trustedDomains: w, trustedProtocols: G }));
    },
    MASKED_LINK_ADD_TRUSTED_PROTOCOL: function (e) {
        let { url: t } = e;
        if (F(t)) return !1;
        (G.add((0, P.J)(t)), D.w.set(U, { trustedDomains: w, trustedProtocols: G }));
    },
});
var H = n(596344),
    j = n(994500),
    W = n(309010),
    Y = n(146587);
function K(e, t) {
    let n = y.A.getChannel(W.Ay.getChannelId());
    return (null == n || n.type !== f.rbe.DM || !!j.A.isFriend(n.getRecipientId() ?? "")) && e === t;
}
function $(e, t) {
    let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        s = arguments.length > 3 ? arguments[3] : void 0,
        { trusted: c, onClick: u, onConfirm: E, onCancel: g, shouldConfirm: T, messageId: b, channelId: D } = e,
        v = g ?? (() => {}),
        M = r().sanitizeUrl(e.href);
    if (null == M) {
        (null != t && t.preventDefault(),
            a.A.show({
                title: Y.intl.string(Y.t.x87gan),
                body: Y.intl.format(Y.t["9rqRwl"], { url: e.href }),
                isDismissable: !0,
                contextKey: s,
            }),
            v());
        return;
    }
    let U = M;
    try {
        decodeURI(M);
    } catch (e) {
        U = encodeURI(M);
    }
    let w = null,
        G = !1,
        x = b,
        k = D,
        F = null;
    if (null != b && null != D) {
        let e = H.A.getMessage(D, b),
            t = y.A.getBasicChannel(D);
        w = t?.guild_id ?? null;
        let n = L.A.getGuild(w),
            i =
                e?.messageReference?.guild_id != null &&
                e?.webhookId != null &&
                e?.hasFlag(f.pr7.IS_CROSSPOST) &&
                null != w;
        i && e?.messageReference?.guild_id != null
            ? ((x = e.messageReference.message_id),
              (k = e.messageReference.channel_id),
              (F = e.messageReference.guild_id))
            : (F = w);
        let r = t?.type === f.rbe.GUILD_ANNOUNCEMENT && n?.features.has(f.GuildFeatures.COMMUNITY) === !0,
            a = e?.hasFlag(f.pr7.EPHEMERAL) === !0;
        G = null != e && !a && (i || r);
    }
    if (null != D) {
        let e = y.A.getChannel(D),
            t = L.A.getGuild(e?.getGuildId());
        (null != e &&
            null != t &&
            t.features.has(f.GuildFeatures.DISCOVERABLE) &&
            A.default.track(f.HAw.URL_CLICKED, { url_domain: (0, P.E)(U), guild_id: t.id, channel_id: e.id }),
            (0, I.A)(D) && A.default.track(f.HAw.CHANGE_LOG_CTA_CLICKED, { cta_type: "inline_link", target: U }));
    }
    if ((p.A.trackLinkClicked(U), null != u)) {
        if (u(t)) return;
    } else {
        let { default: e } = n(697794),
            r = e(U, { skipExtensionCheck: void 0, analyticsLocations: i, messageId: b, channelId: D });
        if (null != r && r(t)) return;
    }
    function B() {
        (G &&
            p.A.trackAnnouncementMessageLinkClicked({
                messageId: x,
                channelId: D,
                guildId: w,
                sourceChannelId: k,
                sourceGuildId: F,
            }),
        null != E)
            ? E()
            : (0, d.A)(U);
    }
    if (null !== h.isBlockedDomain(U)) {
        (t?.preventDefault(), _.show(U), v());
        return;
    }
    if (null != (0, R.m)(U)) {
        (t?.preventDefault(), O.A.show(U), v());
        return;
    }
    let j =
            ("function" == typeof c ? c() : c) ||
            N.has(U) ||
            (function (e) {
                let t;
                try {
                    t = new URL(e);
                } catch {
                    return !1;
                }
                return (
                    "https:" === t.protocol &&
                    "conjure.city" === t.host &&
                    "" === t.username &&
                    "" === t.password &&
                    null != (0, C.tY)(t)
                );
            })(U),
        W = (0, P.J)(U),
        K = "http:" !== W && "https:" !== W;
    if ((!K && (j || V.isTrustedDomain(U))) || (K && V.isTrustedProtocol(U)))
        return void (null == t || (null != T && T)
            ? B()
            : G &&
              p.A.trackAnnouncementMessageLinkClicked({
                  messageId: x,
                  channelId: D,
                  guildId: w,
                  sourceChannelId: k,
                  sourceGuildId: F,
              }));
    if ((null != t && t.preventDefault(), K))
        S.show({ url: U, trustUrl: o, onConfirm: B, onCancel: v, isProtocol: !0, contextKey: s });
    else {
        let e = (0, m.W1)(U),
            t = null != e ? e.displayTarget : U;
        S.show({ url: t, trustUrl: l, onConfirm: B, onCancel: v, isProtocol: !1, contextKey: s });
    }
}
