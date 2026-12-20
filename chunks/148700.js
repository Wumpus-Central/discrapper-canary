n.d(t, {
    K8: () => q,
    YX: () => J,
    Gw: () => $,
    jz: () => z,
    mn: () => X,
    HW: () => F,
    bo: () => K,
    UB: () => Y,
    lw: () => W,
});
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(512750),
    o = n(855986),
    d = n(116833),
    c = n(206248),
    u = n(43105),
    h = n(828334),
    m = n(775602),
    g = n(793574),
    A = n(688810),
    p = n(948134),
    C = n(892740),
    f = n(611293),
    E = n(987144),
    _ = n(976860),
    I = n(71393),
    x = n(379229),
    S = n(990208),
    N = n(864310),
    b = n(363487),
    G = n(828162),
    y = n(652242),
    T = n(54759),
    j = n(768179),
    L = n(817943);
function v(e) {
    let { powerup: t, eventTargetRef: n, className: l } = e,
        s = { eventTargetRef: n, fit: "contain", className: l };
    switch (t.skuId) {
        case a.ec:
            return (0, i.jsx)(T.t, { ...s });
        case a.RV:
            return (0, i.jsx)(j.J, { ...s });
        case a.YG:
            return (0, i.jsx)(L.z, { ...s });
        default:
            return null;
    }
}
var R = n(742534),
    U = n(867060),
    D = n(568065),
    M = n(652215),
    O = n(746080),
    P = n(49999),
    V = n(628049),
    H = n(170920),
    w = n(146587),
    B = n(950250),
    k = n(120336);
function F(e) {
    let { guildId: t, powerup: n, channelRowRef: l, markAsDismissed: s } = e;
    return (0, i.jsx)(Z, {
        asset: (0, i.jsx)(y.b, { className: r()(k.Sl, k.SV) }),
        title: w.intl.formatToPlainString(H.default["Zg/m9K"], { perkName: n.title }),
        body: w.intl.formatToPlainString(H.default["1EGXSK"], { perkName: n.title }),
        actions: [
            {
                text: w.intl.string(w.t.RzWDqY),
                variant: "primary",
                onClick: () => (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_LEVEL_UP, n.skuId),
            },
        ],
        targetElementRef: l,
        markAsDismissed: s,
    });
}
function Y(e) {
    let { guildId: t, markAsDismissed: n, channelRowRef: l, ...s } = e;
    return (0, i.jsx)(c.H, {
        targetElementRef: l,
        position: "right",
        alignmentStrategy: "edge",
        align: "top",
        caretConfig: { align: "start" },
        ...s,
        scrollBehavior: "close",
        assetUrl:
            "https://cdn.discordapp.com/assets/content/ec10ea6e7609350fe848bf7497aba0ab1748521370f7e1f5fd257df714ff9c4c.gif",
        title: w.intl.string(H.default.QpQBPQ),
        body: w.intl.string(H.default["6hn0xF"]),
        action: {
            text: w.intl.string(w.t.RzWDqY),
            variant: "primary",
            onClick: () => {
                (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERKS);
            },
        },
        onRequestClose: () => n?.(P.i.USER_DISMISS),
    });
}
function W(e) {
    let { guildId: t, powerups: n, channelRowRef: l, markAsDismissed: s } = e,
        a = (0, o.bG)([I.A], () => I.A.getGuild(t)?.name),
        { onActivate: d, isLoading: c, error: u } = (0, R.A)(t, n[0]),
        h = (0, S.A)(n[0], !0);
    if (((0, U.A)(u), 0 === n.length)) return;
    let m =
            n.length >= 3
                ? w.intl.formatToPlainString(H.default["6Sv+3M"], {
                      perk: n[0].title,
                      perk2: n[1].title,
                      perk3: n[2].title,
                  })
                : 2 === n.length
                  ? w.intl.formatToPlainString(H.default.wcQOqC, { perks: `${n[0].title} & ${n[1].title}` })
                  : w.intl.formatToPlainString(H.default.ZF8NT6, { perk: n[0].title }),
        A = 1 === n.length;
    return (0, i.jsx)(Z, {
        size: 1 === n.length ? "video" : "lg",
        asset:
            n.length > 1
                ? (0, i.jsx)(y.b, { className: r()(k.Sl, k.SV) })
                : (0, i.jsx)("img", { alt: "", src: h, className: k.Sl }),
        title: w.intl.formatToPlainString(H.default.LmpChE, { guildName: a }),
        body: m,
        actions: [
            {
                text: A ? w.intl.string(H.default.gSxlHf) : w.intl.string(w.t.RzWDqY),
                variant: "primary",
                onClick: (e) => {
                    (e.stopPropagation(), A ? d() : (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_PURCHASEABLE_PERKS));
                },
                loading: c,
            },
        ],
        targetElementRef: l,
        markAsDismissed: s,
    });
}
function K(e) {
    let { guildId: t, powerups: n, channelRowRef: l, markAsDismissed: s } = e,
        r = n.find((e) => e.skuId === a.d0),
        o =
            (0, S.A)(r, !0) ??
            "https://cdn.discordapp.com/assets/content/a43712d53d007cf7433bb7934419b46aa86e2edaa3fabe5486e92f1d8cf23a83.png",
        d = n.find((e) => e.skuId === a.FB);
    if (null != r)
        return (0, i.jsx)(Z, {
            targetElementRef: l,
            title: r.title,
            body: "string" == typeof r.description ? r.description : "",
            size: "video",
            asset: (0, i.jsx)("img", { alt: "", src: o, className: k.Sl }),
            actions: [
                {
                    text: w.intl.string(w.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, r.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    if (null != d)
        return (0, i.jsx)(Z, {
            targetElementRef: l,
            title: w.intl.string(H.default.Ygpx4Q),
            body: w.intl.string(H.default.mmNkUA),
            size: "video",
            asset: "https://cdn.discordapp.com/assets/content/6ffaa21345f63322cf7ff8725e4e087b8c32968b8b7ba55822f0c369d7f0c03b.gif",
            actions: [
                {
                    text: w.intl.string(w.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, d.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let c = n.find((e) => D.m_.has(e.skuId));
    if (null != c)
        return (0, i.jsx)(Z, {
            targetElementRef: l,
            title: w.intl.string(H.default["kA2c+n"]),
            body: w.intl.string(H.default.TUilLj),
            asset: (0, i.jsx)("img", {
                alt: "",
                src: "https://cdn.discordapp.com/assets/content/196e929b196180fe33dc1fca35f40478270ff03434e24f72ca3cc64ee94222b4.png",
                className: k.Sl,
            }),
            actions: [
                {
                    text: w.intl.string(w.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, c.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let u = n.find((e) => D.aH.has(e.skuId));
    if (null != u)
        return (0, i.jsx)(Z, {
            targetElementRef: l,
            title: w.intl.string(H.default["kA2c+n"]),
            body: w.intl.string(H.default.TUilLj),
            asset: (0, i.jsx)("img", {
                alt: "",
                src: "https://cdn.discordapp.com/assets/content/477c3ad9764f37e0991cbcd8a222b8270988e9dd81e5bb3a88f47944fd5e1c4d.gif",
                className: k.Sl,
            }),
            actions: [
                {
                    text: w.intl.string(w.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, u.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let h = n.find((e) => e.skuId === a.zY);
    return null != h
        ? (0, i.jsx)(Z, {
              targetElementRef: l,
              title: w.intl.string(H.default.rp0Ff1),
              body: w.intl.string(H.default["3L/DZq"]),
              size: "video",
              asset: (0, i.jsx)("img", {
                  alt: "",
                  src: "https://cdn.discordapp.com/assets/content/838731e8db0e1b209bb8b20d5acefb9effe09952f60a13067ab7ad92887b39ad.png",
                  className: k.Sl,
              }),
              actions: [
                  {
                      text: w.intl.string(w.t.RzWDqY),
                      variant: "primary",
                      onClick: () => {
                          (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, h.skuId);
                      },
                  },
              ],
              markAsDismissed: s,
          })
        : null;
}
function z(e) {
    let { guildId: t, type: n, markAsDismissed: l, channelRowRef: s } = e,
        { available: r } = (0, N.A)(t),
        { gameName: a, gameName2: d } = (0, p.A)(),
        c = (0, o.bG)([m.Ay], () => m.Ay.useReducedMotion);
    return (0, i.jsx)(Z, {
        size: "video",
        targetElementRef: s,
        asset: (0, i.jsx)(h.E, {
            withReducedMotion: "halt",
            fit: "contain",
            className: k.Sl,
            stateMachine: c ? "SM_Main_Int" : "SM_Auto",
        }),
        title: w.intl.string(n === x.o.GAME_SERVER_HOSTING_AVAILABLE ? B.default.wXLChx : B.default["8z8RpY"]),
        body:
            n === x.o.GAME_SERVER_HOSTING_AVAILABLE
                ? w.intl.formatToPlainString(B.default["7KXp9J"], { gameName: a, gameName2: d })
                : w.intl.format(B.default["IQ1E+d"], { boostCount: r }),
        actions: [
            {
                text: w.intl.string(w.t.RzWDqY),
                variant: "primary",
                onClick: () => (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_GAME_SERVER_HOSTING_AVAILABLE),
            },
        ],
        markAsDismissed: l,
    });
}
function X(e) {
    let { guildId: t, markAsDismissed: n, channelRowRef: l } = e,
        s = (0, o.bG)([m.Ay], () => m.Ay.useReducedMotion);
    return (0, i.jsx)(Z, {
        size: "video",
        targetElementRef: l,
        asset: (0, i.jsx)(h.E, {
            withReducedMotion: "halt",
            fit: "contain",
            className: k.Sl,
            stateMachine: s ? "SM_Main_Int" : "SM_Auto",
        }),
        title: w.intl.string(B.default["eX64+z"]),
        body: w.intl.string(B.default.NpgfEB),
        actions: [
            {
                text: w.intl.string(w.t.RzWDqY),
                variant: "primary",
                onClick: () => {
                    (n(P.i.TAKE_ACTION), (0, _.pX)(M.BVt.CHANNEL(t, O.VV.GAME_SERVERS)));
                },
            },
        ],
        markAsDismissed: n,
    });
}
function q(e) {
    let { guildId: t, markAsDismissed: n, channelRowRef: l } = e,
        { gameName: s, gameName2: r } = (0, p.A)(),
        a = (0, o.bG)([m.Ay], () => m.Ay.useReducedMotion);
    return (0, i.jsx)(Z, {
        size: "video",
        targetElementRef: l,
        position: "bottom",
        align: "center",
        alignmentStrategy: "edge",
        caretConfig: { align: "center" },
        asset: (0, i.jsx)(h.E, {
            withReducedMotion: "halt",
            fit: "contain",
            className: k.Sl,
            stateMachine: a ? "SM_Main_Int" : "SM_Auto",
        }),
        title: w.intl.string(B.default.t3LNW1),
        body: w.intl.formatToPlainString(B.default.V9qFAU, { gameName: s, gameName2: r }),
        actions: [
            {
                text: w.intl.string(B.default.k0Y0BE),
                variant: "primary",
                onClick: () => {
                    (n(P.i.TAKE_ACTION),
                        (0, f.K4)({
                            guildId: t,
                            location: { section: M.JJy.GUILD_HEADER, object: M.ZSU.BUTTON_CTA },
                            scrollToPowerupCards: !0,
                        }));
                },
            },
        ],
        markAsDismissed: n,
    });
}
function J(e) {
    let { guildId: t, markAsDismissed: n, channelRowRef: l, ...s } = e,
        r = (0, b.A)(t);
    return (0, i.jsx)(Z, {
        targetElementRef: l,
        ...s,
        asset: (0, i.jsx)(C.default, { gameId: V.Yh.FEATURED_GAME_ID }),
        aspectRatio: "6/4",
        title: w.intl.string(B.default["wy+j5s"]),
        body: w.intl.formatToPlainString(B.default["7OETrT"], {
            gameName: V.Yh.FEATURED_GAME_NAME,
            gameName2: V.Yh.SECOND_GAME_NAME,
            gameName3: V.Yh.THIRD_GAME_NAME,
        }),
        actions: [
            {
                text: w.intl.string(B.default.k0Y0BE),
                variant: "primary",
                onClick: () => {
                    (n(P.i.TAKE_ACTION),
                        r
                            ? (0, G.A)(t, g.A.GUILD_POWERUPS_COACHMARK_GAME_SERVER_NEW_GAMES, "0")
                            : (0, f.K4)({
                                  guildId: t,
                                  location: { section: M.JJy.GUILD_HEADER, object: M.ZSU.BUTTON_CTA },
                                  scrollToPowerupCards: !0,
                              }));
                },
            },
        ],
        markAsDismissed: n,
    });
}
function $(e) {
    let { guildId: t, powerup: n, channelRowRef: s, markAsDismissed: r, ...a } = e,
        { available: o } = (0, N.A)(t),
        d = n.cost - o,
        c = (0, S.A)(n, !0),
        { analyticsLocations: u } = (0, A.Ay)(g.A.GUILD_POWERUPS_COACHMARK_BOOST_TO_UNLOCK),
        h = (0, b.A)(t),
        m = l.useRef(null);
    return (0, i.jsx)(Z, {
        asset:
            n.type === D.o9.LEVEL
                ? (0, i.jsx)(v, { powerup: n, eventTargetRef: m, className: k.Lj })
                : (0, i.jsx)("img", { alt: "", src: c, className: k.Sl }),
        title: w.intl.string(H.default.n37JhA),
        body: w.intl.formatToPlainString(h || n.type === D.o9.LEVEL ? H.default.Yr1ogl : H.default["7MZ2tu"], {
            boostCount: d,
            perkName: n.title,
        }),
        actions: [
            {
                text: w.intl.string(w.t.oPAx73),
                variant: "primary",
                onClick: async () => {
                    let e = I.A.getGuild(t);
                    if (null == e) return;
                    let i = { page: M.liQ.GUILD_CHANNEL, section: M.JJy.GUILD_HEADER };
                    (await (0, E.g)({
                        guild: e,
                        numberOfBoostsToAdd: d,
                        analyticsLocation: i,
                        analyticsLocations: u,
                        intent: n.type === D.o9.PERK ? D.Pn.PERK : void 0,
                    }),
                        r(P.i.TAKE_ACTION));
                },
            },
        ],
        targetElementRef: s,
        markAsDismissed: r,
        ...a,
    });
}
function Z(e) {
    let {
        caretConfig: t = { align: "start" },
        position: n = "right",
        align: l = "top",
        alignmentStrategy: s = "edge",
        markAsDismissed: r,
        size: a = "lg",
        asset: o,
        aspectRatio: c,
        ...h
    } = e;
    return (0, i.jsx)(u.A, {
        ...h,
        gradientColor: "pink",
        graphic: {
            type: "dynamic",
            component: d.DynamicGraphicComponent.GUILD_POWERUPS_COACHMARK_ASSET,
            props: { asset: o },
            aspectRatio: c,
        },
        size: a,
        shouldShow: !0,
        position: n,
        caretConfig: t,
        alignmentStrategy: s,
        align: l,
        scrollBehavior: "close",
        onRequestClose: () => r?.(P.i.USER_DISMISS),
    });
}
