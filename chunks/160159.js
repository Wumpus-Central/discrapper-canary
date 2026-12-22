(n.r(t), n.d(t, { default: () => tP }));
var l = n(477900),
    i = n(582128),
    s = n(404598),
    r = n(855986),
    o = n(688810),
    a = n(139286),
    d = n(343446),
    u = n(976860),
    c = n(71393),
    m = n(363487);
(n(321073), n(323874), n(14289), n(35956));
var p = n(503698),
    g = n.n(p),
    f = n(95362),
    h = n(192308),
    x = n(104510),
    A = n(534514),
    I = n(834730),
    v = n(942857),
    E = n(793574),
    b = n(263775),
    j = n(831617),
    y = n(828334),
    S = n(43990),
    _ = n(577930),
    N = n(646514);
function w(e) {
    return e
        ? { textColor: "text-default", iconColor: N.A.colors.TEXT_DEFAULT }
        : { textColor: "text-muted", iconColor: N.A.colors.TEXT_MUTED };
}
var C = n(475669),
    G = n(454908),
    T = n(628049),
    R = n(428012),
    k = n(146587),
    L = n(904629);
function D(e) {
    let t = (0, r.bG)([C.A], () => C.A.getStateForGuild(e));
    return i.useMemo(() => {
        let e = Object.values(t?.entitlements ?? {});
        return 0 === e.length ? [] : (0, L.k)(e);
    }, [t?.entitlements]);
}
var P = n(990506),
    O = n(144977),
    U = n(568065),
    B = n(929729),
    V = n(517826);
function M(e) {
    let t,
        n,
        { guildId: s } = e,
        o = i.useRef(null),
        { state: a, lowestGameServerCost: d } = (0, r.cf)([C.A], () => ({
            state: C.A.getStateForGuild(s),
            lowestGameServerCost: C.A.getLowestGameCostForGuild(s),
        })),
        u =
            ((t = (0, r.bG)([C.A], () => C.A.getStateForGuild(s)?.entitlements, [s])),
            (n = D(s)),
            i.useMemo(() => {
                if (0 !== Object.values(t ?? {}).length)
                    return n.length > 0
                        ? { type: "expiring", expiringAt: n[0].ends_at }
                        : { type: "active", statusText: k.intl.string(P.default.FFLkmx) };
            }, [n, t])),
        { gameName: c, gameName2: m } = (function () {
            let { data: e } = (0, G.I)(T.FG),
                { data: t } = (0, G.I)(T.LC);
            return {
                gameName: e?.name ?? k.intl.string(R.default["1Ar+xX"]),
                gameName2: t?.name ?? k.intl.string(R.default.GpNuPI),
            };
        })(),
        { textColor: p } = w(u?.type === "active");
    return null == a
        ? null
        : (0, l.jsxs)(_.NI, {
              label: k.intl.string(R.default["B3OfL/"]),
              badge: U.ys["0"],
              isActive: u?.type === "active",
              isWarning: u?.type === "expiring",
              onClick: () => (0, O.A)({ guildId: s, analyticsLocation: E.A.GUILD_POWERUPS_OVERVIEW }),
              children: [
                  (0, l.jsx)("div", {
                      className: g()(B.ZS, V.Sl),
                      children: (0, l.jsx)(y.E, {
                          withReducedMotion: "halt",
                          eventTargetRef: o,
                          className: B.Sl,
                          fit: "contain",
                          stateMachine: "SM_Main_Int",
                      }),
                  }),
                  (0, l.jsx)(_.Ft, {
                      title: k.intl.string(R.default["B3OfL/"]),
                      textColor: p,
                      footer: (0, l.jsx)(_.$L, { cost: d ?? 0, costDecorator: "+", status: u }),
                      children: (0, l.jsx)(I.E, {
                          className: V.h_,
                          color: p,
                          variant: "body-sm/medium",
                          children: k.intl.format(R.default["+UqyGU"], { gameName: c, gameName2: m }),
                      }),
                  }),
                  (0, l.jsx)(_.kd, {
                      children: (0, l.jsx)(S.$, {
                          variant: "primary",
                          fullWidth: !0,
                          text:
                              Object.values(a.entitlements).length > 0
                                  ? k.intl.string(R.default.PuvU5b)
                                  : k.intl.string(R.default.b62EHM),
                          onClick: (e) => {
                              (e.stopPropagation(),
                                  (0, O.A)({ guildId: s, analyticsLocation: E.A.GUILD_POWERUPS_OVERVIEW }));
                          },
                      }),
                  }),
              ],
          });
}
var W = n(742589),
    F = n(645619),
    $ = n(512750),
    K = n(554146),
    X = n(162362),
    z = n(456124),
    H = n(583157),
    J = n(563691),
    Q = n(533993);
n(667532);
let Z = { guildTagsBadgePacks: [$.tv, $.OJ, $.Ht, $.jF] },
    q = Object.entries(Z).reduce((e, t) => {
        let [n, l] = t;
        for (let t of l) e[t] = n;
        return e;
    }, {}),
    Y = [U.o9.LEVEL, U.o9.PERK];
var ee = n(408278),
    et = n(789645),
    en = n(406810),
    el = n(28863),
    ei = n(807098),
    es = n(637706),
    er = n(788883),
    eo = n(7667),
    ea = n(705982);
function ed(e) {
    let { componentId: t, componentType: n, promotionId: i, banner: s, onDismiss: r } = e,
        o = (0, ei.T)(s.asset),
        { countdownText: a, terms: d } = (0, eo.A)(i),
        u = (0, es.C)(s.helpArticle, ""),
        c = [s.body, d].filter((e) => "" !== e).join(" ");
    return (0, l.jsxs)("div", {
        className: ea.kL,
        children: [
            (0, l.jsx)(er.A, {
                componentType: n,
                componentId: t,
                promotionId: i,
                dismissibleContent: K.M.GUILD_BOOST_TAB_BANNER,
            }),
            (0, l.jsx)("div", {
                className: g()(ea.X8, "theme-dark"),
                children: (0, l.jsx)(ee.K, {
                    variant: "icon-only",
                    size: "md",
                    "aria-label": k.intl.string(k.t.WAI6xu),
                    onClick: r,
                    icon: et.XSmallIcon,
                }),
            }),
            null != o && "" !== o && (0, l.jsx)("img", { src: o, className: ea.LY, alt: "" }),
            (0, l.jsxs)("div", {
                className: ea.FS,
                children: [
                    null != a &&
                        (0, l.jsxs)("div", {
                            className: ea.qW,
                            children: [
                                (0, l.jsx)(en.ClockIcon, {
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: "currentColor",
                                    className: ea.y,
                                }),
                                (0, l.jsx)(I.E, { variant: "body-xs/semibold", color: "text-default", children: a }),
                            ],
                        }),
                    (0, l.jsx)(I.E, { variant: "body-md/semibold", color: "text-default", children: s.header }),
                    (0, l.jsxs)(I.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        children: [
                            c,
                            null != u &&
                                (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        "" !== c && " ",
                                        (0, l.jsx)(el.Anchor, { className: ea.nf, href: u.url, children: u.linkText }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var eu = n(182859),
    ec = n(652215);
let em = { page: ec.liQ.GUILD_POWERUPS_OVERVIEW, section: ec.JJy.GUILD_POWERUPS_OVERVIEW_SIDEBAR, object: ec.ZSU.CARD };
function ep(e) {
    let { slot: t, guildId: n } = e,
        { content: i, variant: s } = t;
    if (null == i) return null;
    switch (i.kind) {
        case "banner":
            return (0, l.jsx)(ed, {
                componentId: i.componentId,
                componentType: i.componentType,
                promotionId: i.promotionId,
                banner: i.banner,
                onDismiss: i.onDismiss,
            });
        case "video":
            return (0, l.jsx)(eu.A, {
                guildId: n,
                variant: s,
                analyticsLocation: em,
                onDismiss: i.onDismiss ?? void 0,
            });
    }
}
var eg = n(568548),
    ef = n(573650),
    eh = n(149971),
    ex = n(210273),
    eA = n(998418),
    eI = n(722523),
    ev = n(294384),
    eE = n(813847),
    eb = n(224331);
function ej(e) {
    let { guildId: t, powerup: n, className: i } = e,
        s = (0, eA.Ay)(t, n),
        r = s.type !== U.b_.LEVEL_ACTIVATED,
        o = (0, ev.A)(t, n, "GuildPowerupCardBodyFooter"),
        a = (0, eE.e)(n, s, o);
    return (0, l.jsx)(_.$L, { status: a, cost: r ? n.cost : void 0, className: i });
}
function ey(e) {
    let { guildId: t, powerup: n, badge: i, className: s, onHover: r, children: o } = e,
        a = (0, eA.Ay)(t, n),
        d = a.type !== U.b_.INACTIVE,
        u = a.sourceEntitlement?.ends_at != null,
        c = (0, ev.A)(t, n, "GuildPowerupCard"),
        m = (0, eb.A)(t, n);
    return (0, l.jsx)(_.NI, {
        label: n.title,
        isActive: d,
        isWarning: u,
        badge: i,
        canRollback: c,
        onClick: m,
        onMouseOver: () => r?.(!0),
        onMouseLeave: () => r?.(!1),
        className: s,
        children: o,
    });
}
var eS = n(867060),
    e_ = n(508155),
    eN = n(695578);
function ew(e) {
    let t,
        { active: n, nextActive: i, position: s, index: r } = e,
        o = [eg.v, ef.w, eh.H][r] ?? eg.v;
    return (
        (t = n && !1 !== i ? U.z0.FULL : n && !1 === i ? U.z0.HALF : U.z0.NONE),
        (0, l.jsxs)("div", {
            className: eN.progressContainer,
            children: [
                (0, l.jsx)("div", { className: g()(eN.progress, eN[s], eN[t]) }),
                (0, l.jsx)("div", {
                    className: g()(eN.boostContainer, V.JD, { [eN.boostContainerActive]: n, [V.vu]: n }),
                    children: (0, l.jsx)(o, { alt: "", ariaHidden: !0, size: 24 }),
                }),
            ],
        })
    );
}
function eC(e) {
    let { isActive: t, index: n } = e,
        { textColor: s, iconColor: r } = w(t),
        o = i.useMemo(() => {
            let e = e_.t[n];
            if (null == e) return [];
            let t = e.tier === ec.TVA.TIER_3 ? e.perks.slice(0, -1) : e.perks;
            return t?.map((e, t) => {
                let i = (0, ex.X)(e.perkIcon);
                return (0, l.jsxs)(
                    "div",
                    {
                        className: eN.perkRow,
                        children: [
                            (0, l.jsx)(i, { color: r, size: "sm" }),
                            (0, l.jsx)(I.E, {
                                className: eN.perkText,
                                color: s,
                                variant: "body-sm/normal",
                                children: e.getCopy(),
                            }),
                        ],
                    },
                    `perk-${n}-${t}`,
                );
            });
        }, [n, r, s]);
    return (0, l.jsxs)("div", {
        className: eN.perkRowContainer,
        children: [
            o,
            (0, l.jsx)("div", {
                className: eN.perkRow,
                children: (0, l.jsx)(I.E, {
                    color: s,
                    variant: "body-sm/normal",
                    children: k.intl.string(P.default.nIj3LZ),
                }),
            }),
        ],
    });
}
function eG(e) {
    let t,
        { guildId: n, index: s, powerup: r, nextPowerup: o } = e,
        a = (0, eA.Ay)(n, r),
        d = (0, eA.Ay)(n, o),
        u = a.type !== U.b_.INACTIVE,
        c = d.type !== U.b_.INACTIVE,
        m = a.type === U.b_.TIER_OVERRIDE_ACTIVATED,
        [p, g] = i.useState(void 0);
    ((0, eS.A)(p), (t = 0 === s ? U.At.START : null == o ? U.At.END : U.At.MIDDLE));
    let { textColor: f } = w(u);
    return (0, l.jsxs)(ey, {
        guildId: n,
        powerup: r,
        className: eN.card,
        children: [
            (0, l.jsx)(ew, { index: s, position: t, active: u, nextActive: null != o ? c : void 0 }),
            (0, l.jsx)(_.Ft, {
                title: r.title,
                textColor: f,
                footer: !m && (0, l.jsx)(ej, { className: eN.footer, guildId: n, powerup: r }),
                children: (0, l.jsx)(eC, { isActive: u, index: s }),
            }),
            !m && (0, l.jsx)(_.kd, { children: (0, l.jsx)(eI.Ay, { guildId: n, powerup: r, onError: g }) }),
        ],
    });
}
var eT = n(866665),
    eR = n(775602),
    ek = n(727419),
    eL = n(685073),
    eD = n(915667);
function eP(e, t) {
    let s = (0, m.A)(t) ?? !1,
        o = (0, r.bG)([F.A], () => F.A.getStateForGuild(t)?.allPowerups),
        a = (0, r.bG)([c.A], () => {
            let e = c.A.getGuild(t);
            return null != e && (0, eL.Rg)(e);
        });
    return i.useMemo(() => {
        let i = {};
        for (let r of e) {
            let e =
                "guildTagsBadgePacks" === r
                    ? (function (e) {
                          let { guildId: t, canUseBoosts: i, allPowerups: s, hasServerTags: r } = e,
                              o = k.intl.string(P.default.KC9HRW),
                              a = k.intl.string(P.default.GJiSmP),
                              d = s?.[$.SL],
                              u = k.intl.string(P.default["/egwJA"]),
                              c = r ? void 0 : k.intl.string(P.default.W6Vwn3),
                              m = r ? void 0 : k.intl.string(P.default.lvk1Gc),
                              p = r ? k.intl.string(P.default["9CfkLO"]) : k.intl.string(k.t["+7XY31"]),
                              g = r ? "secondary" : "expressive",
                              f = i
                                  ? () => {
                                        (r
                                            ? ek.A.open(t, ec.BEX.TAG, ec.JJy.GUILD_POWERUPS_OVERVIEW_CARD)
                                            : null != d && (0, eD.A)(t, d),
                                            (0, h.s7)());
                                    }
                                  : void 0;
                          return {
                              title: o,
                              description: a,
                              openModal: function (e) {
                                  let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                  (0, h.mM)(
                                      async () => {
                                          let { default: s } = await Promise.all([n.e(991051), n.e(837712)]).then(
                                              n.bind(n, 789267),
                                          );
                                          return (n) =>
                                              (0, l.jsx)(s, {
                                                  guildId: t,
                                                  title: o,
                                                  description: k.intl.string(P.default.BBRFRd),
                                                  powerups: e,
                                                  forceStaticImages: !0,
                                                  footerInfoText: m,
                                                  footerAction:
                                                      i && null != f && null != p
                                                          ? {
                                                                variant: g,
                                                                text: p,
                                                                icon: "expressive" === g ? x.BoostGemIcon : void 0,
                                                                onClick: f,
                                                            }
                                                          : void 0,
                                                  ...n,
                                              });
                                      },
                                      { onCloseCallback: s?.onModalClose },
                                  );
                              },
                              viewCta: u,
                              viewCtaTooltip: c,
                              image: {
                                  staticUrl:
                                      "https://cdn.discordapp.com/assets/content/8dd1f75ba9ef2e0587c9963de0964edc7577f98385e85372e9dc600d353dd3b1.png",
                                  animatedUrl:
                                      "https://cdn.discordapp.com/assets/content/54f74ffad2a1a6c57dd4284f05d14cdeffaf68b38d0543003a4f6a4ba74c9096.png",
                              },
                              forceStaticImages: !0,
                          };
                      })({ guildId: t, canUseBoosts: s, allPowerups: o, hasServerTags: a })
                    : void 0;
            null != e && (i[r] = e);
        }
        return i;
    }, [e, t, s, o, a]);
}
var eO = n(625361);
function eU(e) {
    let { guildId: t, group: n, powerups: s } = e,
        [o, a] = i.useState(!1),
        d = (0, r.bG)([eR.Ay], () => eR.Ay.useReducedMotion),
        u = eP([n], t)[n],
        c = !d && o ? u?.image?.animatedUrl : u?.image?.staticUrl,
        m = (function (e) {
            let t,
                { guildId: n, powerups: l } = e,
                i = (0, eA.jJ)(n, l),
                s = i.some((e) => e.type !== U.b_.INACTIVE);
            if (l.length <= 0) return null;
            let r = i.reduce(
                (e, t) => {
                    let { sourceEntitlement: n } = t,
                        l = n?.ends_at;
                    return null == l ? e : null == e || l < e ? l : e;
                },
                void 0,
            );
            null != r
                ? (t = { type: "expiring", expiringAt: r })
                : s && (t = { type: "active", statusText: k.intl.string(P.default.FFLkmx) });
            let o = i.reduce((e, t) => {
                    let { type: n, powerup: l } = t;
                    return n === U.b_.POWERUP_ACTIVATED ? e + l.cost : e;
                }, 0),
                a = i.reduce((e, t) => {
                    let { powerup: n } = t;
                    return e < (n?.cost ?? 0) ? e : (n?.cost ?? 0);
                }, i[0]?.powerup?.cost ?? 0),
                d = i.reduce((e, t) => {
                    let { powerup: n } = t;
                    return e + (n?.cost ?? 0);
                }, 0),
                u = s ? o : a;
            return {
                isActive: s,
                status: t,
                cost: u,
                costDecorator: !s && d > u ? "+" : void 0,
                expiringAt: r,
                activeCost: o,
                minCost: a,
                totalCost: d,
            };
        })({ guildId: t, powerups: s }),
        { textColor: p } = w(m?.isActive ?? !1);
    if (null == m || null == u) return null;
    let { status: g, cost: f, costDecorator: h } = m;
    return (0, l.jsxs)(_.NI, {
        label: u.title,
        isActive: g?.type === "active",
        isWarning: g?.type === "expiring",
        badge: u.badge,
        onClick: () => u.openModal(s),
        onMouseOver: () => a(!0),
        onMouseLeave: () => a(!1),
        children: [
            (0, l.jsx)("img", { alt: "", src: c, className: eO.S }),
            (0, l.jsx)(_.Ft, {
                title: u.title,
                textColor: p,
                footer: (0, l.jsx)(_.$L, { status: g, cost: f, costDecorator: h }),
                children: (0, l.jsx)(I.E, {
                    className: eO.h,
                    color: p,
                    variant: "body-sm/normal",
                    children: u.description,
                }),
            }),
            (0, l.jsx)(_.kd, {
                children:
                    u?.viewCtaTooltip != null
                        ? (0, l.jsx)(eT.m, {
                              asContainer: !0,
                              text: u.viewCtaTooltip,
                              delay: 100,
                              children: (0, l.jsx)(S.$, { text: u.viewCta, fullWidth: !0 }),
                          })
                        : (0, l.jsx)(S.$, { text: u.viewCta, fullWidth: !0 }),
            }),
        ],
    });
}
var eB = n(403362),
    eV = n(639060),
    eM = n(49999),
    eW = n(425138);
function eF(e) {
    let { markAsDismissed: t } = e;
    return (0, l.jsxs)("div", {
        className: eW.kL,
        children: [
            (0, l.jsx)("img", { alt: "", className: eW.Sl, src: "/assets/73b70c7aab95c776.svg" }),
            (0, l.jsx)(I.E, {
                color: "text-overlay-light",
                variant: "body-md/semibold",
                children: k.intl.string(P.default.diMhWc),
            }),
            (0, l.jsx)(I.E, {
                color: "text-overlay-light",
                variant: "body-sm/normal",
                children: k.intl.string(P.default.pycxTr),
            }),
            (0, l.jsx)("div", {
                className: eW.VN,
                children: (0, l.jsx)(ee.K, {
                    variant: "icon-only",
                    size: "md",
                    "aria-label": k.intl.string(k.t.cpT0Cq),
                    onClick: () => {
                        t(eM.i.USER_DISMISS);
                    },
                    icon: et.XSmallIcon,
                }),
            }),
        ],
    });
}
var e$ = n(972213),
    eK = n(695366),
    eX = n(168691);
function ez(e) {
    let { notificationConfig: t, markAsDismissed: n } = e;
    return (0, l.jsxs)("div", {
        className: eX.kL,
        children: [
            (0, l.jsx)("div", {
                className: eX.VN,
                children: (0, l.jsx)(ee.K, {
                    variant: "icon-only",
                    size: "md",
                    "aria-label": k.intl.string(k.t.cpT0Cq),
                    onClick: () => {
                        n(eM.i.USER_DISMISS);
                    },
                    icon: e$.XLargeIcon,
                }),
            }),
            (0, l.jsx)(eK.CircleErrorIcon, { color: N.A.colors.TEXT_FEEDBACK_WARNING, className: eX.Kk }),
            (0, l.jsx)(I.E, { variant: "body-md/semibold", color: "text-feedback-warning", children: t.title }),
            (0, l.jsx)(I.E, { variant: "body-sm/normal", children: t.description }),
        ],
    });
}
var eH = n(859241),
    eJ = n(864310),
    eQ = n(620019);
function eZ(e) {
    let { guildId: t, powerupNames: n, warnings: s } = e,
        {
            shouldShow: o,
            title: a,
            description: d,
        } = (function (e, t) {
            let { spent: n } = (0, eJ.A)(e),
                l = (0, r.bG)([eH.A], () => eH.A.getAppliedGuildBoostsForGuild(e), [e]),
                s = n - i.useMemo(() => l?.filter?.((e) => !e.ended && null == e.endsAt)?.length ?? 0, [l]);
            return i.useMemo(
                () =>
                    s <= 0
                        ? { shouldShow: !1, title: "", description: "", requiredBoostCount: 0 }
                        : {
                              shouldShow: !0,
                              title: k.intl.string(P.default.n5hQhc),
                              description: k.intl.formatToPlainString(P.default.iAaAiG, {
                                  boostCount: s,
                                  perksString: t.join(", "),
                              }),
                              requiredBoostCount: s,
                          },
                [s, t],
            );
        })(t, n);
    return o
        ? (0, l.jsxs)("div", {
              className: eQ.kL,
              children: [
                  (0, l.jsx)(eK.CircleErrorIcon, { color: N.A.colors.TEXT_FEEDBACK_WARNING, className: eQ.Kk }),
                  (0, l.jsx)(I.E, { variant: "body-md/semibold", color: "text-feedback-warning", children: a }),
                  (0, l.jsxs)(I.E, {
                      variant: "body-sm/normal",
                      children: [
                          d,
                          s?.map((e, t) =>
                              (0, l.jsx)(
                                  I.E,
                                  {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-warning",
                                      className: eQ.$e,
                                      children: e,
                                  },
                                  `warning-${t}`,
                              ),
                          ),
                      ],
                  }),
              ],
          })
        : null;
}
var eq = n(517352),
    eY = n(826673),
    e0 = n(641436),
    e1 = n(412260);
function e6(e) {
    let t = (function () {
            let e = (0, e0.uF)(eq.oW.GUILD_BOOST_TAB_BANNER),
                [t, n] = (0, b.Cc)(null != e ? K.M.GUILD_BOOST_TAB_BANNER : null, e?.promotionId ?? "", void 0, !0),
                l = i.useCallback(() => {
                    n(eM.i.USER_DISMISS);
                }, [n]),
                { isDismissed: s } = (0, eY.u$)(K.M.GUILD_BOOST_TAB_BANNER, e?.promotionId ?? ""),
                r = null != e && !s;
            if (null == e || t !== K.M.GUILD_BOOST_TAB_BANNER) return { isBannerEligible: r, shouldShow: !1 };
            let { surface: o, id: a, promotionId: d, componentType: u } = e;
            return {
                isBannerEligible: !0,
                shouldShow: !0,
                componentId: a,
                componentType: u,
                promotionId: d,
                banner: o,
                markAsDismissed: l,
            };
        })(),
        n = (0, r.bG)([e1.A], () => e1.A.isFetchingActivePromotions),
        l = "admin" !== e || t.isBannerEligible || n ? [] : [K.M.GUILD_POWERUPS_OVERVIEW_SIDEBAR_VIDEO_CARD],
        [s, o] = (0, b.kn)(l),
        a = i.useCallback(() => {
            o(eM.i.USER_DISMISS);
        }, [o]),
        d = null;
    t.shouldShow
        ? (d = {
              kind: "banner",
              componentId: t.componentId,
              componentType: t.componentType,
              promotionId: t.promotionId,
              banner: t.banner,
              onDismiss: t.markAsDismissed,
          })
        : "member" !== e || t.isBannerEligible || n
          ? s === K.M.GUILD_POWERUPS_OVERVIEW_SIDEBAR_VIDEO_CARD && (d = { kind: "video", onDismiss: a })
          : (d = { kind: "video", onDismiss: null });
    let u = n || t.isBannerEligible || d?.kind === "video";
    return { variant: e, content: d, isReserved: u };
}
var e5 = n(463080);
function e9(e) {
    let { text: t } = e;
    return (0, l.jsx)("div", {
        className: e5.ac,
        children: (0, l.jsx)(I.E, { variant: "body-sm/normal", children: t }),
    });
}
function e8(e) {
    let { guildId: t } = e,
        n = (0, r.bG)([c.A], () => c.A.getGuild(t)?.features.has(ec.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0)
            ? { shouldShow: !0, text: k.intl.string(P.default.l9n4QZ) }
            : { shouldShow: !1, text: "" },
        s = (function (e) {
            let t,
                n =
                    ((t = (0, r.bG)([F.A], () => F.A.getStateForGuild(e))),
                    i.useMemo(() => {
                        if (null == t) return [];
                        let { allPowerups: e, unlockedPowerups: n } = t;
                        return (0, L.k)(Object.values(n))
                            .map((t) => e[t.sku_id])
                            .filter(eB.Vq);
                    }, [t])),
                l = D(e),
                s = n.length > 0 || l.length > 0;
            if (!s) return { shouldShow: !1, expiringPowerups: [], expiringPowerupNames: [], warnings: [] };
            let o = l.length > 0 ? k.intl.string(R.default["B3OfL/"]) : void 0,
                a = [...n.map((e) => e.title), ...(null != o ? [o] : [])],
                d = [];
            return (
                n.some((e) => e.skuId === $.FB) && d.push(k.intl.string(P.default.Sfr0Jw)),
                l.length > 0 && d.push(k.intl.string(R.default.wiungr)),
                { shouldShow: s, expiringPowerups: n, expiringPowerupNames: a, warnings: d }
            );
        })(t),
        o = (function (e) {
            let t = (0, eV.A)(e, "GuildPowerupNotificationContainer"),
                n = [];
            null != t && n.push(t.dismissibleContent);
            let [l, i] = (0, b.ww)(n, e);
            return { shouldShow: null != t && l === t.dismissibleContent, notificationConfig: t, markAsDismissed: i };
        })(t),
        a = e6("admin"),
        d = (function (e) {
            let t = [];
            e || t.push(K.M.GUILD_POWERUPS_OVERVIEW_SIDEBAR_COACHMARK);
            let [n, l] = (0, b.kn)(t);
            return { shouldShow: null != n && n === K.M.GUILD_POWERUPS_OVERVIEW_SIDEBAR_COACHMARK, markAsDismissed: l };
        })(s.shouldShow || o.shouldShow || a.isReserved);
    return n.shouldShow || s.shouldShow || o.shouldShow || d.shouldShow || null != a.content
        ? (0, l.jsxs)("div", {
              className: e5.kL,
              children: [
                  (0, l.jsx)(I.E, {
                      tag: "div",
                      variant: "heading-sm/semibold",
                      color: "text-strong",
                      children: k.intl.string(P.default["3FRirU"]),
                  }),
                  n.shouldShow && (0, l.jsx)(e9, { text: n.text }),
                  s.shouldShow &&
                      (0, l.jsx)(eZ, { guildId: t, powerupNames: s.expiringPowerupNames, warnings: s.warnings }),
                  o.shouldShow &&
                      null != o.notificationConfig &&
                      (0, l.jsx)(ez, { notificationConfig: o.notificationConfig, markAsDismissed: o.markAsDismissed }),
                  (0, l.jsx)(ep, { slot: a, guildId: t }),
                  d.shouldShow && (0, l.jsx)(eF, { markAsDismissed: d.markAsDismissed }),
              ],
          })
        : null;
}
var e3 = n(652242);
function e4(e) {
    let { guildId: t, powerup: n, badge: s } = e,
        [r, o] = i.useState(void 0);
    (0, eS.A)(r);
    let [a, d] = i.useState(!1),
        { textColor: u } = w((0, eA.Ay)(t, n).type !== U.b_.INACTIVE);
    return (0, l.jsxs)(ey, {
        onHover: (e) => d(e),
        guildId: t,
        powerup: n,
        badge: s,
        children: [
            (0, l.jsx)(e3.l, { className: V.Sl, powerup: n, isHovering: a }),
            (0, l.jsx)(_.Ft, {
                title: n.title,
                textColor: u,
                footer: (0, l.jsx)(ej, { guildId: t, powerup: n }),
                children: (0, l.jsx)(I.E, {
                    className: V.h_,
                    color: u,
                    variant: "body-sm/normal",
                    children: n.description,
                }),
            }),
            (0, l.jsx)(_.kd, { children: (0, l.jsx)(eI.Ay, { guildId: t, powerup: n, onError: o }) }),
        ],
    });
}
var e7 = n(862482),
    e2 = n(721923),
    te = n(975571),
    tt = n(380572);
function tn(e) {
    let { count: t, type: n } = e,
        i = (function (e, t) {
            switch (t) {
                case U.yG.AVAILABLE:
                    return k.intl.formatToPlainString(P.default.BdRXZA, { boostCount: e });
                case U.yG.SPENT:
                    return k.intl.formatToPlainString(P.default.xvgIVG, { boostCount: e });
                case U.yG.TOTAL:
                    return k.intl.string(P.default["/F7Z2y"]);
            }
        })(t, n);
    return (0, l.jsxs)("div", {
        className: tt.k,
        role: "img",
        "aria-label": `${t}, ${i}`,
        children: [
            (0, l.jsxs)("div", {
                className: tt.N,
                "aria-hidden": "true",
                children: [
                    (0, l.jsx)(x.BoostGemIcon, {
                        size: "sm",
                        color:
                            n !== U.yG.AVAILABLE
                                ? N.A.colors.TEXT_MUTED
                                : N.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH,
                    }),
                    (0, l.jsx)(A.D, {
                        color: n !== U.yG.AVAILABLE ? "text-muted" : "text-strong",
                        variant: "body-lg/semibold",
                        children: t,
                    }),
                ],
            }),
            (0, l.jsx)(I.E, { "aria-hidden": "true", color: "text-muted", variant: "body-sm/normal", children: i }),
        ],
    });
}
var tl = n(690118);
function ti(e) {
    let { guildId: t } = e,
        n = (0, r.bG)([c.A], () => c.A.getGuild(t)),
        { available: i, spent: s, total: o } = (0, eJ.A)(t);
    if (null != n)
        return (0, l.jsxs)("div", {
            className: tl.kL,
            children: [
                (0, l.jsxs)("div", {
                    className: tl.N1,
                    children: [
                        (0, l.jsx)(I.E, {
                            tag: "div",
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            children: k.intl.string(P.default.hjvcLO),
                        }),
                        (0, l.jsx)(I.E, {
                            className: tl.C2,
                            variant: "body-sm/medium",
                            children: k.intl.format(P.default.fXE30d, {
                                helpDeskArticle: te.A.getArticleURL(ec.MVz.GUILD_BOOSTING_FAQ),
                            }),
                        }),
                    ],
                }),
                (0, l.jsxs)("div", {
                    className: tl.hQ,
                    children: [
                        (0, l.jsx)(tn, { count: i, type: U.yG.AVAILABLE }),
                        (0, l.jsx)(tn, { count: s, type: U.yG.SPENT }),
                        (0, l.jsx)(tn, { count: o, type: U.yG.TOTAL }),
                    ],
                }),
                (0, l.jsx)(e2.A, {
                    className: tl.S6,
                    guild: n,
                    analyticsLocation: {
                        page: ec.liQ.GUILD_POWERUPS_OVERVIEW,
                        section: ec.JJy.GUILD_POWERUPS_OVERVIEW_SIDEBAR,
                    },
                    color: e7.XD.CUSTOM,
                    size: e7.lO.LARGE,
                    icon: (0, l.jsx)(x.BoostGemIcon, {
                        className: tl.Ng,
                        size: "sm",
                        color: N.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH,
                    }),
                }),
            ],
        });
}
var ts = n(97808),
    tr = n(778712),
    to = n(463930),
    ta = n(730134),
    td = n(371347),
    tu = n(634850),
    tc = n(854627),
    tm = n(696451),
    tp = n(317525),
    tg = n(287809),
    tf = n(562153),
    th = n(253400),
    tx = n(985827);
let tA = th.Ay.getEnableHardwareAcceleration() ? ts.Js : ta.A;
function tI(e) {
    let { guildId: t } = e,
        n = (0, r.bG)([c.A], () => c.A.getGuild(t)),
        i = (0, r.bG)([tp.A], () => tp.A.getSortedRoles(t).find((e) => e.tags?.premium_subscriber === null)),
        s = (0, r.bG)([tg.default], () => tg.default.getCurrentUser()),
        o = s?.id,
        a = (0, r.bG)([tm.Ay], () => (null != o ? tm.Ay.getMember(t, o) : void 0), [o, t]),
        d = a?.premiumSince != null,
        u = (0, r.bG)([eR.Ay], () => eR.Ay.useReducedMotion),
        {
            avatarDecorationSrc: m,
            avatarSrc: p,
            eventHandlers: f,
        } = (0, tc.A)({ userId: s?.id, guildId: t, size: tr._3.SIZE_40, animateOnHover: !u });
    return null == n || null == a || null == s
        ? null
        : (0, l.jsxs)("div", {
              className: tx.ft,
              children: [
                  (0, l.jsxs)("div", {
                      className: tx.FS,
                      children: [
                          (0, l.jsx)(I.E, {
                              variant: "body-md/semibold",
                              color: "text-strong",
                              children: k.intl.string(d ? P.default.KSWK1U : P.default.XXXX5l),
                          }),
                          (0, l.jsx)(I.E, {
                              variant: "body-sm/normal",
                              children: k.intl.format(d ? P.default["7fWTg4"] : P.default["7PXeeQ"], {
                                  onClick: () => {
                                      (0, td.K4)({
                                          guildId: t,
                                          location: {
                                              section: ec.JJy.GUILD_POWERUPS_OVERVIEW_SIDEBAR,
                                              object: ec.ZSU.LEARN_MORE,
                                          },
                                      });
                                  },
                              }),
                          }),
                      ],
                  }),
                  null != i &&
                      !d &&
                      (0, l.jsx)(tu.V, {
                          avatar: (0, l.jsx)(tA, {
                              ...f,
                              user: s,
                              src: p,
                              avatarDecoration: m,
                              size: tr._3.SIZE_40,
                              "aria-hidden": !0,
                              animate: !0,
                          }),
                          username: (0, l.jsx)(to.g, {
                              variant: "body-md/semibold",
                              name: tf.Ay.getName(t, null, s),
                              colorString: i.colorString,
                              colorStrings: i.colorStrings,
                          }),
                          className: g()(tx.Qs, tx.cX),
                          message: k.intl.string(k.t["6OSasb"]),
                          decorations: (0, l.jsx)(x.BoostGemIcon, {
                              color: N.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH,
                              className: tx.$J,
                          }),
                      }),
                  (0, l.jsx)(e2.A, {
                      guild: n,
                      className: tx.Qs,
                      analyticsLocation: {
                          page: ec.liQ.GUILD_POWERUPS_OVERVIEW,
                          section: ec.JJy.GUILD_POWERUPS_OVERVIEW_SIDEBAR,
                      },
                      color: e7.XD.BRAND,
                      size: e7.lO.MEDIUM,
                      fullWidth: !0,
                      icon: (0, l.jsx)(x.BoostGemIcon, { className: tx.Ng, color: "currentColor", size: "sm" }),
                  }),
              ],
          });
}
var tv = n(559201),
    tE = n(949744),
    tb = n(661191),
    tj = n(492349),
    ty = n(776579),
    tS = n(5377),
    t_ = n(967144),
    tN = n(262001),
    tw = n(736541);
function tC(e) {
    let t,
        { boost: n, phase: i, sortKey: s } = e,
        {
            username: o,
            roleColor: a,
            roleColorStrings: d,
        } = (function (e) {
            let t = new Date(tb.default.extractTimestamp(e.id)),
                {
                    username: n,
                    roleColor: l,
                    roleColorStrings: i,
                } = (0, r.cf)(
                    [tm.Ay],
                    () => {
                        let t = tm.Ay.getMember(e.guildId, e.userId);
                        return {
                            username:
                                tm.Ay.getNick(e.guildId, e.userId) ?? e.user?.username ?? k.intl.string(k.t["30mdIx"]),
                            roleColor: t?.colorString ?? null,
                            roleColorStrings: t?.colorStrings ?? null,
                        };
                    },
                    [e],
                );
            return { timestamp: t, username: n, roleColor: l, roleColorStrings: i };
        })(n),
        u = (0, t_.gn)(n.guildId, n.userId, d ?? null),
        c = new Date(s),
        { Icon: m, color: p } = (function (e) {
            switch (e) {
                case "gave":
                    return { Icon: x.BoostGemIcon, color: N.A.colors.ICON_MUTED };
                case "expiring":
                    return { Icon: tj.BoostGemSlashIcon, color: N.A.colors.ICON_FEEDBACK_WARNING };
                case "expired":
                    return { Icon: tj.BoostGemSlashIcon, color: N.A.colors.ICON_FEEDBACK_CRITICAL };
            }
        })(i);
    return (0, l.jsxs)("div", {
        className: tN.og,
        children: [
            (0, l.jsx)(m, { color: p, size: "sm" }),
            (0, l.jsxs)("span", {
                className: tN.x$,
                children: [
                    (0, l.jsx)(I.E, {
                        tag: "span",
                        variant: "body-md/medium",
                        lineClamp: 1,
                        className: tN.IP,
                        children: (0, l.jsx)(eT.m, {
                            text: o,
                            shouldShow: !0,
                            asContainer: !0,
                            delay: 1e3,
                            children: (0, l.jsx)(to.g, {
                                variant: "body-md/semibold",
                                name: o,
                                colorString: a ?? null,
                                colorStrings: u,
                            }),
                        }),
                    }),
                    (0, l.jsx)(I.E, {
                        tag: "span",
                        variant: "body-md/normal",
                        className: tN.CC,
                        children: (function (e) {
                            switch (e.phase) {
                                case "gave":
                                    return k.intl.string(P.default.plwH8d);
                                case "expiring":
                                    return k.intl.formatToPlainString(P.default.vct4l8, { date: e.endsAt.valueOf() });
                                case "expired":
                                    return k.intl.string(P.default.hSXjlI);
                            }
                        })(e),
                    }),
                ],
            }),
            (0, l.jsx)(ty.A, {
                timestamp: c,
                timestampFormat:
                    0 === (t = (0, tS.m_)(c, new Date()))
                        ? `[${k.intl.string(k.t.mbs4NX)}]`
                        : -1 === t
                          ? `[${k.intl.string(k.t.ZdDLO0)}]`
                          : "L",
                className: g()(tw["body-xs/medium"], tN.vE),
            }),
        ],
    });
}
var tG = n(834205);
function tT(e) {
    let { guildId: t } = e,
        n = (function (e) {
            let t = (0, r.yK)([eH.A], () => eH.A.getAppliedGuildBoostsForGuild(e) ?? [], [e]),
                [n] = i.useState(() => Date.now()),
                l = i.useMemo(
                    () =>
                        t
                            .map((e) => {
                                let t =
                                        e.ended || (null != e.endsAt && e.endsAt.getTime() <= n)
                                            ? { phase: "expired" }
                                            : null != e.endsAt && e.endsAt.getTime() - n <= 2592e5
                                              ? { phase: "expiring", endsAt: e.endsAt }
                                              : { phase: "gave" },
                                    l = (function (e, t) {
                                        switch (t.phase) {
                                            case "gave":
                                                return tb.default.extractTimestamp(e.id);
                                            case "expiring":
                                                return t.endsAt.getTime() - 2592e5;
                                            case "expired":
                                                return e.endsAt?.getTime() ?? tb.default.extractTimestamp(e.id);
                                        }
                                    })(e, t);
                                return "expiring" === t.phase
                                    ? { boost: e, phase: "expiring", sortKey: l, endsAt: t.endsAt }
                                    : { boost: e, phase: t.phase, sortKey: l };
                            })
                            .sort((e, t) => t.sortKey - e.sortKey)
                            .slice(0, void 0),
                    [t, void 0, n],
                ),
                s = (0, r.yK)(
                    [tm.Ay],
                    () => {
                        let t = new Set();
                        return (
                            l.forEach((n) => {
                                let { boost: l } = n;
                                null == tm.Ay.getMember(e, l.userId) && t.add(l.userId);
                            }),
                            Array.from(t)
                        );
                    },
                    [e, l],
                );
            i.useEffect(() => {
                s.length > 0 && s.forEach((t) => tE.A.requestMember(e, t));
            }, [e, s]);
            let o = (0, r.bG)([c.A], () => c.A.getGuild(e)?.premiumSubscriberCount),
                a = i.useMemo(() => t.filter((e) => !e.ended).length, [t]),
                d = (0, r.bG)([eH.A], () => null != eH.A.getLastFetchedAtForGuild(e), [e]);
            return (
                i.useEffect(() => {
                    (o === a && d) || (0, tv.VU)(e, { includeEnded: !0 });
                }, [e, o, a, d]),
                l
            );
        })(t);
    return 0 === n.length
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(A.D, {
                      className: tG.w,
                      variant: "heading-sm/semibold",
                      color: "text-strong",
                      children: k.intl.string(k.t.yM9Krm),
                  }),
                  (0, l.jsx)(f.Ip, {
                      className: tG.k,
                      fade: !0,
                      children: n.map((e) => (0, l.jsx)(tC, { ...e }, `boost-${e.boost.id}`)),
                  }),
              ],
          });
}
var tR = n(726724);
function tk(e) {
    let { guildId: t } = e,
        n = e6("member");
    return (0, l.jsxs)("div", {
        className: tR.CG,
        children: [(0, l.jsx)(ep, { slot: n, guildId: t }), (0, l.jsx)(tI, { guildId: t })],
    });
}
function tL(e) {
    let { children: t, title: n } = e,
        s = i.useRef(null),
        r = i.useRef(null),
        [o, a] = i.useState({ left: !1, right: !1 });
    return (
        i.useEffect(() => {
            let e = r.current;
            if (null == e) return;
            let t = 0;
            function n() {
                let n = Math.abs(e.scrollLeft);
                s.current?.style.setProperty("--custom-level-scroll-offset", `${-e.scrollLeft}px`);
                let l = t > 1,
                    i = l && n > 1,
                    r = l && n < t - 1;
                a((e) => (e.left === i && e.right === r ? e : { left: i, right: r }));
            }
            function l() {
                ((t = e.scrollWidth - e.clientWidth),
                    s.current?.style.setProperty(
                        "--custom-level-scrollbar-height",
                        `${e.offsetHeight - e.clientHeight}px`,
                    ),
                    n());
            }
            let i = new ResizeObserver(l);
            return (
                i.observe(e),
                e.addEventListener("scroll", n, { passive: !0 }),
                l(),
                () => {
                    (i.disconnect(), e.removeEventListener("scroll", n));
                }
            );
        }, []),
        (0, l.jsxs)("div", {
            ref: s,
            className: g()(tR.SE, { [tR.j$]: o.left, [tR.QQ]: o.right }),
            children: [
                (0, l.jsx)(f.Ip, {
                    ref: r,
                    className: tR.dU,
                    orientation: "auto",
                    scrollbarGutter: !1,
                    fade: !0,
                    disableFocusRingScope: !0,
                    role: "region",
                    "aria-label": n,
                    tabIndex: 0,
                    children: t,
                }),
                (0, l.jsx)("div", {
                    className: tR.YP,
                    "aria-hidden": !0,
                    children: (0, l.jsx)("div", {
                        className: tR.pw,
                        children: i.Children.map(t, () => (0, l.jsx)("div", { className: tR.GX })),
                    }),
                }),
            ],
        })
    );
}
function tD(e) {
    let t,
        s,
        o,
        a,
        d,
        p,
        y,
        S,
        _,
        { guildId: N, powerupListingId: w, sourceAnalyticsLocation: C } = e;
    ((t = (0, j.C$)(N, "useLoadGuildPowerups")),
        i.useEffect(() => {
            t && (0, J.z9)(N);
        }, [N, t]),
        i.useEffect(() => {
            ((0, Q.AK)(N), (0, Q.Xd)(N));
        }, [N]));
    let G = (0, j.C$)(N, "GuildPowerupsOverview");
    (0, H.Pq)(N);
    let T = (0, r.bG)([F.A], () => F.A.getStateForGuild(N)),
        R = (0, m.A)(N),
        L = i.useRef(!1),
        { shouldShow: D, modalConfig: B } =
            ((s = (0, r.bG)([c.A], () => c.A.getGuild(N))),
            (o = (0, m.A)(N) ?? !1),
            (a = (0, r.bG)([F.A], () => F.A.getStateForGuild(N))),
            (d = a?.allPowerups?.[$.d0]),
            (p = (0, z.E)(N, "GuildPowerupsOverview")),
            (y = o && p && null != s),
            (S = i.useMemo(
                () =>
                    y
                        ? (function (e) {
                              let t = e?.storeRemovalDate;
                              if (null == e || null == t) return null;
                              let n = (0, X.A)(t);
                              return {
                                  dismissibleContent: K.M.GUILD_THEME_POWERUP_ROLLBACK_MODAL,
                                  header: `${e.title} ${k.intl.formatToPlainString(P.default["6e2ry1"], { dateString: n })}`,
                                  bodies: [
                                      k.intl.formatToPlainString(P.default.jd8fki, {
                                          startDate: n,
                                          endDate: n,
                                          perkName: e.title,
                                          boostCount: e.cost,
                                      }),
                                  ],
                                  hasCancelButton: !1,
                              };
                          })(d)
                        : null,
                [y, d],
            )),
            { shouldShow: y, modalConfig: S }),
        V = (0, v.A)(),
        ee = null == w && !V && null != B,
        et = [];
    D && ee && et.push(B.dismissibleContent);
    let [en, el] = (0, b.kn)(et),
        ei =
            ((_ = (0, r.bG)([F.A], () => F.A.getStateForGuild(N))),
            i.useMemo(
                () =>
                    Y.reduce((e, t) => {
                        let n = _?.powerupCatalog[t];
                        if (null == n) return e;
                        let l = (function (e, t, n) {
                            let l = [],
                                i = t.reduce((e, t) => {
                                    if (t.type !== U.o9.PERK) return e;
                                    let n = q[t.skuId];
                                    return (null == n || ((e[n] ??= []), e[n].push(t)), e);
                                }, {});
                            for (let e of t) {
                                if (e.type === U.o9.LEVEL) {
                                    l.push({ type: "singleLevel", powerup: e });
                                    continue;
                                }
                                let t = q[e.skuId];
                                if (null != t) {
                                    let e = i[t];
                                    if (void 0 !== e) {
                                        let n = Z[t];
                                        (e.sort((e, t) => n.indexOf(e.skuId) - n.indexOf(t.skuId)),
                                            l.push({ type: "multiPerk", group: t, powerups: e }),
                                            (i[t] = void 0));
                                    }
                                    continue;
                                }
                                l.push({ type: "singlePerk", powerup: e, badge: U.ys[e.skuId] });
                            }
                            return (
                                n && e === U.o9.PERK && l.push({ type: "gameServer" }),
                                (function (e) {
                                    let t = e.findIndex((e) => "singlePerk" === e.type && e.powerup.skuId === $.SL),
                                        n = e.findIndex(
                                            (e) =>
                                                "multiPerk" === e.type &&
                                                ("guildTagsBadgePacks" === e.group || (e.group, !1)),
                                        );
                                    if (-1 !== t && -1 !== n && n !== t + 1) {
                                        let t = [...e],
                                            [l] = t.splice(n, 1),
                                            i = t.findIndex((e) => "singlePerk" === e.type && e.powerup.skuId === $.SL);
                                        return (t.splice(i + 1, 0, l), t);
                                    }
                                    return e;
                                })(
                                    (function (e) {
                                        let t = e.findIndex((e) => "singlePerk" === e.type && e.powerup.skuId === $.d0);
                                        if (t <= 0) return e;
                                        let n = [...e],
                                            [l] = n.splice(t, 1);
                                        return (n.unshift(l), n);
                                    })(l),
                                )
                            );
                        })(t, n, G);
                        return (e.push({ type: t, listings: l }), e);
                    }, []),
                [_?.powerupCatalog, G],
            )),
        es = eP(
            ei
                .flatMap((e) => e.listings)
                .filter((e) => "multiPerk" === e.type)
                .map((e) => e.group),
            N,
        );
    return (i.useEffect(() => {
        if (null != w && !L.current)
            for (let e of ei)
                for (let t of e.listings) {
                    if (("singleLevel" === t.type || "singlePerk" === t.type) && t.powerup.skuId === w) {
                        ((0, eD.A)(N, t.powerup, C), (L.current = !0));
                        return;
                    }
                    if ("multiPerk" === t.type && (t.group === w || t.powerups.some((e) => e.skuId === w))) {
                        L.current = !0;
                        let e = es[t.group];
                        if (null == e) return;
                        e.openModal(t.powerups, {
                            onModalClose: () => {
                                let e = new URL(window.location.href);
                                e.searchParams.delete(U.G0);
                                let t = e.pathname + e.search + e.hash;
                                ((0, u.bG)(t), (L.current = !1));
                            },
                        });
                        return;
                    }
                    if ("gameServer" === t.type && "0" === w) {
                        ((0, O.A)({ guildId: N, analyticsLocation: E.A.GUILD_POWERUPS_OVERVIEW }), (L.current = !0));
                        return;
                    }
                }
    }, [N, w, ei, es, C]),
    i.useEffect(() => {
        if (null != en && null != B) {
            let e = {
                onCloseCallback: () => {
                    el(eM.i.USER_DISMISS);
                },
                modalKey: `dismissible_content_${en}`,
            };
            (0, h.mM)(async () => {
                let { default: e } = await Promise.all([n.e(239592), n.e(586618)]).then(n.bind(n, 442241));
                return (t) => (0, l.jsx)(e, { modalConfig: B, markAsDismissed: el, ...t });
            }, e);
        }
    }, [N, en, el, B]),
    T?.powerupCatalog == null)
        ? null
        : (0, l.jsxs)("div", {
              className: tR.kL,
              children: [
                  (0, l.jsxs)(W.A, {
                      className: tR.KE,
                      hideSearch: !0,
                      toolbar: (0, l.jsx)("div", {}),
                      children: [
                          (0, l.jsx)(W.A.ChannelIcon, { icon: x.BoostGemIcon, "aria-hidden": !0 }),
                          (0, l.jsx)(W.A.Title, { children: k.intl.string(P.default.yv3DJJ) }),
                      ],
                  }),
                  (0, l.jsxs)("div", {
                      className: tR.hQ,
                      children: [
                          (0, l.jsx)(f.Ip, {
                              className: tR.DO,
                              fade: !0,
                              children: ei.map((e) => {
                                  let { type: t, listings: n } = e,
                                      { title: i, description: s } = (function (e) {
                                          switch (e) {
                                              case U.o9.LEVEL:
                                                  return {
                                                      title: k.intl.string(P.default["TXY/b0"]),
                                                      description: k.intl.string(P.default.aJv4PB),
                                                  };
                                              case U.o9.PERK:
                                                  return {
                                                      title: k.intl.string(P.default.TV3Vm8),
                                                      description: k.intl.string(P.default.STx9hp),
                                                  };
                                          }
                                      })(t),
                                      r = n.map((e, t) => {
                                          switch (e.type) {
                                              case "singleLevel":
                                                  return (0, l.jsx)(
                                                      "div",
                                                      {
                                                          className: tR.lQ,
                                                          role: "group",
                                                          "aria-label": e.powerup.title,
                                                          children: (0, l.jsx)(eG, {
                                                              guildId: N,
                                                              index: t,
                                                              powerup: e.powerup,
                                                              nextPowerup: n[t + 1]?.powerup,
                                                          }),
                                                      },
                                                      `powerup-${e.powerup.skuId}`,
                                                  );
                                              case "singlePerk":
                                                  return (0, l.jsx)(
                                                      e4,
                                                      { guildId: N, powerup: e.powerup, badge: e.badge },
                                                      `powerup-${e.powerup.skuId}`,
                                                  );
                                              case "multiPerk":
                                                  return (0, l.jsx)(
                                                      eU,
                                                      { guildId: N, group: e.group, powerups: e.powerups },
                                                      `powerup-group-${e.group}`,
                                                  );
                                              case "gameServer":
                                                  return (0, l.jsx)(M, { guildId: N }, "powerup-game-server");
                                          }
                                      });
                                  return (0, l.jsxs)(
                                      "div",
                                      {
                                          className: tR.lt,
                                          children: [
                                              (0, l.jsxs)("div", {
                                                  className: tR.kn,
                                                  children: [
                                                      (0, l.jsx)(A.D, {
                                                          color: "text-strong",
                                                          variant: "heading-lg/semibold",
                                                          children: i,
                                                      }),
                                                      (0, l.jsx)(I.E, { variant: "body-sm/normal", children: s }),
                                                  ],
                                              }),
                                              (0, l.jsx)("div", {
                                                  className: g()(tR.qJ, tR.kn),
                                                  children:
                                                      t === U.o9.LEVEL ? (0, l.jsx)(tL, { title: i, children: r }) : r,
                                              }),
                                          ],
                                      },
                                      `section-${t}`,
                                  );
                              }),
                          }),
                          (0, l.jsxs)("div", {
                              className: tR.so,
                              children: [
                                  R
                                      ? (0, l.jsxs)(l.Fragment, {
                                            children: [(0, l.jsx)(ti, { guildId: N }), (0, l.jsx)(e8, { guildId: N })],
                                        })
                                      : (0, l.jsx)(tk, { guildId: N }),
                                  (0, l.jsx)(tT, { guildId: N }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
}
function tP(e) {
    let { guildId: t, powerupListingId: n } = e,
        i = (0, r.bG)([c.A], () => c.A.getGuild(t)),
        p = (0, r.bG)([d.A], () => d.A.hasLoadedExperiments),
        g = (0, m.A)(t),
        f = (0, u.PR)(),
        h = !p || null == g || null == i,
        x = (0, o.Ay)(null != f ? f : []);
    return ((0, a.A)(
        {
            type: s.ImpressionTypes.VIEW,
            name: s.ImpressionNames.BOOST_SHOP_OPENED,
            properties: { location_stack: x.analyticsLocations },
        },
        { disableTrack: h },
    ),
    h)
        ? null
        : (0, l.jsx)(tD, { guildId: t, powerupListingId: n, sourceAnalyticsLocation: f ?? void 0 });
}
