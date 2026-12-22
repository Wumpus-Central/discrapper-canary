n.d(t, { Gw: () => F, mn: () => k, HW: () => V, bo: () => B, UB: () => w, lw: () => H });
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
    p = n(688810),
    A = n(987144),
    C = n(976860),
    f = n(71393),
    E = n(990208),
    _ = n(864310),
    I = n(363487),
    x = n(828162),
    S = n(652242),
    N = n(54759),
    b = n(768179),
    y = n(817943);
function G(e) {
    let { powerup: t, eventTargetRef: n, className: l } = e,
        s = { eventTargetRef: n, fit: "contain", className: l };
    switch (t.skuId) {
        case a.ec:
            return (0, i.jsx)(N.t, { ...s });
        case a.RV:
            return (0, i.jsx)(b.J, { ...s });
        case a.YG:
            return (0, i.jsx)(y.z, { ...s });
        default:
            return null;
    }
}
var T = n(742534),
    j = n(867060),
    v = n(568065),
    L = n(652215),
    U = n(746080),
    R = n(49999),
    D = n(990506),
    M = n(146587),
    O = n(428012),
    P = n(120336);
function V(e) {
    let { guildId: t, powerup: n, channelRowRef: l, markAsDismissed: s } = e;
    return (0, i.jsx)(Y, {
        asset: (0, i.jsx)(S.b, { className: r()(P.Sl, P.SV) }),
        title: M.intl.formatToPlainString(D.default["Zg/m9K"], { perkName: n.title }),
        body: M.intl.formatToPlainString(D.default["1EGXSK"], { perkName: n.title }),
        actions: [
            {
                text: M.intl.string(M.t.RzWDqY),
                variant: "primary",
                onClick: () => (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_LEVEL_UP, n.skuId),
            },
        ],
        targetElementRef: l,
        markAsDismissed: s,
    });
}
function w(e) {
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
        title: M.intl.string(D.default.QpQBPQ),
        body: M.intl.string(D.default["6hn0xF"]),
        action: {
            text: M.intl.string(M.t.RzWDqY),
            variant: "primary",
            onClick: () => {
                (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERKS);
            },
        },
        onRequestClose: () => n?.(R.i.USER_DISMISS),
    });
}
function H(e) {
    let { guildId: t, powerups: n, channelRowRef: l, markAsDismissed: s } = e,
        a = (0, o.bG)([f.A], () => f.A.getGuild(t)?.name),
        { onActivate: d, isLoading: c, error: u } = (0, T.A)(t, n[0]),
        h = (0, E.A)(n[0], !0);
    if (((0, j.A)(u), 0 === n.length)) return;
    let m =
            n.length >= 3
                ? M.intl.formatToPlainString(D.default["6Sv+3M"], {
                      perk: n[0].title,
                      perk2: n[1].title,
                      perk3: n[2].title,
                  })
                : 2 === n.length
                  ? M.intl.formatToPlainString(D.default.wcQOqC, { perks: `${n[0].title} & ${n[1].title}` })
                  : M.intl.formatToPlainString(D.default.ZF8NT6, { perk: n[0].title }),
        p = 1 === n.length;
    return (0, i.jsx)(Y, {
        size: 1 === n.length ? "video" : "lg",
        asset:
            n.length > 1
                ? (0, i.jsx)(S.b, { className: r()(P.Sl, P.SV) })
                : (0, i.jsx)("img", { alt: "", src: h, className: P.Sl }),
        title: M.intl.formatToPlainString(D.default.LmpChE, { guildName: a }),
        body: m,
        actions: [
            {
                text: p ? M.intl.string(D.default.gSxlHf) : M.intl.string(M.t.RzWDqY),
                variant: "primary",
                onClick: (e) => {
                    (e.stopPropagation(), p ? d() : (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_PURCHASEABLE_PERKS));
                },
                loading: c,
            },
        ],
        targetElementRef: l,
        markAsDismissed: s,
    });
}
function B(e) {
    let { guildId: t, powerups: n, channelRowRef: l, markAsDismissed: s } = e,
        r = n.find((e) => e.skuId === a.d0),
        o =
            (0, E.A)(r, !0) ??
            "https://cdn.discordapp.com/assets/content/a43712d53d007cf7433bb7934419b46aa86e2edaa3fabe5486e92f1d8cf23a83.png",
        d = n.find((e) => e.skuId === a.FB);
    if (null != r)
        return (0, i.jsx)(Y, {
            targetElementRef: l,
            title: r.title,
            body: "string" == typeof r.description ? r.description : "",
            size: "video",
            asset: (0, i.jsx)("img", { alt: "", src: o, className: P.Sl }),
            actions: [
                {
                    text: M.intl.string(M.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, r.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    if (null != d)
        return (0, i.jsx)(Y, {
            targetElementRef: l,
            title: M.intl.string(D.default.Ygpx4Q),
            body: M.intl.string(D.default.mmNkUA),
            size: "video",
            asset: "https://cdn.discordapp.com/assets/content/6ffaa21345f63322cf7ff8725e4e087b8c32968b8b7ba55822f0c369d7f0c03b.gif",
            actions: [
                {
                    text: M.intl.string(M.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, d.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let c = n.find((e) => v.m_.has(e.skuId));
    if (null != c)
        return (0, i.jsx)(Y, {
            targetElementRef: l,
            title: M.intl.string(D.default["kA2c+n"]),
            body: M.intl.string(D.default.TUilLj),
            asset: (0, i.jsx)("img", {
                alt: "",
                src: "https://cdn.discordapp.com/assets/content/196e929b196180fe33dc1fca35f40478270ff03434e24f72ca3cc64ee94222b4.png",
                className: P.Sl,
            }),
            actions: [
                {
                    text: M.intl.string(M.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, c.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let u = n.find((e) => v.aH.has(e.skuId));
    if (null != u)
        return (0, i.jsx)(Y, {
            targetElementRef: l,
            title: M.intl.string(D.default["kA2c+n"]),
            body: M.intl.string(D.default.TUilLj),
            asset: (0, i.jsx)("img", {
                alt: "",
                src: "https://cdn.discordapp.com/assets/content/477c3ad9764f37e0991cbcd8a222b8270988e9dd81e5bb3a88f47944fd5e1c4d.gif",
                className: P.Sl,
            }),
            actions: [
                {
                    text: M.intl.string(M.t.RzWDqY),
                    variant: "primary",
                    onClick: () => {
                        (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, u.skuId);
                    },
                },
            ],
            markAsDismissed: s,
        });
    let h = n.find((e) => e.skuId === a.zY);
    return null != h
        ? (0, i.jsx)(Y, {
              targetElementRef: l,
              title: M.intl.string(D.default.rp0Ff1),
              body: M.intl.string(D.default["3L/DZq"]),
              size: "video",
              asset: (0, i.jsx)("img", {
                  alt: "",
                  src: "https://cdn.discordapp.com/assets/content/838731e8db0e1b209bb8b20d5acefb9effe09952f60a13067ab7ad92887b39ad.png",
                  className: P.Sl,
              }),
              actions: [
                  {
                      text: M.intl.string(M.t.RzWDqY),
                      variant: "primary",
                      onClick: () => {
                          (0, x.A)(t, g.A.GUILD_POWERUPS_COACHMARK_NEW_PERK_AVAILABLE, h.skuId);
                      },
                  },
              ],
              markAsDismissed: s,
          })
        : null;
}
function k(e) {
    let { guildId: t, markAsDismissed: n, channelRowRef: l } = e,
        s = (0, o.bG)([m.Ay], () => m.Ay.useReducedMotion);
    return (0, i.jsx)(Y, {
        size: "video",
        targetElementRef: l,
        asset: (0, i.jsx)("div", {
            role: "img",
            "aria-label": M.intl.string(O.default.rNxeyf),
            className: P.Sl,
            children: (0, i.jsx)(h.E, {
                withReducedMotion: "halt",
                fit: "contain",
                className: P.Sl,
                stateMachine: s ? "SM_Main_Int" : "SM_Auto",
            }),
        }),
        title: M.intl.string(O.default["eX64+z"]),
        body: M.intl.string(O.default.NpgfEB),
        actions: [
            {
                text: M.intl.string(M.t.RzWDqY),
                variant: "primary",
                onClick: () => {
                    (n(R.i.TAKE_ACTION), (0, C.pX)(L.BVt.CHANNEL(t, U.VV.GAME_SERVERS)));
                },
            },
        ],
        markAsDismissed: n,
    });
}
function F(e) {
    let { guildId: t, powerup: n, channelRowRef: s, markAsDismissed: r, ...a } = e,
        { available: o } = (0, _.A)(t),
        d = n.cost - o,
        c = (0, E.A)(n, !0),
        { analyticsLocations: u } = (0, p.Ay)(g.A.GUILD_POWERUPS_COACHMARK_BOOST_TO_UNLOCK),
        h = (0, I.A)(t),
        m = l.useRef(null);
    return (0, i.jsx)(Y, {
        asset:
            n.type === v.o9.LEVEL
                ? (0, i.jsx)(G, { powerup: n, eventTargetRef: m, className: P.Lj })
                : (0, i.jsx)("img", { alt: "", src: c, className: P.Sl }),
        title: M.intl.string(D.default.n37JhA),
        body: M.intl.formatToPlainString(h || n.type === v.o9.LEVEL ? D.default.Yr1ogl : D.default["7MZ2tu"], {
            boostCount: d,
            perkName: n.title,
        }),
        actions: [
            {
                text: M.intl.string(M.t.oPAx73),
                variant: "primary",
                onClick: async () => {
                    let e = f.A.getGuild(t);
                    if (null == e) return;
                    let i = { page: L.liQ.GUILD_CHANNEL, section: L.JJy.GUILD_HEADER };
                    (await (0, A.g)({
                        guild: e,
                        numberOfBoostsToAdd: d,
                        analyticsLocation: i,
                        analyticsLocations: u,
                        intent: n.type === v.o9.PERK ? v.Pn.PERK : void 0,
                    }),
                        r(R.i.TAKE_ACTION));
                },
            },
        ],
        targetElementRef: s,
        markAsDismissed: r,
        ...a,
    });
}
function Y(e) {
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
        onRequestClose: () => r?.(R.i.USER_DISMISS),
    });
}
