n.d(t, { p: () => lq, A: () => lZ });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(607399),
    d = n(164636),
    c = n(646514),
    o = n(331322),
    u = n(289873),
    m = n(695366),
    x = n(834730),
    h = n(43990),
    f = n(761508),
    j = n(812993);
if (221552 == n.j) var g = n(821609);
if (221552 == n.j) var A = n(177953);
if (221552 == n.j) var v = n(95362);
var E = n(944791),
    N = n(793574),
    p = n(688810),
    y = n(726249),
    T = n(915089),
    b = n(742589),
    I = n(413599),
    S = n(253932),
    C = n(669067),
    _ = n(899847),
    L = n(695515),
    R = n(438732),
    k = n(200197),
    D = n(129230),
    U = n(191627),
    P = n(652215);
let F = {
        [U.u9.ACTIVITY]: "family_center_activity_tab",
        [U.u9.REQUESTS]: "family_center_requests_tab",
        [U.u9.SETTINGS]: "family_center_settings_tab",
        [U.u9.CONTENT_AND_SOCIAL]: "family_center_content_and_social_panel",
        [U.u9.DATA_AND_PRIVACY]: "family_center_data_and_privacy_panel",
        [U.u9.SCREEN_TIME_CONTROLS]: "family_center_screen_time_controls_panel",
    },
    O = function () {
        return {
            selectedTab: (0, d.bG)([L.A], () => L.A.getSelectedTab()),
            handleTabChange: function (e) {
                (_.Ay.selectTab(e), D.default.track(P.HAw.FAMILY_CENTER_ACTION, { action: U.qb.TabChange, tab: e }));
            },
        };
    };
var M = n(834981),
    G = n(843282),
    w = n(778712),
    V = n(939249),
    z = n(548411),
    B = n(534514),
    H = n(10005),
    Y = n(153739),
    q = n(284009),
    Z = n.n(q),
    K = n(192308),
    W = n(885574),
    X = n(858899),
    Q = n(39623),
    $ = n(661191),
    J = n(536637),
    ee = n.n(J),
    et = n(580630),
    en = n(564382),
    el = n(792996);
function ei(e) {
    return new Intl.DateTimeFormat(el.intl.currentLocale, { month: "short", day: "numeric" }).format(ee()(e).toDate());
}
var er = n(923531),
    es = n(294433);
function ea(e) {
    return (0, d.bG)([L.A], () => L.A.getTotalForDisplayType(e));
}
function ed(e) {
    let t = ea(e) ?? 0;
    if (e === U.NV.TOTAL_VOICE_MINUTES) return (0, er.hO)(t);
    if (e === U.NV.PURCHASES) {
        let e = L.A.getTotalSpendAmount(),
            n = L.A.getTotalSpendCurrency();
        return null != e && null != n ? (0, et.RS)(e, n) : t;
    }
    if (e === U.NV.GIFTS) {
        let e = L.A.getTotalGiftValue();
        if (null != e) return (0, et.RS)(e.amount, e.currency);
    }
    return t;
}
var ec = n(500470),
    eo = n(707554),
    eu = n(902546);
let em = function (e) {
    let { header: t, displayType: n } = e,
        i = ea(n),
        r = ed(n);
    return (0, l.jsxs)("div", {
        className: eu.hJ,
        children: [
            (0, l.jsx)(B.D, {
                variant: "heading-xxl/medium",
                color: i > 0 ? "text-brand" : "text-muted",
                children: (0, l.jsx)(eo.F, { children: r }),
            }),
            (0, l.jsx)(x.E, { variant: "body-sm/semibold", className: eu.io, children: t }),
        ],
    });
};
var ex = n(821701),
    eh = n(427262),
    ef = n(575593),
    ej = n(898461),
    eg = n(203632),
    eA = n(486020),
    ev = n(682901);
function eE(e, t) {
    let n,
        l,
        i = null != t;
    if (null != e)
        ((n = e.name),
            (l = (function (e) {
                switch (e) {
                    case ef.R.AVATAR_DECORATION:
                        return el.intl.string(en.default.obi47v);
                    case ef.R.PROFILE_EFFECT:
                        return el.intl.string(en.default.RX8BMR);
                    case ef.R.NAMEPLATE:
                        return el.intl.string(en.default.nNGEHk);
                    case ef.R.BUNDLE:
                        return el.intl.string(en.default.VS1fKo);
                    case ef.R.PROFILE_FRAME:
                        return el.intl.string(en.default.JiIY1l);
                    default:
                        return "";
                }
            })(e.type)));
    else if (i && null != t) {
        let e = ev.hd[t];
        n = e?.name;
    }
    return { displayName: n, typeName: l, isSubscription: i };
}
var eN = n(34188),
    ep = n(104510),
    ey = n(403581),
    eT = n(253292),
    eb = n(780898),
    eI = n(287727),
    eS = n(665411),
    eC = n(740523);
function e_(e) {
    let { displayName: t, product: n } = e,
        i = (function (e) {
            if (0 === e.items.length) return null;
            let t = e.items[0];
            return (0, ej.T)(t) ? (0, eA.F_)({ avatarDecoration: { asset: t.asset }, size: 40, canAnimate: !0 }) : null;
        })(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: eC._P });
}
function eL(e) {
    let { displayName: t, nameplateData: n } = e,
        { staticImageUrl: i } = (0, eT.K)(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: eC.M4 });
}
function eR(e) {
    let { displayName: t, product: n } = e,
        i = (function (e) {
            if (0 === e.items.length) return null;
            let t = e.items[0];
            return (0, eg.C3)(t) ? t.thumbnailPreviewSrc : null;
        })(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: eC._P });
}
function ek(e) {
    let { product: t } = e,
        n = (0, eI.A)(t.skuId);
    return null == n
        ? null
        : (0, l.jsx)("div", {
              className: eC.pI,
              children: (0, l.jsx)("div", { className: eC.ZS, children: (0, l.jsx)(eS.A, { frame: n }) }),
          });
}
function eD(e) {
    let { subscriptionPlanId: t } = e;
    if (null == t) return (0, l.jsx)("div", { className: eC.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    let n = (function (e) {
        if (null == e) return !1;
        let t = ev.hd[e];
        return t?.skuId === ev.pe.GUILD;
    })(t);
    return (0, l.jsx)("div", {
        className: eC.T8,
        children: n
            ? (0, l.jsx)(ep.BoostGemIcon, { size: "custom", width: 20, height: 20 })
            : (0, l.jsx)(ey.NitroWheelIcon, { size: "custom", width: 20, height: 20 }),
    });
}
function eU(e) {
    let { displayName: t, product: n } = e;
    if (null == n) return (0, l.jsx)("div", { className: eC.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    switch (n.type) {
        case ef.R.AVATAR_DECORATION:
            return (0, l.jsx)(e_, { displayName: t, product: n });
        case ef.R.NAMEPLATE:
            let i = (0, eb.EQ)(n);
            return null != i ? (0, l.jsx)(eL, { displayName: t, nameplateData: i }) : null;
        case ef.R.PROFILE_EFFECT:
            return (0, l.jsx)(eR, { displayName: t, product: n });
        case ef.R.PROFILE_FRAME:
            return (0, l.jsx)(ek, { product: n });
        default:
            return (0, l.jsx)("div", { className: eC.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    }
}
let eP = function (e) {
    let { displayName: t, isSubscription: n, product: i, subscriptionPlanId: r } = e;
    return n ? (0, l.jsx)(eD, { subscriptionPlanId: r }) : (0, l.jsx)(eU, { displayName: t, product: i });
};
var eF = n(271308);
let eO = i.memo((e) => {
    let {
            skuId: t,
            subscriptionPlanId: n,
            price: i,
            gifterUserId: r,
            claimed: a,
            offeredAt: d,
            claimedAt: c,
            className: o,
        } = e,
        { product: u } = (0, ex.A)(t),
        m = (0, Y.F7)(r),
        { displayName: h, isSubscription: f } = eE(u ?? null, n);
    if ((null != t && !f && null == u) || null == h) return null;
    let j = (function (e) {
        let { claimed: t, price: n, gifterName: l, offeredAt: i, claimedAt: r } = e,
            s = null != n ? (0, et.$g)(n.amount, n.currency) : null,
            a = null;
        return (
            null != s && null != l
                ? (a = el.intl.formatToPlainString(en.default["o44n/1"], { price: s, username: l }))
                : null != s && (a = s),
            [
                a,
                t
                    ? el.intl.formatToPlainString(en.default.kDyllq, { date: ei(r ?? i) })
                    : el.intl.formatToPlainString(en.default.gAG45y, { date: ei(i) }),
            ]
                .filter(Boolean)
                .join(" \u2022 ")
        );
    })({ claimed: a, price: i, gifterName: null != m ? eh.Ay.getName(m) : null, offeredAt: d, claimedAt: c });
    return (0, l.jsxs)("div", {
        className: s()(eF.k, o),
        children: [
            (0, l.jsx)(eP, { displayName: h, isSubscription: f, product: u ?? null, subscriptionPlanId: n }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/semibold", children: h }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: j }),
                ],
            }),
        ],
    });
});
eO.displayName = "FamilyCenterActivityGiftRow";
var eM = n(664343),
    eG = n(714991),
    ew = n(23339),
    eV = n(97808),
    ez = n(260509),
    eB = n(601360);
let eH = [18, 18, 16, 16, 14, 12, 10],
    eY = function (e) {
        let { guildId: t } = e,
            n = (0, d.bG)([L.A], () => L.A.getGuild(t));
        if (void 0 === n) return null;
        let { name: i } = n,
            r = (0, ez.Iv)(n, 40, !0),
            s = null,
            a = 10;
        return (
            null == n.icon && null != i && (a = eH[(s = (0, ew.oN)(i)).length - 1] ?? eH[eH.length - 1]),
            (0, l.jsx)("div", {
                className: eB.k,
                children: (0, l.jsxs)("div", {
                    style: { fontSize: a },
                    children: [
                        null != s ? (0, l.jsx)("div", { className: eB.X, "aria-hidden": !0, children: s }) : null,
                        null != r ? (0, l.jsx)(eV.eu, { src: r, size: w._3.SIZE_40, "aria-hidden": !0 }) : null,
                    ],
                }),
            })
        );
    };
var eq = n(85909);
let eZ = i.memo((e) => {
    let { guildId: t, className: n, customSubtext: i } = e,
        r = (0, d.bG)([L.A], () => L.A.getGuild(t));
    if (void 0 === r) return null;
    let a = r.features.has(P.GuildFeatures.VERIFIED) || r.features.has(P.GuildFeatures.PARTNERED),
        { name: c } = r;
    return (0, l.jsxs)("div", {
        className: s()(eq.kL, n),
        children: [
            (0, l.jsx)(eY, { guildId: t }),
            (0, l.jsxs)("div", {
                className: eq.$z,
                children: [
                    (0, l.jsxs)("div", {
                        className: eq.wx,
                        children: [
                            a
                                ? (0, l.jsx)(eG.A, {
                                      guild: r,
                                      tooltipPosition: "bottom",
                                      tooltipColor: eM.ST.Colors.PRIMARY,
                                      className: eq.n2,
                                  })
                                : null,
                            (0, l.jsx)(x.E, { variant: "body-md/semibold", children: c }),
                        ],
                    }),
                    (0, l.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children:
                            null != i
                                ? i
                                : void 0 !== r.approximateMemberCount
                                  ? el.intl.format(en.default["5JmNgg"], { members: r.approximateMemberCount })
                                  : null,
                    }),
                ],
            }),
        ],
    });
});
eZ.displayName = "FamilyCenterActivityGuildRow";
var eK = n(748695);
let eW = i.memo((e) => {
    let { skuId: t, subscriptionPlanId: n, total: i, currency: r, className: a } = e,
        { product: d } = (0, ex.A)(t),
        { displayName: c, typeName: o, isSubscription: u } = eE(d ?? null, n);
    if ((null != t && !u && null == d) || null == c) return null;
    let m = (0, et.$g)(i, r);
    return (0, l.jsxs)("div", {
        className: s()(eK.k, a),
        children: [
            (0, l.jsx)(eP, { displayName: c, isSubscription: u, product: d ?? null, subscriptionPlanId: n }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/semibold", children: null != o ? `${c} \u{2022} ${o}` : c }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: m }),
                ],
            }),
        ],
    });
});
eW.displayName = "FamilyCenterActivityPurchaseRow";
var eX = n(287809),
    eQ = n(283900),
    e$ = n(467719);
let eJ = i.memo((e) => {
    let { userId: t, subText: n, className: i } = e,
        r = (0, d.bG)([eX.default], () => eX.default.getUser(t));
    return void 0 === r
        ? null
        : (0, l.jsxs)("div", {
              className: s()(e$.k, i),
              children: [
                  (0, l.jsx)(eQ.H, { user: r, avatarSize: w._3.SIZE_40 }),
                  (0, l.jsx)("div", {
                      children: (0, l.jsxs)("div", {
                          className: e$.$,
                          children: [
                              (0, l.jsx)(x.E, {
                                  variant: "body-md/semibold",
                                  color: "interactive-text-active",
                                  children: eh.Ay.getName(r),
                              }),
                              null != n &&
                                  (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: n }),
                          ],
                      }),
                  }),
              ],
          });
});
eJ.displayName = "FamilyCenterActivityUserRow";
var e0 = n(475833),
    e1 = n(584144),
    e3 = n(221851);
let e2 = function (e) {
    let { text: t, className: n } = e;
    return (0, l.jsxs)("div", {
        className: s()(n, e1.I),
        children: [
            (0, l.jsx)("img", { className: e1.S, src: "/assets/f47ef22a8aeff32a.svg", alt: "" }),
            (0, l.jsx)(x.E, { className: e3.Ot, variant: "body-sm/medium", color: "text-muted", children: t }),
        ],
    });
};
var e8 = n(683063),
    e9 = n(372777);
let e5 = function (e) {
    let { userId: t, dmsSent: n, callCount: i } = e,
        r = (0, d.bG)([eX.default], () => eX.default.getUser(t));
    return void 0 === r
        ? null
        : (0, l.jsx)(e8.u, {
              title: r.username,
              body: (0, er.fq)(n, i),
              asContainer: !0,
              children: (0, l.jsx)("div", {
                  className: e9.k,
                  children: (0, l.jsx)(eQ.H, { user: r, avatarSize: w._3.SIZE_40 }),
              }),
          });
};
var e6 = n(326851);
let e7 = function () {
    let e = (0, d.bG)([L.A], () => L.A.getTopUserActivities()),
        t = (0, d.bG)([L.A], () => L.A.getTopGuildActivities());
    return 0 === e.length && 0 === t.length
        ? null
        : (0, l.jsxs)("div", {
              className: e6.kL,
              children: [
                  e.length > 0 &&
                      (0, l.jsxs)("div", {
                          className: e6.A2,
                          children: [
                              (0, l.jsx)(B.D, {
                                  variant: "body-md/medium",
                                  className: e6.bV,
                                  children: el.intl.string(en.default.BxbvS7),
                              }),
                              (0, l.jsx)("div", {
                                  className: e6.Ce,
                                  children:
                                      1 === e.length
                                          ? (0, l.jsx)(eJ, {
                                                userId: e[0].user_id,
                                                subText: (0, er.fq)(e[0].dms_sent, e[0].call_count),
                                                className: e6.q3,
                                            })
                                          : e.map((e) =>
                                                (0, l.jsx)(
                                                    e5,
                                                    { userId: e.user_id, dmsSent: e.dms_sent, callCount: e.call_count },
                                                    e.user_id,
                                                ),
                                            ),
                              }),
                          ],
                      }),
                  t.length > 0 &&
                      (0, l.jsxs)("div", {
                          className: e6.A2,
                          children: [
                              (0, l.jsx)(B.D, {
                                  variant: "body-md/medium",
                                  className: e6.bV,
                                  children: el.intl.string(en.default.Lq9Set),
                              }),
                              1 === t.length
                                  ? (0, l.jsx)(eZ, {
                                        guildId: t[0].guild_id,
                                        customSubtext: (0, er.fq)(t[0].messages_sent, t[0].call_count),
                                        className: e6._S,
                                    })
                                  : (0, l.jsx)("div", {
                                        className: e6.Ce,
                                        children: t.map((e) => {
                                            let t = L.A.getGuild(e.guild_id),
                                                n = t?.name ?? "Unknown Server";
                                            return (0, l.jsx)(
                                                e8.u,
                                                {
                                                    title: n,
                                                    body: (0, er.fq)(e.messages_sent, e.call_count) ?? null,
                                                    asContainer: !0,
                                                    children: (0, l.jsx)(eY, { guildId: e?.guild_id }),
                                                },
                                                e.guild_id,
                                            );
                                        }),
                                    }),
                          ],
                      }),
              ],
          });
};
var e4 = n(700582),
    te = n(238304);
function tt() {
    let e = (0, es.y)(el.intl.string(en.default.q3IRal), el.intl.string(en.default.JNLpDZ)),
        t = i.useCallback(() => {
            (0, K.mM)(async () => {
                let { default: e } = await Promise.all([n.e(166894), n.e(10622), n.e(907410)]).then(n.bind(n, 606377));
                return (t) => (0, l.jsx)(e, { ...t });
            });
        }, []);
    return (0, l.jsx)(V.D, {
        className: e4.YL,
        onClick: t,
        "aria-label": e,
        children: (0, l.jsx)(W.CircleInformationIcon, {
            size: "custom",
            color: "currentColor",
            className: e4.Kk,
            width: 15,
            height: 15,
        }),
    });
}
function tn(e) {
    let { displayType: t } = e,
        n = i.useCallback(() => {
            (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
        }, []),
        r = (0, k.A)(),
        a = (0, d.yK)([L.A], () => L.A.getActionsForDisplayType(t)),
        c = ea(t),
        o = ed(t),
        { loadMore: m, isMoreLoading: h } = (0, H.A)({ onError: n }),
        f = (0, er.kN)().get(t),
        [j, g] = i.useState(4),
        A = i.useCallback(() => {
            (g((e) => e + 4), m(t));
        }, [t, m]);
    Z()(null != f, `No text for action type: ${t}`);
    let v = (t === U.NV.PURCHASES || t === U.NV.GIFTS) && null != o ? f.sectionHeader(o) : f.sectionHeader(c),
        E = i.useCallback(
            (e) => {
                let { row: t } = e,
                    n = a[t];
                if ((0, er.aq)(n)) {
                    let e = $.default.extractTimestamp(n.event_id),
                        t = (0, er.i6)(e, f.timestampFormatter);
                    return (0, l.jsx)(eJ, { userId: n.entity_id, subText: t }, n.event_id);
                }
                if ((0, er.Is)(n)) return (0, l.jsx)(eZ, { guildId: n.entity_id }, n.event_id);
                if ((0, er.u7)(n)) {
                    let e = L.A.getPurchaseInfo(n.entity_id);
                    return null == e
                        ? null
                        : (0, l.jsx)(
                              eW,
                              {
                                  skuId: e.sku_id,
                                  subscriptionPlanId: e.subscription_plan_id,
                                  total: e.total,
                                  currency: e.currency,
                              },
                              n.event_id,
                          );
                }
                if ((0, er.FT)(n)) {
                    let e = L.A.getGiftInfo(n.entity_id);
                    if (null == e) return null;
                    let {
                        skuId: t,
                        subscriptionPlanId: i,
                        price: r,
                        gifterUserId: s,
                        claimed: a,
                        offeredAt: d,
                        claimedAt: c,
                    } = {
                        skuId: e.sku_id,
                        subscriptionPlanId: e.subscription_plan_id,
                        price: e.price,
                        gifterUserId: e.gifter_user_id,
                        claimed: e.claimed,
                        offeredAt: e.offered_at,
                        claimedAt: e.claimed_at,
                    };
                    return (0, l.jsx)(
                        eO,
                        {
                            skuId: t,
                            subscriptionPlanId: i,
                            price: r,
                            gifterUserId: s,
                            claimed: a,
                            offeredAt: d,
                            claimedAt: c,
                        },
                        n.event_id,
                    );
                }
                return null;
            },
            [a, f.timestampFormatter],
        ),
        N = i.useCallback(
            () =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(x.E, { className: e4.bV, variant: "body-md/semibold", children: v }),
                        void 0 !== f.sectionDescription
                            ? (0, l.jsx)(x.E, {
                                  className: e4.yV,
                                  variant: "body-md/medium",
                                  color: "text-muted",
                                  children: f.sectionDescription(r ?? !1),
                              })
                            : null,
                    ],
                }),
            [v, f, r],
        );
    if (0 === a.length) return null;
    let p = a.slice(0, j);
    return (0, l.jsxs)("div", {
        className: e4.A2,
        children: [
            N(),
            (0, l.jsx)("div", {
                className: e4.o1,
                style: { maxHeight: 65 * p.length },
                children: p.map((e, t) => E({ row: t })),
            }),
            p.length < c
                ? (0, l.jsx)(V.D, {
                      className: s()(e4.FQ, { [e4.r9]: h }),
                      onClick: A,
                      role: "button",
                      "aria-disabled": h,
                      children: h
                          ? (0, l.jsx)(u.y, { type: u.y.Type.PULSING_ELLIPSIS, className: e4.u1 })
                          : (0, l.jsx)(x.E, {
                                className: e4.UX,
                                variant: "body-sm/semibold",
                                children: el.intl.format(en.default["7dMmJY"], {
                                    pageSize: Math.max(1, Math.min(c - p.length, 4)),
                                }),
                            }),
                  })
                : null,
        ],
    });
}
function tl() {
    let e = (0, k.A)(),
        t = (0, M.vx)(),
        n = (0, es.y)(
            el.intl.formatToPlainString(en.default["7hqFl9"], { activeLinks: t.length }),
            el.intl.string(en.default["Q/D/0Q"]),
        ),
        i = (0, er.cV)(!!e),
        r = (0, M.v4)(i);
    return e && t.length > 1
        ? (0, l.jsx)(x.E, { variant: "body-sm/medium", children: r })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  e ? null : (0, l.jsx)(Q.EyeIcon, { size: "xs", color: "currentColor", className: e4.Kk }),
                  (0, l.jsx)(x.E, { variant: "body-sm/medium", children: n }),
              ],
          });
}
let ti = i.memo((e) => {
    let { userId: t, subText: n, avatarSize: i = w._3.SIZE_40, hideUserTag: r = !1 } = e,
        s = (0, Y.F7)(t);
    return void 0 === s
        ? null
        : (0, l.jsxs)("div", {
              className: e4.iO,
              children: [
                  (0, l.jsx)(eQ.H, { user: s, avatarSize: i }),
                  (0, l.jsxs)("div", {
                      className: e4.TK,
                      children: [
                          (0, l.jsx)(e0.A, { user: s, hideUserTag: r }),
                          void 0 !== n
                              ? (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: n })
                              : null,
                      ],
                  }),
              ],
          });
});
function tr() {
    let e = (0, M.GR)(),
        t = (0, d.bG)([L.A], () => L.A.getSelectedTeenId()),
        { selectTeenUser: n } = (0, H.A)({}),
        r = e.map((e) => ({ label: e.id, value: e.id })),
        s = i.useCallback((e) => (0, l.jsx)(ti, { userId: e.value, avatarSize: w._3.SIZE_24 }), []);
    return (0, l.jsx)(G.Pw, {
        className: e4.Lt,
        renderOptionLabel: s,
        renderOptionValue: (e) => {
            let [t] = e;
            return s(t);
        },
        serialize: (e) => e,
        select: function (e) {
            (n(e), D.default.track(P.HAw.FAMILY_CENTER_ACTION, { action: U.qb.SelectTeen }));
        },
        isSelected: (e) => e === t,
        options: r,
        "data-migration-pending": !0,
    });
}
function ts() {
    let e = (0, ec.k)(),
        t = (0, k.A)(),
        n = (0, M.vx)(),
        i = (0, er.cV)(!!t),
        r = (0, M.v4)(i);
    return null === e ? null : t && 1 !== n.length ? (0, l.jsx)(tr, {}) : (0, l.jsx)(ti, { userId: e, subText: r });
}
ti.displayName = "FamilyCenterActivityCardAccountRow";
let ta = function () {
    let e = (0, er.Mo)(),
        t = (0, d.bG)([L.A], () => Object.values(U.NV).some((e) => L.A.getTotalForDisplayType(e) > 0)),
        n = (0, er.jp)(),
        i = (0, M.v4)(n);
    return (0, l.jsxs)("div", {
        className: e4.kL,
        children: [
            (0, l.jsxs)("div", { className: e4.vF, children: [(0, l.jsx)(tl, {}), (0, l.jsx)(tt, {})] }),
            (0, l.jsxs)("div", {
                className: te.a,
                children: [
                    (0, l.jsx)("div", { className: e4.wx, children: (0, l.jsx)(ts, {}) }),
                    (0, l.jsxs)(o.B, {
                        gap: 32,
                        padding: 32,
                        fullWidth: !1,
                        children: [
                            (0, l.jsx)("div", {
                                className: e4.O2,
                                children: e
                                    .filter((e) => {
                                        let [t] = e;
                                        return t !== U.NV.GIFTS;
                                    })
                                    .map((e) => {
                                        let [t, n] = e;
                                        return (0, l.jsx)(
                                            em,
                                            { displayType: t, header: n.tooltipHeader() },
                                            `counter-${t}`,
                                        );
                                    }),
                            }),
                            (0, l.jsxs)("div", {
                                className: e4.RJ,
                                children: [
                                    (0, l.jsx)(e7, {}),
                                    t
                                        ? e.map((e) => {
                                              let [t] = e;
                                              return (0, l.jsx)(tn, { displayType: t }, `${t}-list`);
                                          })
                                        : (0, l.jsx)(e2, { className: e4.RL, text: i ?? "" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
};
var td = n(373554);
function tc() {
    let e = (0, M.vx)(),
        t = (0, Y.y3)(),
        { selectTeenUser: n } = (0, H.A)({}),
        r = e.map((e) => ({ label: e, value: e })),
        a = i.useCallback((e) => (0, l.jsx)(ti, { userId: e.value, avatarSize: w._3.SIZE_24, hideUserTag: !0 }), []);
    return 0 === e.length
        ? null
        : (0, l.jsx)("div", {
              className: s()(td.Gq, { [td.wS]: e.length > 1 }),
              children:
                  e.length > 1
                      ? (0, l.jsx)(G.Pw, {
                            renderOptionLabel: a,
                            renderOptionValue: (e) => {
                                let [t] = e;
                                return a(t);
                            },
                            serialize: (e) => e,
                            select: function (e) {
                                n(e);
                            },
                            isSelected: (e) => e === t?.id,
                            options: r,
                            "data-migration-pending": !0,
                        })
                      : (0, l.jsx)(ti, { userId: e[0], avatarSize: w._3.SIZE_24, hideUserTag: !0 }),
          });
}
function to() {
    let { selectedTab: e, handleTabChange: t } = O(),
        n = i.useCallback(() => {
            t(U.u9.ACTIVITY);
        }, [t]);
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsxs)(V.D, {
                className: td.Gv,
                onClick: n,
                "aria-label": el.intl.string(el.t.ybUZql),
                children: [
                    (0, l.jsx)(z.ArrowLargeLeftIcon, { size: "sm", color: c.A.colors.INTERACTIVE_TEXT_DEFAULT }),
                    (0, l.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-default",
                        children: el.intl.string(el.t["13/7kX"]),
                    }),
                ],
            }),
            (0, l.jsxs)(o.B, {
                direction: "horizontal",
                align: "center",
                justify: "space-between",
                children: [
                    (0, l.jsxs)(o.B, {
                        gap: 4,
                        className: td.gn,
                        children: [
                            (0, l.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                children: el.intl.string(en.default.RZqaJn),
                            }),
                            (0, l.jsx)(B.D, {
                                variant: "heading-xl/semibold",
                                color: "text-strong",
                                children: el.intl.string(e === U.u9.CONTENT_AND_SOCIAL ? el.t["+o1pDZ"] : el.t.OAuOHD),
                            }),
                        ],
                    }),
                    (0, l.jsx)(tc, {}),
                ],
            }),
        ],
    });
}
var tu = n(300538);
function tm(e) {
    let { children: t } = e,
        n = (0, ec.k)() ?? void 0,
        { handleTabChange: i } = O(),
        r = (0, tu.A)(n, () => {
            (i(U.u9.ACTIVITY), _.Ay.showTeenSettingsLoadErrorToast());
        });
    return null == n || r ? t : (0, l.jsx)(o.B, { align: "center", children: (0, l.jsx)(u.y, {}) });
}
var tx = n(404778),
    th = n(110057);
let tf = function (e) {
    let { children: t, title: n, description: i } = e;
    return (0, l.jsxs)("div", {
        className: th.L1,
        children: [
            (null != n || null != i) &&
                (0, l.jsxs)("div", {
                    className: th.Km,
                    children: [
                        null != n &&
                            (0, l.jsx)(B.D, { variant: "heading-lg/semibold", color: "text-strong", children: n }),
                        null != i && (0, l.jsx)(x.E, { variant: "body-sm/normal", color: "text-default", children: i }),
                    ],
                }),
            (0, l.jsx)("div", { className: th.Yq, children: t }),
            (0, l.jsx)(tx.c, { className: th.yj }),
        ],
    });
};
var tj = n(280668);
function tg(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: tj.y, children: t });
}
var tA = n(389462),
    tv = n(464946),
    tE = n(750994),
    tN = n(620432),
    tp = n(171316);
function ty() {
    let e = (0, tp.KK)(),
        t = (0, ec.k)() ?? void 0,
        n = (0, tp.NZ)();
    return (0, l.jsx)(tv.h, {
        children: (0, l.jsx)(tE.Ay, {
            title: n ? el.intl.string(el.t.PMsfcH) : el.intl.string(el.t.RAQUSN),
            note: n ? el.intl.string(el.t.XXGmuB) : el.intl.string(el.t.wbYDfT),
            value: !e,
            onChange: function (e) {
                (0, tN._)(tA.yr.updateControlledSetting(t, !e));
            },
        }),
    });
}
var tT = n(871309),
    tb = n(171576),
    tI = n(953298),
    tS = n(975571);
function tC() {
    let e = (0, ec.k)() ?? void 0,
        t = (0, tp.KK)(),
        n = tA.ES.useControlledSetting(e);
    return (0, l.jsx)(tv.h, {
        children: (0, l.jsx)(tE.Ay, {
            title: el.intl.string(el.t["3o2ojh"]),
            value: !t && !n,
            onChange: (t) => {
                !t && (0, tI.w)()
                    ? tT.A.showAgeVerificationGetStartedModal({ entryPoint: tb.q1.MESSAGE_REQUESTS_SETTINGS })
                    : (0, tN._)(tA.ES.updateControlledSetting(e, !t));
            },
            disabled: t,
            note: el.intl.format(el.t.IoztJ0, { helpdeskArticle: tS.A.getArticleURL(P.MVz.MESSAGE_REQUESTS) }),
        }),
    });
}
var t_ = n(665260),
    tL = n(115063);
function tR() {
    let e = (0, ec.k)() ?? void 0,
        t = tA.up.useControlledSetting(e),
        n = i.useMemo(() => (0, tL.Lx)(t), [t]);
    return null == e
        ? null
        : (0, l.jsxs)(tg, {
              children: [
                  (0, l.jsx)(tv.h, {
                      children: (0, l.jsx)(tE.Ay, {
                          title: el.intl.string(el.t["7x9dyE"]),
                          value: n.all,
                          onChange: (t) =>
                              (0, tN._)(tA.up.updateControlledSetting(e, t ? 14 : 14 & ~P.dzt.NO_RELATION)),
                      }),
                  }),
                  (0, l.jsx)(tv.h, {
                      children: (0, l.jsx)(tE.Ay, {
                          title: el.intl.string(el.t.NfeuZ3),
                          value: n.all || n.mutualFriends,
                          onChange: (n) =>
                              (0, tN._)(
                                  tA.up.updateControlledSetting(
                                      e,
                                      n
                                          ? t_.UI(t, P.dzt.MUTUAL_FRIENDS)
                                          : t_.iE(t, P.dzt.MUTUAL_FRIENDS, P.dzt.NO_RELATION),
                                  ),
                              ),
                      }),
                  }),
                  (0, l.jsx)(tv.h, {
                      children: (0, l.jsx)(tE.Ay, {
                          title: el.intl.string(el.t.qsMfsH),
                          value: n.all || n.mutualGuilds,
                          onChange: (n) =>
                              (0, tN._)(
                                  tA.up.updateControlledSetting(
                                      e,
                                      n
                                          ? t_.UI(t, P.dzt.MUTUAL_GUILDS)
                                          : t_.iE(t, P.dzt.MUTUAL_GUILDS, P.dzt.NO_RELATION),
                                  ),
                              ),
                      }),
                  }),
              ],
          });
}
var tk = n(444802),
    tD = n(875162),
    tU = n(873298),
    tP = n(389737),
    tF = n(523009),
    tO = n(704724);
function tM() {
    let e = (0, ec.k)(),
        t = (0, tp.xs)(),
        n = [
            { value: tU.TO.BLUR, label: el.intl.string(el.t.S49Uad) },
            { value: tU.TO.BLOCK, label: el.intl.string(el.t["D/157Y"]) },
        ];
    if (null == t || null == e) return null;
    function i(t) {
        null != e && (0, tO.Jz)(e, t);
    }
    let { explicitContentFriendDm: r, explicitContentNonFriendDm: s } = t;
    return (0, l.jsxs)(tP.E, {
        description: el.intl.string(el.t.Wnojv1),
        children: [
            (0, l.jsx)(tF.A, {
                title: el.intl.string(el.t["+uI23H"]),
                value: r,
                onChange: (e) => i({ explicitContentFriendDm: e }),
                options: n,
            }),
            (0, l.jsx)(tF.A, {
                title: el.intl.string(el.t["Yh+HX1"]),
                value: s,
                onChange: (e) => i({ explicitContentNonFriendDm: e }),
                options: n,
            }),
        ],
    });
}
function tG() {
    let e = (0, ec.k)(),
        t = (0, tp.gr)();
    if (null == t || null == e) return null;
    let { goreContentFriendDm: n, goreContentNonFriendDm: i } = t;
    function r(t) {
        null != e && (0, tO.qY)(e, t);
    }
    let s = [
        { value: tU.TO.BLUR, label: el.intl.string(el.t.S49Uad) },
        { value: tU.TO.BLOCK, label: el.intl.string(el.t["D/157Y"]) },
    ];
    return (0, l.jsxs)(tP.E, {
        description: el.intl.string(el.t.XgH9eh),
        children: [
            (0, l.jsx)(tF.A, {
                title: el.intl.string(el.t["+uI23H"]),
                value: n,
                onChange: (e) => r({ goreContentFriendDm: e }),
                options: s,
            }),
            (0, l.jsx)(tF.A, {
                title: el.intl.string(el.t["Yh+HX1"]),
                value: i,
                onChange: (e) => r({ goreContentNonFriendDm: e }),
                options: s,
            }),
        ],
    });
}
var tw = n(309318);
function tV() {
    let e = (0, tk.WX)(),
        t = [
            {
                id: "explicit-media-redaction",
                title: el.intl.string(el.t.GYpoAq),
                component: () => (0, l.jsx)(tM, {}),
                orientation: "vertical",
            },
            {
                id: "gore-media-redaction",
                title: el.intl.string(el.t["16/3Bi"]),
                component: () => (0, l.jsx)(tG, {}),
                orientation: "vertical",
            },
        ];
    return (0, l.jsxs)(tv.h, {
        children: [
            (0, l.jsx)(tv._, {
                header: el.intl.string(el.t["Hj/But"]),
                description: el.intl.format(el.t["H/Icz+"], { learnMoreLink: tS.A.getArticleURL(e) }),
            }),
            (0, l.jsx)(tD.A, { tabs: t, orientation: "vertical", tabsClassName: tw.v }),
        ],
    });
}
let tz = function () {
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsx)(to, {}),
            (0, l.jsx)(tm, {
                children: (0, l.jsxs)("div", {
                    children: [
                        (0, l.jsx)(tf, { title: el.intl.string(el.t.xVRG4P), children: (0, l.jsx)(tV, {}) }),
                        (0, l.jsx)(tf, {
                            title: el.intl.string(el.t["y62Z/d"]),
                            children: (0, l.jsxs)(tg, { children: [(0, l.jsx)(ty, {}), (0, l.jsx)(tC, {})] }),
                        }),
                        (0, l.jsx)(tf, { title: el.intl.string(el.t["1Qn8iV"]), children: (0, l.jsx)(tR, {}) }),
                    ],
                }),
            }),
        ],
    });
};
function tB() {
    let { hasConsented: e, updateConsent: t } = (0, tp.lH)(P.YAq.PERSONALIZATION);
    return (0, l.jsx)(tv.h, {
        children: (0, l.jsx)(tE.Ay, {
            title: el.intl.string(en.default.XMPqUx),
            note: el.intl.format(en.default.Imp6Ns, {
                helpdeskArticle: tS.A.getArticleURL(P.MVz.DATA_USED_FOR_RECOMMENDED),
            }),
            value: e,
            onChange: t,
        }),
    });
}
function tH() {
    let e = (0, ec.k)() ?? void 0,
        t = tA.yH.useControlledSetting(e),
        n = tA.kf.useControlledSetting(e);
    return null == e
        ? null
        : (0, l.jsx)(tv.h, {
              children: (0, l.jsx)(tE.Ay, {
                  title: el.intl.string(el.t.CyLYKZ),
                  note: el.intl.format(en.default["6mK5Pz"], {
                      helpdeskArticle: tS.A.getArticleURL(P.MVz.QUESTS_PRIVACY_CONTROLS),
                  }),
                  value: !t,
                  onChange: (t) => (0, tN._)(tA.yH.updateControlledSetting(e, !t)),
                  disabled: n,
              }),
          });
}
function tY() {
    let e = (0, ec.k)() ?? void 0,
        t = tA.kf.useControlledSetting(e);
    return (0, l.jsx)(tv.h, {
        children: (0, l.jsx)(tE.Ay, {
            title: el.intl.string(en.default.ZhaNu8),
            note: el.intl.format(en.default.cnCK6b, {
                helpdeskArticle: tS.A.getArticleURL(P.MVz.QUESTS_PRIVACY_CONTROLS),
            }),
            value: !t,
            onChange: (t) => (0, tN._)(tA.kf.updateControlledSetting(e, !t)),
        }),
    });
}
function tq() {
    let { hasConsented: e, updateConsent: t } = (0, tp.lH)(P.YAq.USAGE_STATISTICS);
    return (0, l.jsx)(tv.h, {
        children: (0, l.jsx)(tE.Ay, {
            title: el.intl.string(en.default.HjstRR),
            note: el.intl.format(en.default.Z5yJZy, {
                helpdeskArticle: tS.A.getArticleURL(P.MVz.DATA_PRIVACY_CONTROLS),
            }),
            value: e,
            onChange: t,
        }),
    });
}
let tZ = function () {
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsx)(to, {}),
            (0, l.jsx)(tm, {
                children: (0, l.jsx)("div", {
                    children: (0, l.jsxs)(tf, {
                        title: el.intl.string(el.t.SRZyHg),
                        children: [(0, l.jsx)(tq, {}), (0, l.jsx)(tY, {}), (0, l.jsx)(tH, {}), (0, l.jsx)(tB, {})],
                    }),
                }),
            }),
        ],
    });
};
var tK = n(582394),
    tW = n(141006);
function tX() {
    let e = (0, k.A)(),
        t = (0, R.A)();
    return e && !t;
}
var tQ = n(855986),
    t$ = n(173936),
    tJ = n(964486),
    t0 = n(957565),
    t1 = n(765548),
    t3 = n(647219);
function t2() {
    return (0, M.xr)() ? null : (0, l.jsx)(t8, {});
}
function t8() {
    let e,
        t = i.useCallback(() => {
            (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
        }, []),
        { getLinkCode: r } = (0, H.A)(),
        s = (0, M.VE)(),
        a = (0, tQ.bG)([L.A], () => L.A.getLinkCodeExpiresAt());
    ((0, tJ.Ay)(() => {
        r();
    }),
        (e = (0, t1.A)(r)),
        i.useEffect(() => {
            if (null == a) return;
            let t = a - Date.now();
            if (t <= 0) return void e();
            let n = setTimeout(e, t);
            return () => clearTimeout(n);
        }, [a, e]));
    let d = i.useCallback(() => {
            ((0, K.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(72338),
                    n.e(776915),
                    n.e(595429),
                    n.e(836233),
                    n.e(525989),
                    n.e(813036),
                    n.e(735611),
                ]).then(n.bind(n, 207049));
                return (n) =>
                    (0, l.jsx)(e, {
                        ...n,
                        onLoadError: t,
                        title: el.intl.string(en.default.aCUVfL),
                        body: el.intl.format(en.default["2O6ltn"], {
                            link: "https://support.discord.com/hc/articles/14155060633623",
                        }),
                    });
            }),
                D.default.track(P.HAw.FAMILY_CENTER_ACTION, { action: U.qb.ShowQRCodeModal }));
        }, [t]),
        c = i.useCallback(() => {
            null != s &&
                (D.default.track(P.HAw.FAMILY_CENTER_ACTION, { action: U.qb.CopyLink }),
                (0, t0.C)(s, () => (0, X.P0)({ text: el.intl.string(el.t["L/PwZf"]), variant: "success" })));
        }, [s]);
    return (0, l.jsxs)("div", {
        className: t3.U,
        children: [
            (0, l.jsx)(h.$, {
                icon: tW.QrCodeIcon,
                variant: "primary",
                text: el.intl.string(en.default["m/3urB"]),
                onClick: d,
            }),
            (0, l.jsx)(h.$, {
                icon: t$.LinkIcon,
                variant: "secondary",
                text: el.intl.string(el.t.WqhZss),
                disabled: null == s,
                onClick: c,
            }),
        ],
    });
}
var t9 = n(769062);
function t5() {
    let e = (0, M.Li)(),
        t = (0, k.A)(),
        { handleTabChange: n } = O();
    return (0, M.xr)() || (t && e)
        ? null
        : (0, l.jsx)("div", {
              className: t9.x6,
              children: t
                  ? (0, l.jsx)(h.$, {
                        variant: "primary",
                        text: el.intl.string(el.t.LhlgY9),
                        onClick: () => n(U.u9.REQUESTS),
                    })
                  : (0, l.jsx)(t2, {}),
          });
}
let t6 = function () {
    let e = (0, k.A)(),
        t = (0, es.y)(el.intl.string(en.default["T7GyW+"]), el.intl.string(en.default.goKE2b)),
        n = (0, es.y)(
            el.intl.format(en.default.MXjDSv, {
                articleLink: "https://support.discord.com/hc/articles/14155060633623",
            }),
            el.intl.format(en.default.EMCf6j, {
                articleLink: "https://support.discord.com/hc/articles/14155043715735",
            }),
        );
    return (0, l.jsxs)("div", {
        className: s()(t9.kL, te.a),
        children: [
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)("div", {
                        children: (0, l.jsxs)("div", {
                            className: t9.TK,
                            children: [
                                (0, l.jsx)(B.D, {
                                    variant: "heading-xl/medium",
                                    children: (0, l.jsx)(eo.F, { children: t }),
                                }),
                                (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                            ],
                        }),
                    }),
                    (0, l.jsx)(t5, {}),
                ],
            }),
            (0, l.jsx)("div", {
                className: t9.F0,
                children: (0, l.jsx)("img", {
                    src: e ? "/assets/bc9100f5e54f39a8.svg" : "/assets/12ee06c12c73e78e.svg",
                    alt: el.intl.string(en.default.ffg6xd),
                }),
            }),
        ],
    });
};
var t7 = n(299628),
    t4 = n(324149);
let ne = function (e) {
    let { icon: t, iconClassName: n, header: i, description: r } = e;
    return (0, l.jsxs)("div", {
        className: s()(t4.kL, te.a),
        children: [
            (0, l.jsx)("div", {
                className: t4.n1,
                children: (0, l.jsx)(t, {
                    className: s()(t4.Kk, n),
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                }),
            }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(B.D, {
                        variant: "heading-sm/semibold",
                        className: t4.wx,
                        children: (0, l.jsx)(eo.F, { children: i }),
                    }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: r }),
                ],
            }),
        ],
    });
};
var nt = n(738188),
    nn = n(825484),
    nl = n(581694),
    ni = n(33666),
    nr = n(852047);
function ns() {
    tT.A.showAgeVerificationGetStartedModal({ entryPoint: tb.q1.FAMILY_CENTER_CONNECTION });
}
function na(e) {
    var t;
    let { fullWidth: n = !1, showDisconnect: r = !1 } = e,
        { title: s, description: a } =
            ((t = "teen" === (0, ni.A)()),
            {
                title: el.intl.string(en.default.BQFHXW),
                description: el.intl.string(t ? en.default["m/it2X"] : en.default["6mjjuF"]),
            }),
        { handleTabChange: d } = O(),
        u = i.useCallback(() => {
            d(U.u9.REQUESTS);
        }, [d]);
    return (0, l.jsxs)(o.B, {
        direction: "vertical",
        align: "center",
        gap: 24,
        padding: 32,
        className: `${te.a} ${nr.k} ${n ? nr.I : ""}`,
        children: [
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                align: "center",
                gap: 16,
                children: [
                    (0, l.jsx)(nt.WarningIcon, { size: "lg", color: c.A.colors.ICON_FEEDBACK_WARNING }),
                    (0, l.jsxs)(o.B, {
                        direction: "vertical",
                        align: "center",
                        gap: 8,
                        children: [
                            (0, l.jsx)(B.D, {
                                variant: "heading-lg/semibold",
                                children: (0, l.jsx)(eo.F, { children: s }),
                            }),
                            (0, l.jsx)(x.E, { variant: "body-md/normal", color: "text-muted", children: a }),
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(nn.e, {
                justify: "center",
                children: [
                    r &&
                        (0, l.jsx)(h.$, {
                            variant: "secondary",
                            text: el.intl.string(en.default["c5L+sl"]),
                            onClick: u,
                        }),
                    (0, l.jsx)(h.$, { variant: "primary", text: el.intl.string(nl.default["cI+bc/"]), onClick: ns }),
                ],
            }),
        ],
    });
}
var nd = n(28863),
    nc = n(683071),
    no = n(987197),
    nu = n(822585);
function nm() {
    (0, el.useSyncMessages)(en.messagesLoader);
    let e = (0, no.f)(),
        t = (0, nu.L)()?.daysRemaining ?? null;
    if (!e || null == t || t < 0) return null;
    function n(e, t) {
        return (0, l.jsx)(
            nd.Anchor,
            {
                href: "https://support.discord.com/hc/articles/14155060633623",
                target: "_blank",
                rel: "noreferrer noopener",
                children: e,
            },
            t,
        );
    }
    return (0, l.jsx)("div", {
        "data-parental-consent-notice": !0,
        children: (0, l.jsx)(nc.w, {
            type: "warning",
            message:
                0 === t
                    ? el.intl.format(en.default.S5kmfO, { learnMoreHook: n })
                    : el.intl.format(en.default["5jm+T3"], { count: t, learnMoreHook: n }),
            role: "none",
        }),
    });
}
var nx = n(847374),
    nh = n(922529),
    nf = n(780964),
    nj = n(830543),
    ng = n(766075),
    nA = n(219893),
    nv = n(465323),
    nE = n(617617),
    nN = n(361157);
function np(e) {
    let t = (0, tQ.bG)([L.A], () => L.A.getMonthlyPurchases());
    return (function (e, t) {
        if (null == e) return { kind: "off" };
        if (0 === e.amount) return { kind: "blocked" };
        let n = e.currency,
            l = (0, et.CE)((0, et.$g)(e.amount, n), ev.WT.MONTH, 1);
        if (t >= e.amount) return { kind: "spent", monthlyText: l };
        let i = nv.yR[e.currency] ?? 2,
            r = e.amount - t;
        return r <= 10 * 10 ** i
            ? {
                  kind: "close-to-limit",
                  monthlyText: l,
                  remainingText: el.intl.formatToPlainString(en.default["+Q+bU1"], { amount: (0, et.$g)(r, n) }),
              }
            : { kind: "on", monthlyText: l };
    })(e, t?.total_amount ?? 0);
}
var ny = n(534654),
    nT = n(327919),
    nb = n(165862),
    nI = n(477782),
    nS = n(943255),
    nC = n(265872),
    n_ = n(408278),
    nL = n(365199),
    nR = n(143129),
    nk = n(95396),
    nD = n(585634);
function nU(e) {
    let { closePopout: t, onEdit: n, onDelete: i } = e;
    return (0, l.jsxs)(nb.W, {
        "data-menu-migrated": !0,
        "aria-label": el.intl.string(el.t["UKOtz+"]),
        navId: "schedule-actions",
        onClose: t,
        onSelect: t,
        children: [
            (0, l.jsx)(nI.Dr, { id: "edit", label: el.intl.string(en.default.b3DPqg), action: n }),
            (0, l.jsx)(nI.Dr, { id: "delete", label: el.intl.string(en.default.d8pizZ), color: "danger", action: i }),
        ],
    });
}
function nP(e) {
    let { rule: t, teenId: r, readOnly: s = !1 } = e,
        a = i.useRef(null),
        d = t?.enabled ?? !0,
        c = (0, nA.li)(t),
        u = (0, nA.n1)(t.days);
    function m() {
        (0, K.mM)(async () => {
            let { default: e } = await Promise.all([n.e(58008), n.e(777848), n.e(386135)]).then(n.bind(n, 362890));
            return (n) => (0, l.jsx)(e, { ...n, teenId: r, rule: t });
        });
    }
    async function h() {
        try {
            await (0, nk.CS)(r, t.ruleId);
        } catch {
            (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
        }
    }
    return (0, l.jsxs)(o.B, {
        direction: "horizontal",
        align: "center",
        gap: 12,
        children: [
            (0, l.jsx)("div", { className: nD.X, children: (0, l.jsx)(nS.ThemeDarkIcon, { size: "md" }) }),
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                style: { flex: 1, minWidth: 0 },
                gap: 4,
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/medium", children: c }),
                    (0, l.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: u }),
                ],
            }),
            (0, l.jsxs)(o.B, {
                direction: "horizontal",
                align: "center",
                gap: 8,
                fullWidth: !1,
                children: [
                    !s &&
                        (0, l.jsx)(nC.Y, {
                            targetElementRef: a,
                            renderPopout: (e) => (0, l.jsx)(nU, { ...e, onEdit: m, onDelete: h }),
                            position: "bottom",
                            align: "right",
                            animation: nC.Y.Animation.NONE,
                            children: (e) => {
                                let { onClick: t } = e;
                                return (0, l.jsx)(n_.K, {
                                    buttonRef: a,
                                    size: "sm",
                                    icon: nL.MoreHorizontalIcon,
                                    variant: "icon-only",
                                    "aria-label": el.intl.string(el.t["UKOtz+"]),
                                    "aria-haspopup": "menu",
                                    onClick: (e) => {
                                        (e.stopPropagation(), t(e));
                                    },
                                });
                            },
                        }),
                    (0, l.jsx)("div", {
                        className: nD.m,
                        children: (0, l.jsx)(nR.d, {
                            checked: d,
                            label: el.intl.string(en.default["30Owsd"]),
                            hideLabel: !0,
                            onChange: async function () {
                                try {
                                    await (0, nk.Um)(r, t.ruleId, { enabled: !d });
                                } catch {
                                    (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
                                }
                            },
                            hasIcon: !0,
                            disabled: s,
                        }),
                    }),
                ],
            }),
        ],
    });
}
var nF = n(12350);
function nO(e) {
    let { title: t, subtitle: n, buttonText: i, onButtonPress: r, readOnly: s = !1 } = e;
    return (0, l.jsxs)(o.B, {
        padding: { top: 12, bottom: 12 },
        justify: "space-between",
        direction: "horizontal",
        align: "center",
        gap: 32,
        children: [
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                gap: 4,
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/medium", children: t }),
                    null != n && (0, l.jsx)(x.E, { variant: "body-sm/normal", color: "text-muted", children: n }),
                ],
            }),
            (0, l.jsx)("div", {
                className: s ? nF.nh : void 0,
                children: (0, l.jsx)(h.$, { text: i, onClick: r, variant: "secondary", size: "sm", disabled: s }),
            }),
        ],
    });
}
function nM(e, t, i) {
    return (0, l.jsx)(nO, {
        title: el.intl.string(en.default.gMeekL),
        subtitle:
            null != t
                ? (function (e) {
                      switch (e.kind) {
                          case "off":
                              return el.intl.string(en.default.YEnpaj);
                          case "on":
                              return e.monthlyText;
                          case "close-to-limit":
                              return (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      e.monthlyText,
                                      " \xb7 ",
                                      (0, l.jsx)(x.E, {
                                          variant: "body-sm/normal",
                                          color: "text-feedback-warning",
                                          tag: "span",
                                          children: e.remainingText,
                                      }),
                                  ],
                              });
                          case "spent":
                              return (0, l.jsxs)(l.Fragment, {
                                  children: [
                                      e.monthlyText,
                                      " \xb7 ",
                                      (0, l.jsx)(x.E, {
                                          variant: "body-sm/normal",
                                          color: "text-feedback-critical",
                                          tag: "span",
                                          children: el.intl.string(en.default.Q2msVQ),
                                      }),
                                  ],
                              });
                          case "blocked":
                              return (0, l.jsx)(x.E, {
                                  variant: "body-sm/normal",
                                  color: "text-feedback-critical",
                                  tag: "span",
                                  children: el.intl.string(en.default.FUu2b0),
                              });
                      }
                  })(t)
                : void 0,
        buttonText: el.intl.string(el.t.bt75uw),
        onButtonPress: () => {
            (0, K.mM)(async () => {
                let { default: t } = await Promise.all([n.e(781173), n.e(760064)]).then(n.bind(n, 270915));
                return (n) => (0, l.jsx)(t, { ...n, teenId: e });
            });
        },
        readOnly: i,
    });
}
function nG(e) {
    let { teenId: t } = e;
    return nM(
        t,
        np(
            (0, tQ.bG)(
                [nE.A],
                () => {
                    let e = nE.A.settings.safetySettings?.spendingLimitSettings?.oneTimePurchaseLimit;
                    return null == e ? null : { amount: Number(e.amount), currency: e.currency };
                },
                void 0,
                nN.Ky,
            ),
        ),
        !0,
    );
}
function nw(e) {
    let { teenId: t } = e,
        n = np(tA.fD.useControlledSetting(t)),
        l = (0, Y.Vt)(t);
    return nM(t, l ? n : null);
}
function nV(e) {
    let { teenId: t, readOnly: r = !1 } = e,
        s = (0, Y.y3)(),
        a = s?.restrictedSchedule?.rules ?? [],
        d = (0, nA.I2)(a),
        [c, u] = i.useState(d.length > 0);
    function m() {
        (0, K.mM)(async () => {
            let { default: e } = await Promise.all([n.e(58008), n.e(777848), n.e(386135)]).then(n.bind(n, 362890));
            return (n) => (0, l.jsx)(e, { ...n, teenId: t });
        });
    }
    return (i.useEffect(() => {
        d.length > 0 && u(!0);
    }, [d.length]),
    0 === d.length)
        ? (0, l.jsx)(nO, {
              title: el.intl.string(en.default["1Op+NP"]),
              buttonText: el.intl.string(en.default.OwFF4o),
              onButtonPress: m,
              readOnly: r,
          })
        : (0, l.jsxs)(o.B, {
              direction: "vertical",
              gap: 0,
              children: [
                  (0, l.jsxs)(V.D, {
                      className: nF.dV,
                      onClick: () => u((e) => !e),
                      "aria-expanded": c,
                      children: [
                          (0, l.jsx)("div", {
                              className: nF.WB,
                              children: (0, l.jsxs)(o.B, {
                                  direction: "vertical",
                                  gap: 4,
                                  children: [
                                      (0, l.jsx)(x.E, {
                                          variant: "body-md/medium",
                                          children: el.intl.string(en.default["1Op+NP"]),
                                      }),
                                      (0, l.jsx)(x.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          children: el.intl.formatToPlainString(en.default.XfwcpX, { count: d.length }),
                                      }),
                                  ],
                              }),
                          }),
                          (0, l.jsx)("div", {
                              className: nF.pt,
                              children: (0, l.jsx)(nx.ChevronSmallDownIcon, {
                                  size: "sm",
                                  color: "currentColor",
                                  className: `${nF.ai} ${c ? nF.hg : ""}`,
                              }),
                          }),
                      ],
                  }),
                  c &&
                      (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)(o.B, {
                                  direction: "vertical",
                                  gap: 16,
                                  padding: { top: 24, bottom: 24 },
                                  children: d.map((e) => (0, l.jsx)(nP, { rule: e, teenId: t, readOnly: r }, e.ruleId)),
                              }),
                              (0, l.jsx)("div", {
                                  className: r ? nF.nh : void 0,
                                  children: (0, l.jsx)(h.$, {
                                      text: el.intl.string(en.default.OwFF4o),
                                      onClick: m,
                                      variant: "secondary",
                                      size: "sm",
                                      disabled: r,
                                  }),
                              }),
                          ],
                      }),
              ],
          });
}
function nz() {
    let e = (0, M.vx)(),
        t = (0, Y.y3)();
    function n() {
        (0, ng.openUserSettings)(nf.X.MESSAGING_PERMISSIONS_PANEL);
    }
    return (0, l.jsxs)(o.B, {
        direction: "vertical",
        gap: 0,
        children: [
            (0, l.jsxs)(o.B, {
                padding: { bottom: 12 },
                justify: "space-between",
                direction: "horizontal",
                align: "center",
                gap: 32,
                children: [
                    (0, l.jsxs)(o.B, {
                        direction: "vertical",
                        gap: 4,
                        children: [
                            (0, l.jsx)(x.E, {
                                variant: "body-sm/semibold",
                                children: el.intl.string(en.default.ahKIJO),
                            }),
                            (0, l.jsx)(x.E, {
                                variant: "body-md/medium",
                                color: "text-muted",
                                children: el.intl.format(en.default.X9rW0j, {
                                    openSettingsHook: (e, t) => (0, l.jsx)(nd.Anchor, { onClick: n, children: e }, t),
                                }),
                            }),
                        ],
                    }),
                    (0, l.jsx)(h.$, {
                        text: el.intl.formatToPlainString(en.default.ggcjPR, { count: e.length }),
                        onClick: function () {
                            (0, nT.A)(e, nj.default, () =>
                                (0, X.P0)({
                                    text: el.intl.formatToPlainString(en.default.D1BwNC, { count: e.length }),
                                    variant: "critical",
                                }),
                            );
                        },
                        variant: "secondary",
                        size: "sm",
                    }),
                ],
            }),
            t?.id != null &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(nh.A, { className: nF.yF }),
                        (0, l.jsx)(nG, { teenId: t.id }),
                        (0, l.jsx)(nh.A, { className: nF.yF }),
                        (0, l.jsx)(nV, { teenId: t.id, readOnly: !0 }),
                    ],
                }),
        ],
    });
}
function nB() {
    let e = (0, Y.y3)(),
        t = (0, Y.tl)(),
        { handleTabChange: n } = O();
    return (
        i.useEffect(() => {
            e?.id != null && t && _.Ay.fetchTeenSettingsAndConsents(e?.id);
        }, [e?.id, t]),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsxs)(o.B, {
                    direction: "vertical",
                    gap: 4,
                    children: [
                        (0, l.jsx)(x.E, { variant: "body-sm/semibold", children: el.intl.string(en.default.ahKIJO) }),
                        (0, l.jsx)(x.E, {
                            variant: "body-md/medium",
                            color: "text-muted",
                            children: el.intl.string(en.default.Sv236e),
                        }),
                    ],
                }),
                (0, l.jsx)(nO, {
                    title: el.intl.string(el.t["+o1pDZ"]),
                    buttonText: el.intl.string(el.t.bt75uw),
                    onButtonPress: () => {
                        n(U.u9.CONTENT_AND_SOCIAL);
                    },
                }),
                (0, l.jsx)(nh.A, { className: nF.yF }),
                (0, l.jsx)(nO, {
                    title: el.intl.string(el.t.OAuOHD),
                    buttonText: el.intl.string(el.t.bt75uw),
                    onButtonPress: () => {
                        n(U.u9.DATA_AND_PRIVACY);
                    },
                }),
                e?.id != null &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(nh.A, { className: nF.yF }),
                            (0, l.jsx)(nw, { teenId: e.id }),
                            (0, l.jsx)(nh.A, { className: nF.yF }),
                            (0, l.jsx)(nV, { teenId: e.id }),
                        ],
                    }),
            ],
        })
    );
}
function nH() {
    let e = (0, ny.A)();
    return 0 === (0, M.vx)().length
        ? null
        : (0, l.jsx)("div", { className: nF.kL, children: e ? (0, l.jsx)(nz, {}) : (0, l.jsx)(nB, {}) });
}
var nY = n(768775);
let nq = function () {
    let e = (0, M.vx)().length > 0,
        t = tX(),
        n = (0, d.bG)([eX.default], () => eX.default.getCurrentUser()),
        i = (0, es.y)(el.intl.string(en.default["5RZ8Tq"]), el.intl.string(en.default.bmhCnL)),
        r = (0, es.y)(el.intl.string(en.default.XKnFFq), el.intl.string(en.default["68zfxD"])),
        s = (0, es.y)(el.intl.string(en.default["Rm/6a0"]), el.intl.string(en.default["1xPTwE"]));
    return void 0 === n
        ? null
        : t
          ? (0, l.jsx)("div", {
                className: nY.mn,
                "data-locked-parent": !0,
                children: (0, l.jsx)(na, { showDisconnect: !0 }),
            })
          : (0, l.jsxs)("div", {
                className: nY.kL,
                children: [
                    (0, l.jsx)(nm, {}),
                    e
                        ? null
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)("div", { className: nY.vK, children: (0, l.jsx)(t6, {}) }),
                                  (0, l.jsxs)("div", {
                                      className: nY.yk,
                                      children: [
                                          (0, l.jsx)(ne, {
                                              icon: tK.ChatCheckIcon,
                                              header: el.intl.string(en.default["001l3m"]),
                                              description: i,
                                          }),
                                          (0, l.jsx)(ne, {
                                              icon: Q.EyeIcon,
                                              header: el.intl.string(en.default.yipAeP),
                                              description: r,
                                          }),
                                          (0, l.jsx)(ne, {
                                              icon: tW.QrCodeIcon,
                                              header: el.intl.string(en.default.hhOuMe),
                                              description: s,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                    e ? (0, l.jsx)(ta, {}) : (0, l.jsx)(t7.A, { showSectionDescriptions: !0 }),
                    (0, l.jsx)(nH, {}),
                ],
            });
};
n(801541);
var nZ = n(889137),
    nK = n(837381),
    nW = n(62617);
function nX(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: d, className: c, style: o } = e,
        u = i.useMemo(
            () => (0, nW.H)({ width: a, height: d, intrinsicWidth: 288, intrinsicHeight: 192, style: o }),
            [a, d, o],
        );
    return (0, l.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/bb4093f4ae937ad09bc359b162988c3cbb7d49d924073fee7d66a763e738fc67.svg",
        className: (0, nW.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
var nQ = n(475825),
    n$ = n(260762),
    nJ = n(485947),
    n0 = n(426190),
    n1 = n(789645),
    n3 = n(866665),
    n2 = n(883005);
function n8(e) {
    let { icon: t, tooltip: n, onClick: i, className: r } = e;
    return (0, l.jsx)(n3.m, {
        text: n,
        children: (0, l.jsx)(V.D, {
            "aria-label": n,
            onClick: function (e) {
                (e.preventDefault(), e.stopPropagation(), i(e));
            },
            className: s()(n2.hP, r),
            children: (0, l.jsx)(t, { className: n2.Kk, color: "currentColor" }),
        }),
    });
}
var n9 = n(854627),
    n5 = n(253400),
    n6 = n(218750);
let n7 = n5.Ay.getEnableHardwareAcceleration() ? eV.Js : eV.eu;
function n4(e) {
    let { otherUser: t, status: n } = e,
        i = (0, M.XC)(t.id, n),
        {
            avatarSrc: r,
            avatarDecorationSrc: s,
            eventHandlers: a,
        } = (0, n9.A)({ userId: t.id, size: w._3.SIZE_40, animateOnHover: !0 });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", {
                ...a,
                children: (0, l.jsx)(n7, {
                    className: n6.my,
                    src: r,
                    avatarDecoration: s,
                    size: w._3.SIZE_40,
                    "aria-label": t.username,
                }),
            }),
            (0, l.jsxs)("div", {
                className: n6.yt,
                children: [
                    (0, l.jsx)("div", { className: n6.Vx, children: (0, l.jsx)(e0.A, { user: t }) }),
                    (0, l.jsx)(x.E, { color: "text-muted", variant: "body-xs/normal", children: i }),
                ],
            }),
        ],
    });
}
var le = n(856087);
function lt(e) {
    let { user: t } = e,
        r = (0, d.bG)([eX.default], () => eX.default.getCurrentUser()),
        s = i.useCallback(() => {
            (Z()(void 0 !== r, "User must be logged in to accept a link request"),
                (0, K.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(321855), n.e(943139)]).then(n.bind(n, 179950));
                    return (n) => (0, l.jsx)(e, { ...n, currentUser: r, otherUser: t });
                }));
        }, [r, t]);
    return (0, l.jsxs)("div", {
        className: le.kL,
        children: [
            (0, l.jsx)("div", { className: le.zH, children: (0, l.jsx)(n4, { otherUser: t, status: U.Ef.ACTIVE }) }),
            (0, l.jsx)("div", {
                className: le.o1,
                children: (0, l.jsx)(n8, {
                    icon: n1.XSmallIcon,
                    tooltip: el.intl.string(en.default.l20ZZp),
                    onClick: s,
                }),
            }),
        ],
    });
}
var ln = n(933832);
function ll(e) {
    let { user: t } = e,
        r = (0, k.A)(),
        s = (0, M.xr)(),
        a = (0, d.bG)([eX.default], () => eX.default.getCurrentUser()),
        c = i.useCallback(() => {
            (Z()(void 0 !== a, "User must be logged in to accept a link request"),
                (0, K.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(916131), n.e(155738), n.e(331385)]).then(
                        n.bind(n, 58144),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, currentUser: a, otherUser: t });
                }));
        }, [a, t]),
        o = i.useCallback(() => {
            (Z()(void 0 !== a, "User must be logged in to decline a link request"),
                (0, K.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(916131), n.e(155738), n.e(384811)]).then(
                        n.bind(n, 389094),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, currentUser: a, otherUser: t });
                }));
        }, [a, t]),
        u = i.useCallback(() => {
            (Z()(void 0 !== a, "User must be logged in to decline a link request"),
                (0, K.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(916131), n.e(155738), n.e(817219)]).then(
                        n.bind(n, 187278),
                    );
                    return (n) => (0, l.jsx)(e, { ...n, currentUser: a, otherUser: t });
                }));
        }, [a, t]);
    return (0, l.jsxs)("div", {
        className: le.kL,
        children: [
            (0, l.jsx)("div", { className: le.zH, children: (0, l.jsx)(n4, { otherUser: t, status: U.Ef.PENDING }) }),
            (0, l.jsx)("div", {
                className: le.o1,
                children: r
                    ? (0, l.jsx)(n8, { icon: n1.XSmallIcon, tooltip: el.intl.string(en.default.e5iHmZ), onClick: u })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              s
                                  ? null
                                  : (0, l.jsx)(n8, {
                                        icon: ln.CheckmarkLargeIcon,
                                        tooltip: el.intl.string(en.default.krWQZK),
                                        onClick: c,
                                    }),
                              (0, l.jsx)(n8, {
                                  icon: n1.XSmallIcon,
                                  tooltip: el.intl.string(en.default.bBDeNI),
                                  onClick: o,
                              }),
                          ],
                      }),
            }),
        ],
    });
}
var li = n(615300),
    lr = n(559106),
    ls = n(100663),
    la = n(487565);
let ld = function (e) {
    let { userId: t, children: n, isLast: r, className: a } = e,
        [d, c] = i.useState(!1),
        { analyticsLocations: o } = (0, p.Ay)(),
        u = i.useCallback(() => {
            (0, ls.openUserProfileModal)({ userId: t, sourceAnalyticsLocations: o });
        }, [t, o]);
    function m() {
        c(!0);
    }
    function x() {
        c(!1);
    }
    return (0, l.jsx)(nK.tG, {
        id: t,
        children: (e) =>
            (0, l.jsx)(lr.vN, {
                offset: { left: -8, right: -8 },
                children: (0, l.jsx)(li.A.div, {
                    style: { opacity: 1 },
                    className: s()(la.KG, a, { [la.HV]: r, [la.vu]: d }),
                    onMouseEnter: m,
                    onMouseLeave: x,
                    onClick: u,
                    ...e,
                    children: n(d),
                }),
            }),
    });
};
var lc = n(327337),
    lo = n(375980);
function lu(e) {
    let { header: t, description: n, stepNumber: i } = e;
    return (0, l.jsxs)("div", {
        className: lo.PM,
        children: [
            (0, l.jsx)("div", {
                className: lo.CD,
                children: (0, l.jsx)(B.D, {
                    variant: "heading-sm/semibold",
                    color: "text-brand",
                    children: (0, l.jsx)(eo.F, { children: i }),
                }),
            }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(B.D, { variant: "heading-xs/semibold", children: (0, l.jsx)(eo.F, { children: t }) }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                ],
            }),
        ],
    });
}
function lm() {
    return (0, l.jsxs)("div", {
        className: s()(lo.aP, te.a, lo.dO, lo.p2),
        children: [
            (0, l.jsxs)("div", {
                className: lo.Np,
                children: [
                    (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(B.D, {
                                className: e3.QB,
                                variant: "heading-xl/medium",
                                children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default.pHEnV5) }),
                            }),
                            (0, l.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                className: e3.SX,
                                children: el.intl.string(en.default["1J/gZ4"]),
                            }),
                        ],
                    }),
                    (0, l.jsx)(nX, { alt: "", ariaHidden: !0, width: 224, className: lo._u }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: lo.Ci,
                children: [
                    (0, l.jsx)(lu, {
                        header: el.intl.string(en.default["7xxAni"]),
                        description: el.intl.string(en.default["1M9So2"]),
                        stepNumber: 1,
                    }),
                    (0, l.jsx)(lu, {
                        header: el.intl.string(en.default["AXgx+a"]),
                        description: el.intl.string(en.default.GzMFnb),
                        stepNumber: 2,
                    }),
                    (0, l.jsx)(lu, {
                        header: el.intl.string(en.default.MZn1tG),
                        description: el.intl.string(en.default["8rLBxD"]),
                        stepNumber: 3,
                    }),
                ],
            }),
        ],
    });
}
function lx() {
    let e = (0, M.xr)();
    return (0, l.jsxs)("div", {
        className: s()(lo.aP, te.a, lo.dO),
        children: [
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(B.D, {
                        className: e3.QB,
                        variant: "heading-xl/medium",
                        children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default.zUCWEL) }),
                    }),
                    (0, l.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        className: e3.SX,
                        children: el.intl.format(en.default.yMnoDl, {
                            link: "https://support.discord.com/hc/articles/14155060633623",
                        }),
                    }),
                    e ? null : (0, l.jsx)(t2, {}),
                ],
            }),
            (0, l.jsx)(nX, { alt: "", ariaHidden: !0, width: 224, className: lo._u }),
        ],
    });
}
function lh(e) {
    let { sectionType: t, sectionTitle: n, requests: r } = e,
        s = i.useRef(null),
        a = `${t}-list`,
        d = (0, n$.A)(a),
        c = i.useCallback(
            (e) => {
                let { row: n, listIndex: i } = e,
                    s = r[n],
                    a = i === r.length;
                return null == s
                    ? null
                    : (0, l.jsx)(
                          ld,
                          {
                              userId: s.id,
                              isLast: a,
                              children: () =>
                                  t === U.Ef.ACTIVE ? (0, l.jsx)(lt, { user: s }) : (0, l.jsx)(ll, { user: s }),
                          },
                          s.id,
                      );
            },
            [r, t],
        ),
        o = i.useCallback(
            () =>
                (0, l.jsx)(
                    nJ.A,
                    {
                        children: (0, l.jsx)(x.E, {
                            className: e3.QB,
                            variant: "body-sm/medium",
                            color: "text-default",
                            children: n,
                        }),
                    },
                    "title",
                ),
            [n],
        );
    return (0, l.jsx)("div", {
        children: (0, l.jsx)(nK.hD, {
            navigator: d,
            children: (0, l.jsx)(nK.PR, {
                children: (e) => {
                    let { ref: t, role: i, ...d } = e;
                    return (0, l.jsx)(
                        nQ.OZ,
                        {
                            innerRole: i,
                            innerAriaLabel: n,
                            ref: (e) => {
                                ((s.current = e), (t.current = e?.getScrollerNode() ?? null));
                            },
                            sectionHeight: 26,
                            rowHeight: 64,
                            renderSection: o,
                            renderRow: c,
                            sections: [r.length],
                            chunkSize: 30,
                            fade: !0,
                            ...d,
                        },
                        a,
                    );
                },
            }),
        }),
    });
}
function lf() {
    let e = (0, k.A)(),
        t = (0, M.GR)(),
        n = { count: t.length, max: e ? 8 : 3 },
        i = (0, es.y)(
            el.intl.formatToPlainString(en.default["+tnO34"], n),
            el.intl.formatToPlainString(en.default["pu6/U0"], n),
        );
    return t.length > 0
        ? (0, l.jsx)(lh, { sectionType: U.Ef.ACTIVE, sectionTitle: i, requests: t })
        : (0, l.jsxs)("div", {
              children: [
                  (0, l.jsx)(x.E, { className: e3.QB, variant: "body-sm/medium", color: "text-default", children: i }),
                  (0, l.jsx)("div", {
                      className: lo.aP,
                      children: (0, l.jsx)(x.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          children: el.intl.string(en.default.C4ScLD),
                      }),
                  }),
              ],
          });
}
function lj() {
    let e = (0, M.xr)(),
        t = (0, k.A)() ? 8 : 3,
        n = (0, es.y)(
            el.intl.formatToPlainString(en.default["1/PzIj"], { maxConnections: t }),
            el.intl.formatToPlainString(en.default.RcTgiE, { maxConnections: t }),
        );
    return e
        ? (0, l.jsx)("div", {
              className: lo.rv,
              children: (0, l.jsx)(x.E, { variant: "footnote/medium", color: "text-muted", children: n }),
          })
        : null;
}
function lg() {
    let e = (0, n0.N)(),
        t = (0, n0.z)(),
        n = (0, k.A)(),
        i = (0, nZ.YW)({ helpline: e, throughline: t })
            .with({ helpline: !0 }, () =>
                el.intl.format(en.default["KOwsf/"], {
                    helpLink: "https://support.discord.com/hc/articles/7925648993943-Crisis-Text-Line",
                }),
            )
            .with({ throughline: !0 }, () => el.intl.format(en.default["6tsC8u"], { helpLink: lc.CL }))
            .otherwise(() => null);
    return n || null == i
        ? null
        : (0, l.jsxs)("div", {
              children: [
                  (0, l.jsx)(B.D, {
                      className: lo.rH,
                      variant: "heading-xs/semibold",
                      children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default["7/tVhv"]) }),
                  }),
                  (0, l.jsx)(x.E, { variant: "body-xs/medium", color: "text-muted", children: i }),
              ],
          });
}
function lA() {
    let e = (0, M.xk)(U.Ef.PENDING),
        t = (0, es.y)(
            el.intl.formatToPlainString(en.default.IkAgkG, { count: e.length }),
            el.intl.formatToPlainString(en.default.Q8XnAa, { count: e.length }),
        );
    return 0 === e.length ? null : (0, l.jsx)(lh, { sectionType: U.Ef.PENDING, sectionTitle: t, requests: e });
}
let lv = function () {
    let e = (0, k.A)(),
        t = tX();
    return (0, l.jsxs)("div", {
        className: lo.kL,
        children: [
            (0, l.jsx)(nm, {}),
            t ? (0, l.jsx)(na, { fullWidth: !0 }) : e ? (0, l.jsx)(lm, {}) : (0, l.jsx)(lx, {}),
            (0, l.jsx)(lf, {}),
            (0, l.jsx)(lA, {}),
            (0, l.jsx)(lj, {}),
            (0, l.jsx)(lg, {}),
        ],
    });
};
var lE = n(561028),
    lN = n(946015),
    lp = n(270003),
    ly = n(993077),
    lT = n(935286),
    lb = n(840559),
    lI = n(997187),
    lS = n(723923),
    lC = n(629143);
let l_ = function () {
    let e = S.dm.useSetting(),
        { categories: t, initialized: n } = (0, tQ.cf)([lI.A], () => lI.A.getEmailSettings());
    return (
        i.useEffect(() => {
            null == n && (0, lb.cR)();
        }, [n]),
        (0, l.jsx)("div", {
            className: lC.kL,
            children: (0, l.jsxs)(lp.n, {
                label: el.intl.string(en.default.USIXU7),
                children: [
                    (0, l.jsx)(nR.d, {
                        checked: e,
                        description: el.intl.string(en.default["5MdB3j"]),
                        onChange: S.dm.updateSetting,
                        label: el.intl.string(en.default.zkEceS),
                    }),
                    e
                        ? (0, l.jsx)(ly.Z, {
                              className: lC.MT,
                              type: ly.Z.Types.CUSTOM,
                              outline: !0,
                              children: (0, l.jsxs)(lN.s, {
                                  justify: lN.s.Justify.END,
                                  children: [
                                      (0, l.jsx)(lN.s.Child, {
                                          children: (0, l.jsx)(x.E, {
                                              variant: "body-sm/semibold",
                                              color: "text-default",
                                              children: el.intl.string(en.default.xAVm7K),
                                          }),
                                      }),
                                      (0, l.jsx)(lr.vN, {
                                          children: (0, l.jsx)(lE.N_, {
                                              onClick: nj.default,
                                              to: { pathname: P.BVt.FAMILY_CENTER, state: { scrollRestoration: !1 } },
                                              children: el.intl.string(en.default.cUIXFY),
                                          }),
                                      }),
                                      (0, l.jsx)(j.fk, {
                                          icon: lT.ArrowSmallRightIcon,
                                          className: lC.UE,
                                          disableColor: !0,
                                      }),
                                  ],
                              }),
                          })
                        : null,
                    (0, l.jsx)(nR.d, {
                        checked: !!t[lS.HO.FAMILY_CENTER_DIGEST],
                        description: el.intl.string(en.default.y34S46),
                        onChange: function (e) {
                            (0, lb.CA)(lS.HO.FAMILY_CENTER_DIGEST, e);
                        },
                        label: el.intl.string(en.default.irvJKR),
                    }),
                ],
            }),
        })
    );
};
var lL = n(731738),
    lR = n(36149),
    lk = n(612200),
    lD = n(913379),
    lU = n(210714),
    lP = n(888292);
let lF = new (n(611599).Vy)("useRefetchWhenSelectedTeenMissing");
var lO = n(204925);
function lM(e) {
    let { location: t, onMountEffect: n } = e,
        l = (0, ni.A)(),
        r = (0, M.W1)(),
        {
            familyCenterInitialized: s,
            isLoading: a,
            hasLoadFailed: c,
        } = (0, d.cf)([L.A], () => ({
            familyCenterInitialized: L.A.getIsInitialized(),
            isLoading: L.A.isLoading(),
            hasLoadFailed: L.A.hasInitialLoadFailed(),
        })),
        o = (0, ec.k)(),
        { selectedTab: u, handleTabChange: m } = O(),
        x = eX.default.getCurrentUser(),
        { enabled: h } = lP.A.useConfig({ location: "family_center_age_gate" }),
        f = null != l,
        j = s && null != x && !f && !h;
    ((0, tJ.Ay)(() => {
        ((0, lU.d0)("family-center"), null != n && n());
    }),
        (function () {
            let {
                    isInitialized: e,
                    isLoading: t,
                    selectedTeenId: n,
                } = (0, tQ.cf)([L.A], () => ({
                    isInitialized: L.A.getIsInitialized(),
                    isLoading: L.A.isLoading(),
                    selectedTeenId: L.A.getSelectedTeenId(),
                })),
                l = (0, M.Li)(),
                r = i.useRef(!1);
            i.useEffect(() => {
                if (!l || null != n) {
                    r.current = !1;
                    return;
                }
                !e ||
                    L.A.isLoading() ||
                    r.current ||
                    ((r.current = !0),
                    (async function () {
                        try {
                            await _.Ay.initialPageLoad({ showLoading: !1 });
                        } catch (e) {
                            lF.error("Failed to refetch Family Center for a missing selected teen", e);
                        }
                    })());
            }, [e, t, n, l]);
        })(),
        (0, lR.Nl)(() => _.Ay.initialPageLoad({ showLoading: !1 })));
    let g = { isConsideredAdult: "adult" === l, numOfAcceptedRequests: r, selectedTab: u, selectedTeenId: o },
        A = i.useRef(g);
    return (
        i.useEffect(() => {
            A.current = g;
        }),
        i.useEffect(() => {
            if (s && f) {
                let { isConsideredAdult: e, numOfAcceptedRequests: n, selectedTab: l, selectedTeenId: i } = A.current;
                (D.default.track(P.HAw.FAMILY_CENTER_VIEWED, {
                    is_considered_adult: e,
                    num_of_accepted_links: n,
                    selected_teen_id: i,
                    initial_page: U.zu[l],
                    source: U.iN[t],
                }),
                    lD.A.increment({ name: lL.K.FAMILY_CENTER_VIEW }));
            }
        }, [s, f, t]),
        i.useEffect(() => {
            j && !L.A.isLoading() && (0, lk.yO)(lO.w_.FAMILY_CENTER);
        }, [j, a]),
        { isLoading: a, hasLoadFailed: c, selectedTab: u, handleTabChange: m, showAgeGateModal: j }
    );
}
var lG = n(220330);
let lw = {
        [U.u9.REQUESTS]: lv,
        [U.u9.ACTIVITY]: nq,
        [U.u9.SETTINGS]: l_,
        [U.u9.CONTENT_AND_SOCIAL]: tz,
        [U.u9.DATA_AND_PRIVACY]: tZ,
        [U.u9.SCREEN_TIME_CONTROLS]: l_,
    },
    lV = { [U.u9.REQUESTS]: lv, [U.u9.ACTIVITY]: nq, [U.u9.CONTENT_AND_SOCIAL]: tz, [U.u9.DATA_AND_PRIVACY]: tZ };
function lz() {
    return (0, l.jsx)(o.B, { justify: "center", align: "center", className: lG.g4, children: (0, l.jsx)(u.y, {}) });
}
function lB(e) {
    let { fillPanel: t = !1 } = e;
    return (0, l.jsxs)(o.B, {
        justify: "center",
        align: "center",
        gap: 24,
        padding: t ? 24 : { top: 96, bottom: 96 },
        className: s()(lG._I, { [lG.TP]: t }),
        role: "alert",
        children: [
            (0, l.jsxs)(o.B, {
                align: "center",
                gap: 12,
                children: [
                    (0, l.jsx)(m.CircleErrorIcon, {
                        size: "lg",
                        color: c.A.colors.ICON_FEEDBACK_CRITICAL,
                        "aria-hidden": !0,
                    }),
                    (0, l.jsx)(x.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        children: el.intl.string(en.default.nGX8Co),
                    }),
                ],
            }),
            (0, l.jsx)(h.$, {
                variant: "primary",
                text: el.intl.string(el.t["7NqTJn"]),
                onClick: () => _.Ay.initialPageLoad(),
            }),
        ],
    });
}
function lH(e) {
    let { section: t, handleItemSelect: n } = e,
        i = (0, M.VT)(),
        r = (0, k.A)();
    return [U.u9.CONTENT_AND_SOCIAL, U.u9.DATA_AND_PRIVACY, U.u9.SCREEN_TIME_CONTROLS].includes(t)
        ? null
        : (0, l.jsxs)(f.V, {
              className: lG.c5,
              "aria-label": el.intl.string(en.default.RZqaJn),
              selectedItem: t,
              type: "top",
              look: "brand",
              onItemSelect: n,
              children: [
                  (0, l.jsx)(f.V.Item, {
                      className: lG.jA,
                      id: U.u9.ACTIVITY,
                      children: el.intl.string(en.default.bdBmqy),
                  }),
                  (0, l.jsxs)(f.V.Item, {
                      className: lG.jA,
                      id: U.u9.REQUESTS,
                      "aria-label": el.intl.string(en.default["gVWG+6"]),
                      children: [
                          el.intl.string(en.default["gVWG+6"]),
                          i > 0 ? (0, l.jsx)(j.hV, { className: lG.qS, count: i }) : null,
                      ],
                  }),
                  r
                      ? (0, l.jsx)(f.V.Item, {
                            className: lG.jA,
                            id: U.u9.SETTINGS,
                            children: el.intl.string(el.t["3D5yo/"]),
                        })
                      : null,
              ],
          });
}
function lY(e) {
    let { theme: t, section: n, handleItemSelect: i } = e,
        r = (0, T.GV)(),
        d = (0, M.VT)();
    return (0, l.jsx)(g.N, {
        theme: t,
        children: (e) =>
            (0, l.jsxs)(b.A, {
                className: s()(e, lG.ZB),
                scrollable: a.Fr,
                role: "navigation",
                "aria-labelledby": r,
                toolbar: !0,
                children: [
                    (0, l.jsx)(b.A.Icon, { icon: A.GroupIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(b.A.Title, { id: r, children: el.intl.string(en.default.RZqaJn) }),
                    (0, l.jsx)(b.A.Divider, {}),
                    (0, l.jsxs)(f.V, {
                        "aria-label": el.intl.string(en.default.RZqaJn),
                        selectedItem: n,
                        type: "top-pill",
                        onItemSelect: i,
                        children: [
                            (0, l.jsx)(f.V.Item, {
                                id: U.u9.ACTIVITY,
                                className: lG.AS,
                                children: el.intl.string(en.default.bdBmqy),
                            }),
                            (0, l.jsxs)(f.V.Item, {
                                id: U.u9.REQUESTS,
                                className: lG.AS,
                                "aria-label": el.intl.string(en.default["gVWG+6"]),
                                children: [
                                    el.intl.string(en.default["gVWG+6"]),
                                    d > 0 ? (0, l.jsx)(j.hV, { className: lG.qS, count: d }) : null,
                                ],
                            }),
                        ],
                    }),
                ],
            }),
    });
}
function lq() {
    let {
        isLoading: e,
        hasLoadFailed: t,
        selectedTab: n,
        handleTabChange: r,
        showAgeGateModal: s,
    } = lM({
        location: U.MH.SETTINGS,
        onMountEffect: () => {
            _.Ay.initialPageLoad();
        },
    });
    if (
        (i.useEffect(() => {
            (0, C._)(F[n]);
        }, [n]),
        s)
    )
        return null;
    let a = lw[n];
    return (0, l.jsxs)("main", {
        className: lG.kL,
        "aria-label": el.intl.string(en.default.RZqaJn),
        children: [
            (0, l.jsx)(y.HI, { location: el.intl.string(en.default.RZqaJn) }),
            (0, l.jsx)(lH, {
                section: n,
                handleItemSelect: function (e) {
                    r(e);
                },
            }),
            (0, l.jsx)(f.V.Panel, {
                id: n,
                className: lG.Us,
                children: t ? (0, l.jsx)(lB, {}) : e ? (0, l.jsx)(lz, {}) : (0, l.jsx)(a, {}),
            }),
        ],
    });
}
function lZ() {
    let { analyticsLocations: e } = (0, p.Ay)(N.A.FAMILY_CENTER),
        t = (0, R.A)(),
        n = (0, d.bG)([L.A], () => L.A.getIsInitialized()),
        r = (0, d.bG)([I.A], () => I.A.theme),
        {
            isLoading: a,
            hasLoadFailed: c,
            selectedTab: o,
            handleTabChange: u,
            showAgeGateModal: m,
        } = lM({
            location: U.MH.SIDENAV,
            onMountEffect: () => {
                (E.I(P.BVt.FAMILY_CENTER), !L.A.isLoading() && L.A.canRefetch() && _.Ay.initialPageLoad());
            },
        });
    if (
        (i.useEffect(() => {
            let e = S.dm.getSetting();
            n && t && void 0 === e && S.dm.updateSetting(!0);
        }, [n, t]),
        m)
    )
        return null;
    let x = o !== U.u9.SETTINGS && o !== U.u9.SCREEN_TIME_CONTROLS ? o : U.u9.ACTIVITY,
        h = lV[x];
    return (0, l.jsx)(p.f5, {
        value: e,
        children: (0, l.jsxs)("main", {
            className: s()(lG.kL, lG.ei),
            "aria-label": el.intl.string(en.default.RZqaJn),
            children: [
                (0, l.jsx)(y.HI, { location: el.intl.string(en.default.RZqaJn) }),
                (0, l.jsx)(lY, {
                    theme: r,
                    section: x,
                    handleItemSelect: function (e) {
                        u(e);
                    },
                }),
                (0, l.jsx)(f.V.Panel, {
                    id: x,
                    className: lG.Om,
                    children: c
                        ? (0, l.jsx)(lB, { fillPanel: !0 })
                        : (0, l.jsx)(v.Ip, {
                              children: (0, l.jsx)("div", {
                                  className: lG.O4,
                                  children: a ? (0, l.jsx)(lz, {}) : (0, l.jsx)(h, {}),
                              }),
                          }),
                }),
            ],
        }),
    });
}
