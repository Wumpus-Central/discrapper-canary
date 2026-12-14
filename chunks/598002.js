n.d(t, { p: () => l3, A: () => l2 });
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
    g = n(812993);
if (221552 == n.j) var j = n(821609);
if (221552 == n.j) var A = n(177953);
if (221552 == n.j) var v = n(95362);
var E = n(944791),
    p = n(793574),
    N = n(688810),
    y = n(726249),
    b = n(915089),
    T = n(742589),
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
    J = n(661191),
    $ = n(536637),
    ee = n.n($),
    et = n(580630),
    en = n(564382),
    el = n(146587);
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
    eg = n(898461),
    ej = n(203632),
    eA = n(486020),
    ev = n(927578),
    eE = n(682901);
function ep(e, t) {
    let n,
        l,
        i = null != t;
    return (
        null != e
            ? ((n = e.name),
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
              })(e.type)))
            : i &&
              null != t &&
              (n = (function (e) {
                  if (eE.JM.has(e) || eE.pW.has(e)) {
                      let t = (0, ev.Mn)(e);
                      if ("string" == typeof t) return t;
                  }
                  return eE.hd[e]?.name;
              })(t)),
        { displayName: n, typeName: l, isSubscription: i }
    );
}
var eN = n(34188),
    ey = n(104510),
    eb = n(403581),
    eT = n(253292),
    eI = n(780898),
    eS = n(287727),
    eC = n(665411),
    e_ = n(740523);
function eL(e) {
    let { displayName: t, product: n } = e,
        i = (function (e) {
            if (0 === e.items.length) return null;
            let t = e.items[0];
            return (0, eg.T)(t) ? (0, eA.F_)({ avatarDecoration: { asset: t.asset }, size: 40, canAnimate: !0 }) : null;
        })(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: e_._P });
}
function eR(e) {
    let { displayName: t, nameplateData: n } = e,
        { staticImageUrl: i } = (0, eT.K)(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: e_.M4 });
}
function ek(e) {
    let { displayName: t, product: n } = e,
        i = (function (e) {
            if (0 === e.items.length) return null;
            let t = e.items[0];
            return (0, ej.C3)(t) ? t.thumbnailPreviewSrc : null;
        })(n);
    return null == i ? null : (0, l.jsx)("img", { src: i, alt: t, className: e_._P });
}
function eD(e) {
    let { product: t } = e,
        n = (0, eS.A)(t.skuId);
    return null == n
        ? null
        : (0, l.jsx)("div", {
              className: e_.pI,
              children: (0, l.jsx)("div", { className: e_.ZS, children: (0, l.jsx)(eC.A, { frame: n }) }),
          });
}
function eU(e) {
    let { subscriptionPlanId: t } = e;
    if (null == t) return (0, l.jsx)("div", { className: e_.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    let n = (function (e) {
        if (null == e) return !1;
        let t = eE.hd[e];
        return t?.skuId === eE.pe.GUILD;
    })(t);
    return (0, l.jsx)("div", {
        className: e_.T8,
        children: n
            ? (0, l.jsx)(ey.BoostGemIcon, { size: "custom", width: 20, height: 20 })
            : (0, l.jsx)(eb.NitroWheelIcon, { size: "custom", width: 20, height: 20 }),
    });
}
function eP(e) {
    let { displayName: t, product: n } = e;
    if (null == n) return (0, l.jsx)("div", { className: e_.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    switch (n.type) {
        case ef.R.AVATAR_DECORATION:
            return (0, l.jsx)(eL, { displayName: t, product: n });
        case ef.R.NAMEPLATE:
            let i = (0, eI.EQ)(n);
            return null != i ? (0, l.jsx)(eR, { displayName: t, nameplateData: i }) : null;
        case ef.R.PROFILE_EFFECT:
            return (0, l.jsx)(ek, { displayName: t, product: n });
        case ef.R.PROFILE_FRAME:
            return (0, l.jsx)(eD, { product: n });
        default:
            return (0, l.jsx)("div", { className: e_.T8, children: (0, l.jsx)(eN.ShopIcon, {}) });
    }
}
let eF = function (e) {
    let { displayName: t, isSubscription: n, product: i, subscriptionPlanId: r } = e;
    return n ? (0, l.jsx)(eU, { subscriptionPlanId: r }) : (0, l.jsx)(eP, { displayName: t, product: i });
};
var eO = n(271308);
let eM = i.memo((e) => {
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
        { displayName: h, isSubscription: f } = ep(u ?? null, n);
    if ((null != t && !f && null == u) || null == h) return null;
    let g = (function (e) {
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
        className: s()(eO.k, o),
        children: [
            (0, l.jsx)(eF, { displayName: h, isSubscription: f, product: u ?? null, subscriptionPlanId: n }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/semibold", children: h }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: g }),
                ],
            }),
        ],
    });
});
eM.displayName = "FamilyCenterActivityGiftRow";
var eG = n(664343),
    ew = n(714991),
    eV = n(23339),
    ez = n(97808),
    eB = n(260509),
    eH = n(601360);
let eY = [18, 18, 16, 16, 14, 12, 10],
    eq = function (e) {
        let { guildId: t } = e,
            n = (0, d.bG)([L.A], () => L.A.getGuild(t));
        if (void 0 === n) return null;
        let { name: i } = n,
            r = (0, eB.Iv)(n, 40, !0),
            s = null,
            a = 10;
        return (
            null == n.icon && null != i && (a = eY[(s = (0, eV.oN)(i)).length - 1] ?? eY[eY.length - 1]),
            (0, l.jsx)("div", {
                className: eH.k,
                children: (0, l.jsxs)("div", {
                    style: { fontSize: a },
                    children: [
                        null != s ? (0, l.jsx)("div", { className: eH.X, "aria-hidden": !0, children: s }) : null,
                        null != r ? (0, l.jsx)(ez.eu, { src: r, size: w._3.SIZE_40, "aria-hidden": !0 }) : null,
                    ],
                }),
            })
        );
    };
var eZ = n(85909);
let eK = i.memo((e) => {
    let { guildId: t, className: n, customSubtext: i } = e,
        r = (0, d.bG)([L.A], () => L.A.getGuild(t));
    if (void 0 === r) return null;
    let a = r.features.has(P.GuildFeatures.VERIFIED) || r.features.has(P.GuildFeatures.PARTNERED),
        { name: c } = r;
    return (0, l.jsxs)("div", {
        className: s()(eZ.kL, n),
        children: [
            (0, l.jsx)(eq, { guildId: t }),
            (0, l.jsxs)("div", {
                className: eZ.$z,
                children: [
                    (0, l.jsxs)("div", {
                        className: eZ.wx,
                        children: [
                            a
                                ? (0, l.jsx)(ew.A, {
                                      guild: r,
                                      tooltipPosition: "bottom",
                                      tooltipColor: eG.ST.Colors.PRIMARY,
                                      className: eZ.n2,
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
eK.displayName = "FamilyCenterActivityGuildRow";
var eW = n(748695);
let eX = i.memo((e) => {
    let { skuId: t, subscriptionPlanId: n, total: i, currency: r, className: a } = e,
        { product: d } = (0, ex.A)(t),
        { displayName: c, typeName: o, isSubscription: u } = ep(d ?? null, n);
    if ((null != t && !u && null == d) || null == c) return null;
    let m = (0, et.$g)(i, r);
    return (0, l.jsxs)("div", {
        className: s()(eW.k, a),
        children: [
            (0, l.jsx)(eF, { displayName: c, isSubscription: u, product: d ?? null, subscriptionPlanId: n }),
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(x.E, { variant: "body-md/semibold", children: null != o ? `${c} \u{2022} ${o}` : c }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-subtle", children: m }),
                ],
            }),
        ],
    });
});
eX.displayName = "FamilyCenterActivityPurchaseRow";
var eQ = n(287809),
    eJ = n(283900),
    e$ = n(467719);
let e0 = i.memo((e) => {
    let { userId: t, subText: n, className: i } = e,
        r = (0, d.bG)([eQ.default], () => eQ.default.getUser(t));
    return void 0 === r
        ? null
        : (0, l.jsxs)("div", {
              className: s()(e$.k, i),
              children: [
                  (0, l.jsx)(eJ.H, { user: r, avatarSize: w._3.SIZE_40 }),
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
e0.displayName = "FamilyCenterActivityUserRow";
var e1 = n(475833),
    e3 = n(584144),
    e2 = n(221851);
let e8 = function (e) {
    let { text: t, className: n } = e;
    return (0, l.jsxs)("div", {
        className: s()(n, e3.I),
        children: [
            (0, l.jsx)("img", { className: e3.S, src: "/assets/f47ef22a8aeff32a.svg", alt: "" }),
            (0, l.jsx)(x.E, { className: e2.Ot, variant: "body-sm/medium", color: "text-muted", children: t }),
        ],
    });
};
var e9 = n(683063),
    e5 = n(372777);
let e6 = function (e) {
    let { userId: t, dmsSent: n, callCount: i } = e,
        r = (0, d.bG)([eQ.default], () => eQ.default.getUser(t));
    return void 0 === r
        ? null
        : (0, l.jsx)(e9.u, {
              title: r.username,
              body: (0, er.fq)(n, i),
              asContainer: !0,
              children: (0, l.jsx)("div", {
                  className: e5.k,
                  children: (0, l.jsx)(eJ.H, { user: r, avatarSize: w._3.SIZE_40 }),
              }),
          });
};
var e7 = n(326851);
let e4 = function () {
    let e = (0, d.bG)([L.A], () => L.A.getTopUserActivities()),
        t = (0, d.bG)([L.A], () => L.A.getTopGuildActivities());
    return 0 === e.length && 0 === t.length
        ? null
        : (0, l.jsxs)("div", {
              className: e7.kL,
              children: [
                  e.length > 0 &&
                      (0, l.jsxs)("div", {
                          className: e7.A2,
                          children: [
                              (0, l.jsx)(B.D, {
                                  variant: "body-md/medium",
                                  className: e7.bV,
                                  children: el.intl.string(en.default.BxbvS7),
                              }),
                              (0, l.jsx)("div", {
                                  className: e7.Ce,
                                  children:
                                      1 === e.length
                                          ? (0, l.jsx)(e0, {
                                                userId: e[0].user_id,
                                                subText: (0, er.fq)(e[0].dms_sent, e[0].call_count),
                                                className: e7.q3,
                                            })
                                          : e.map((e) =>
                                                (0, l.jsx)(
                                                    e6,
                                                    { userId: e.user_id, dmsSent: e.dms_sent, callCount: e.call_count },
                                                    e.user_id,
                                                ),
                                            ),
                              }),
                          ],
                      }),
                  t.length > 0 &&
                      (0, l.jsxs)("div", {
                          className: e7.A2,
                          children: [
                              (0, l.jsx)(B.D, {
                                  variant: "body-md/medium",
                                  className: e7.bV,
                                  children: el.intl.string(en.default.Lq9Set),
                              }),
                              1 === t.length
                                  ? (0, l.jsx)(eK, {
                                        guildId: t[0].guild_id,
                                        customSubtext: (0, er.fq)(t[0].messages_sent, t[0].call_count),
                                        className: e7._S,
                                    })
                                  : (0, l.jsx)("div", {
                                        className: e7.Ce,
                                        children: t.map((e) => {
                                            let t = L.A.getGuild(e.guild_id),
                                                n = t?.name ?? "Unknown Server";
                                            return (0, l.jsx)(
                                                e9.u,
                                                {
                                                    title: n,
                                                    body: (0, er.fq)(e.messages_sent, e.call_count) ?? null,
                                                    asContainer: !0,
                                                    children: (0, l.jsx)(eq, { guildId: e?.guild_id }),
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
var te = n(700582),
    tt = n(238304);
function tn() {
    let e = (0, es.y)(el.intl.string(en.default.q3IRal), el.intl.string(en.default.JNLpDZ)),
        t = i.useCallback(() => {
            (0, K.mM)(async () => {
                let { default: e } = await Promise.all([n.e(166894), n.e(10622), n.e(907410)]).then(n.bind(n, 606377));
                return (t) => (0, l.jsx)(e, { ...t });
            });
        }, []);
    return (0, l.jsx)(V.D, {
        className: te.YL,
        onClick: t,
        "aria-label": e,
        children: (0, l.jsx)(W.CircleInformationIcon, {
            size: "custom",
            color: "currentColor",
            className: te.Kk,
            width: 15,
            height: 15,
        }),
    });
}
function tl(e) {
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
        [g, j] = i.useState(4),
        A = i.useCallback(() => {
            (j((e) => e + 4), m(t));
        }, [t, m]);
    Z()(null != f, `No text for action type: ${t}`);
    let v = (t === U.NV.PURCHASES || t === U.NV.GIFTS) && null != o ? f.sectionHeader(o) : f.sectionHeader(c),
        E = i.useCallback(
            (e) => {
                let { row: t } = e,
                    n = a[t];
                if ((0, er.aq)(n)) {
                    let e = J.default.extractTimestamp(n.event_id),
                        t = (0, er.i6)(e, f.timestampFormatter);
                    return (0, l.jsx)(e0, { userId: n.entity_id, subText: t }, n.event_id);
                }
                if ((0, er.Is)(n)) return (0, l.jsx)(eK, { guildId: n.entity_id }, n.event_id);
                if ((0, er.u7)(n)) {
                    let e = L.A.getPurchaseInfo(n.entity_id);
                    return null == e
                        ? null
                        : (0, l.jsx)(
                              eX,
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
                        eM,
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
        p = i.useCallback(
            () =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(x.E, { className: te.bV, variant: "body-md/semibold", children: v }),
                        void 0 !== f.sectionDescription
                            ? (0, l.jsx)(x.E, {
                                  className: te.yV,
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
    let N = a.slice(0, g);
    return (0, l.jsxs)("div", {
        className: te.A2,
        children: [
            p(),
            (0, l.jsx)("div", {
                className: te.o1,
                style: { maxHeight: 65 * N.length },
                children: N.map((e, t) => E({ row: t })),
            }),
            N.length < c
                ? (0, l.jsx)(V.D, {
                      className: s()(te.FQ, { [te.r9]: h }),
                      onClick: A,
                      role: "button",
                      "aria-disabled": h,
                      children: h
                          ? (0, l.jsx)(u.y, { type: u.y.Type.PULSING_ELLIPSIS, className: te.u1 })
                          : (0, l.jsx)(x.E, {
                                className: te.UX,
                                variant: "body-sm/semibold",
                                children: el.intl.format(en.default["7dMmJY"], {
                                    pageSize: Math.max(1, Math.min(c - N.length, 4)),
                                }),
                            }),
                  })
                : null,
        ],
    });
}
function ti() {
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
                  e ? null : (0, l.jsx)(Q.EyeIcon, { size: "xs", color: "currentColor", className: te.Kk }),
                  (0, l.jsx)(x.E, { variant: "body-sm/medium", children: n }),
              ],
          });
}
let tr = i.memo((e) => {
    let { userId: t, subText: n, avatarSize: i = w._3.SIZE_40, hideUserTag: r = !1 } = e,
        s = (0, Y.F7)(t);
    return void 0 === s
        ? null
        : (0, l.jsxs)("div", {
              className: te.iO,
              children: [
                  (0, l.jsx)(eJ.H, { user: s, avatarSize: i }),
                  (0, l.jsxs)("div", {
                      className: te.TK,
                      children: [
                          (0, l.jsx)(e1.A, { user: s, hideUserTag: r }),
                          void 0 !== n
                              ? (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: n })
                              : null,
                      ],
                  }),
              ],
          });
});
function ts() {
    let e = (0, M.GR)(),
        t = (0, d.bG)([L.A], () => L.A.getSelectedTeenId()),
        { selectTeenUser: n } = (0, H.A)({}),
        r = e.map((e) => ({ label: e.id, value: e.id })),
        s = i.useCallback((e) => (0, l.jsx)(tr, { userId: e.value, avatarSize: w._3.SIZE_24 }), []);
    return (0, l.jsx)(G.Pw, {
        className: te.Lt,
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
function ta() {
    let e = (0, ec.k)(),
        t = (0, k.A)(),
        n = (0, M.vx)(),
        i = (0, er.cV)(!!t),
        r = (0, M.v4)(i);
    return null === e ? null : t && 1 !== n.length ? (0, l.jsx)(ts, {}) : (0, l.jsx)(tr, { userId: e, subText: r });
}
tr.displayName = "FamilyCenterActivityCardAccountRow";
let td = function () {
    let e = (0, er.Mo)(),
        t = (0, d.bG)([L.A], () => Object.values(U.NV).some((e) => L.A.getTotalForDisplayType(e) > 0)),
        n = (0, er.jp)(),
        i = (0, M.v4)(n);
    return (0, l.jsxs)("div", {
        className: te.kL,
        children: [
            (0, l.jsxs)("div", { className: te.vF, children: [(0, l.jsx)(ti, {}), (0, l.jsx)(tn, {})] }),
            (0, l.jsxs)("div", {
                className: tt.a,
                children: [
                    (0, l.jsx)("div", { className: te.wx, children: (0, l.jsx)(ta, {}) }),
                    (0, l.jsxs)(o.B, {
                        gap: 32,
                        padding: 32,
                        fullWidth: !1,
                        children: [
                            (0, l.jsx)("div", {
                                className: te.O2,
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
                                className: te.RJ,
                                children: [
                                    (0, l.jsx)(e4, {}),
                                    t
                                        ? e.map((e) => {
                                              let [t] = e;
                                              return (0, l.jsx)(tl, { displayType: t }, `${t}-list`);
                                          })
                                        : (0, l.jsx)(e8, { className: te.RL, text: i ?? "" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
};
var tc = n(373554);
function to() {
    let e = (0, M.vx)(),
        t = (0, Y.y3)(),
        { selectTeenUser: n } = (0, H.A)({}),
        r = e.map((e) => ({ label: e, value: e })),
        a = i.useCallback((e) => (0, l.jsx)(tr, { userId: e.value, avatarSize: w._3.SIZE_24, hideUserTag: !0 }), []);
    return 0 === e.length
        ? null
        : (0, l.jsx)("div", {
              className: s()(tc.Gq, { [tc.wS]: e.length > 1 }),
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
                      : (0, l.jsx)(tr, { userId: e[0], avatarSize: w._3.SIZE_24, hideUserTag: !0 }),
          });
}
function tu() {
    let { selectedTab: e, handleTabChange: t } = O(),
        n = i.useCallback(() => {
            t(U.u9.ACTIVITY);
        }, [t]);
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsxs)(V.D, {
                className: tc.Gv,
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
                        className: tc.gn,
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
                    (0, l.jsx)(to, {}),
                ],
            }),
        ],
    });
}
var tm = n(300538);
function tx(e) {
    let { children: t } = e,
        n = (0, ec.k)() ?? void 0,
        { handleTabChange: i } = O(),
        r = (0, tm.A)(n, () => {
            (i(U.u9.ACTIVITY), _.Ay.showTeenSettingsLoadErrorToast());
        });
    return null == n || r ? t : (0, l.jsx)(o.B, { align: "center", children: (0, l.jsx)(u.y, {}) });
}
var th = n(404778),
    tf = n(110057);
let tg = function (e) {
    let { children: t, title: n, description: i } = e;
    return (0, l.jsxs)("div", {
        className: tf.L1,
        children: [
            (null != n || null != i) &&
                (0, l.jsxs)("div", {
                    className: tf.Km,
                    children: [
                        null != n &&
                            (0, l.jsx)(B.D, { variant: "heading-lg/semibold", color: "text-strong", children: n }),
                        null != i && (0, l.jsx)(x.E, { variant: "body-sm/normal", color: "text-default", children: i }),
                    ],
                }),
            (0, l.jsx)("div", { className: tf.Yq, children: t }),
            (0, l.jsx)(th.c, { className: tf.yj }),
        ],
    });
};
var tj = n(280668);
function tA(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: tj.y, children: t });
}
var tv = n(389462),
    tE = n(464946),
    tp = n(750994),
    tN = n(620432),
    ty = n(171316);
function tb() {
    let e = (0, ty.KK)(),
        t = (0, ec.k)() ?? void 0,
        n = (0, ty.NZ)();
    return (0, l.jsx)(tE.h, {
        children: (0, l.jsx)(tp.Ay, {
            title: n ? el.intl.string(el.t.PMsfcH) : el.intl.string(el.t.RAQUSN),
            note: n ? el.intl.string(el.t.XXGmuB) : el.intl.string(el.t.wbYDfT),
            value: !e,
            onChange: function (e) {
                (0, tN._)(tv.yr.updateControlledSetting(t, !e));
            },
        }),
    });
}
var tT = n(478835),
    tI = n(171576),
    tS = n(953298),
    tC = n(975571);
function t_() {
    let e = (0, ec.k)() ?? void 0,
        t = (0, ty.KK)(),
        n = tv.ES.useControlledSetting(e);
    return (0, l.jsx)(tE.h, {
        children: (0, l.jsx)(tp.Ay, {
            title: el.intl.string(el.t["3o2ojh"]),
            value: !t && !n,
            onChange: (t) => {
                !t && (0, tS.w)()
                    ? tT.A.showAgeVerificationGetStartedModal({ entryPoint: tI.q1.MESSAGE_REQUESTS_SETTINGS })
                    : (0, tN._)(tv.ES.updateControlledSetting(e, !t));
            },
            disabled: t,
            note: el.intl.format(el.t.IoztJ0, { helpdeskArticle: tC.A.getArticleURL(P.MVz.MESSAGE_REQUESTS) }),
        }),
    });
}
var tL = n(665260),
    tR = n(115063);
function tk() {
    let e = (0, ec.k)() ?? void 0,
        t = tv.up.useControlledSetting(e),
        n = i.useMemo(() => (0, tR.Lx)(t), [t]);
    return null == e
        ? null
        : (0, l.jsxs)(tA, {
              children: [
                  (0, l.jsx)(tE.h, {
                      children: (0, l.jsx)(tp.Ay, {
                          title: el.intl.string(el.t["7x9dyE"]),
                          value: n.all,
                          onChange: (t) =>
                              (0, tN._)(tv.up.updateControlledSetting(e, t ? 14 : 14 & ~P.dzt.NO_RELATION)),
                      }),
                  }),
                  (0, l.jsx)(tE.h, {
                      children: (0, l.jsx)(tp.Ay, {
                          title: el.intl.string(el.t.NfeuZ3),
                          value: n.all || n.mutualFriends,
                          onChange: (n) =>
                              (0, tN._)(
                                  tv.up.updateControlledSetting(
                                      e,
                                      n
                                          ? tL.UI(t, P.dzt.MUTUAL_FRIENDS)
                                          : tL.iE(t, P.dzt.MUTUAL_FRIENDS, P.dzt.NO_RELATION),
                                  ),
                              ),
                      }),
                  }),
                  (0, l.jsx)(tE.h, {
                      children: (0, l.jsx)(tp.Ay, {
                          title: el.intl.string(el.t.qsMfsH),
                          value: n.all || n.mutualGuilds,
                          onChange: (n) =>
                              (0, tN._)(
                                  tv.up.updateControlledSetting(
                                      e,
                                      n
                                          ? tL.UI(t, P.dzt.MUTUAL_GUILDS)
                                          : tL.iE(t, P.dzt.MUTUAL_GUILDS, P.dzt.NO_RELATION),
                                  ),
                              ),
                      }),
                  }),
              ],
          });
}
var tD = n(444802),
    tU = n(875162),
    tP = n(873298),
    tF = n(389737),
    tO = n(523009),
    tM = n(704724);
function tG() {
    let e = (0, ec.k)(),
        t = (0, ty.xs)(),
        n = [
            { value: tP.TO.BLUR, label: el.intl.string(el.t.S49Uad) },
            { value: tP.TO.BLOCK, label: el.intl.string(el.t["D/157Y"]) },
        ];
    if (null == t || null == e) return null;
    function i(t) {
        null != e && (0, tM.Jz)(e, t);
    }
    let { explicitContentFriendDm: r, explicitContentNonFriendDm: s } = t;
    return (0, l.jsxs)(tF.E, {
        description: el.intl.string(el.t.Wnojv1),
        children: [
            (0, l.jsx)(tO.A, {
                title: el.intl.string(el.t["+uI23H"]),
                value: r,
                onChange: (e) => i({ explicitContentFriendDm: e }),
                options: n,
            }),
            (0, l.jsx)(tO.A, {
                title: el.intl.string(el.t["Yh+HX1"]),
                value: s,
                onChange: (e) => i({ explicitContentNonFriendDm: e }),
                options: n,
            }),
        ],
    });
}
function tw() {
    let e = (0, ec.k)(),
        t = (0, ty.gr)();
    if (null == t || null == e) return null;
    let { goreContentFriendDm: n, goreContentNonFriendDm: i } = t;
    function r(t) {
        null != e && (0, tM.qY)(e, t);
    }
    let s = [
        { value: tP.TO.BLUR, label: el.intl.string(el.t.S49Uad) },
        { value: tP.TO.BLOCK, label: el.intl.string(el.t["D/157Y"]) },
    ];
    return (0, l.jsxs)(tF.E, {
        description: el.intl.string(el.t.XgH9eh),
        children: [
            (0, l.jsx)(tO.A, {
                title: el.intl.string(el.t["+uI23H"]),
                value: n,
                onChange: (e) => r({ goreContentFriendDm: e }),
                options: s,
            }),
            (0, l.jsx)(tO.A, {
                title: el.intl.string(el.t["Yh+HX1"]),
                value: i,
                onChange: (e) => r({ goreContentNonFriendDm: e }),
                options: s,
            }),
        ],
    });
}
var tV = n(309318);
function tz() {
    let e = (0, tD.WX)(),
        t = [
            {
                id: "explicit-media-redaction",
                title: el.intl.string(el.t.GYpoAq),
                component: () => (0, l.jsx)(tG, {}),
                orientation: "vertical",
            },
            {
                id: "gore-media-redaction",
                title: el.intl.string(el.t["16/3Bi"]),
                component: () => (0, l.jsx)(tw, {}),
                orientation: "vertical",
            },
        ];
    return (0, l.jsxs)(tE.h, {
        children: [
            (0, l.jsx)(tE._, {
                header: el.intl.string(el.t["Hj/But"]),
                description: el.intl.format(el.t["H/Icz+"], { learnMoreLink: tC.A.getArticleURL(e) }),
            }),
            (0, l.jsx)(tU.A, { tabs: t, orientation: "vertical", tabsClassName: tV.v }),
        ],
    });
}
let tB = function () {
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsx)(tu, {}),
            (0, l.jsx)(tx, {
                children: (0, l.jsxs)("div", {
                    children: [
                        (0, l.jsx)(tg, { title: el.intl.string(el.t.xVRG4P), children: (0, l.jsx)(tz, {}) }),
                        (0, l.jsx)(tg, {
                            title: el.intl.string(el.t["y62Z/d"]),
                            children: (0, l.jsxs)(tA, { children: [(0, l.jsx)(tb, {}), (0, l.jsx)(t_, {})] }),
                        }),
                        (0, l.jsx)(tg, { title: el.intl.string(el.t["1Qn8iV"]), children: (0, l.jsx)(tk, {}) }),
                    ],
                }),
            }),
        ],
    });
};
function tH() {
    let { hasConsented: e, updateConsent: t } = (0, ty.lH)(P.YAq.PERSONALIZATION);
    return (0, l.jsx)(tE.h, {
        children: (0, l.jsx)(tp.Ay, {
            title: el.intl.string(en.default.XMPqUx),
            note: el.intl.format(en.default.Imp6Ns, {
                helpdeskArticle: tC.A.getArticleURL(P.MVz.DATA_USED_FOR_RECOMMENDED),
            }),
            value: e,
            onChange: t,
        }),
    });
}
function tY() {
    let e = (0, ec.k)() ?? void 0,
        t = tv.yH.useControlledSetting(e),
        n = tv.kf.useControlledSetting(e);
    return null == e
        ? null
        : (0, l.jsx)(tE.h, {
              children: (0, l.jsx)(tp.Ay, {
                  title: el.intl.string(el.t.CyLYKZ),
                  note: el.intl.format(en.default["6mK5Pz"], {
                      helpdeskArticle: tC.A.getArticleURL(P.MVz.QUESTS_PRIVACY_CONTROLS),
                  }),
                  value: !t,
                  onChange: (t) => (0, tN._)(tv.yH.updateControlledSetting(e, !t)),
                  disabled: n,
              }),
          });
}
function tq() {
    let e = (0, ec.k)() ?? void 0,
        t = tv.kf.useControlledSetting(e);
    return (0, l.jsx)(tE.h, {
        children: (0, l.jsx)(tp.Ay, {
            title: el.intl.string(en.default.ZhaNu8),
            note: el.intl.format(en.default.cnCK6b, {
                helpdeskArticle: tC.A.getArticleURL(P.MVz.QUESTS_PRIVACY_CONTROLS),
            }),
            value: !t,
            onChange: (t) => (0, tN._)(tv.kf.updateControlledSetting(e, !t)),
        }),
    });
}
function tZ() {
    let { hasConsented: e, updateConsent: t } = (0, ty.lH)(P.YAq.USAGE_STATISTICS);
    return (0, l.jsx)(tE.h, {
        children: (0, l.jsx)(tp.Ay, {
            title: el.intl.string(en.default.HjstRR),
            note: el.intl.format(en.default.Z5yJZy, {
                helpdeskArticle: tC.A.getArticleURL(P.MVz.DATA_PRIVACY_CONTROLS),
            }),
            value: e,
            onChange: t,
        }),
    });
}
let tK = function () {
    return (0, l.jsxs)(o.B, {
        gap: 32,
        children: [
            (0, l.jsx)(tu, {}),
            (0, l.jsx)(tx, {
                children: (0, l.jsx)("div", {
                    children: (0, l.jsxs)(tg, {
                        title: el.intl.string(el.t.SRZyHg),
                        children: [(0, l.jsx)(tZ, {}), (0, l.jsx)(tq, {}), (0, l.jsx)(tY, {}), (0, l.jsx)(tH, {})],
                    }),
                }),
            }),
        ],
    });
};
var tW = n(582394),
    tX = n(141006),
    tQ = n(888292);
function tJ() {
    let { enabled: e } = tQ.A.useConfig({ location: "family_center_age_gate" }),
        t = (0, k.A)(),
        n = (0, R.A)();
    return e && t && !n;
}
var t$ = n(855986),
    t0 = n(173936),
    t1 = n(964486),
    t3 = n(957565),
    t2 = n(765548),
    t8 = n(647219);
function t9() {
    return (0, M.xr)() ? null : (0, l.jsx)(t5, {});
}
function t5() {
    let e,
        t = i.useCallback(() => {
            (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
        }, []),
        { getLinkCode: r } = (0, H.A)(),
        s = (0, M.VE)(),
        a = (0, t$.bG)([L.A], () => L.A.getLinkCodeExpiresAt());
    ((0, t1.Ay)(() => {
        r();
    }),
        (e = (0, t2.A)(r)),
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
                    n.e(562255),
                    n.e(776915),
                    n.e(595429),
                    n.e(370432),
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
                (0, t3.C)(s, () => (0, X.P0)({ text: el.intl.string(el.t["L/PwZf"]), variant: "success" })));
        }, [s]);
    return (0, l.jsxs)("div", {
        className: t8.U,
        children: [
            (0, l.jsx)(h.$, {
                icon: tX.QrCodeIcon,
                variant: "primary",
                text: el.intl.string(en.default["m/3urB"]),
                onClick: d,
            }),
            (0, l.jsx)(h.$, {
                icon: t0.LinkIcon,
                variant: "secondary",
                text: el.intl.string(el.t.WqhZss),
                disabled: null == s,
                onClick: c,
            }),
        ],
    });
}
var t6 = n(769062);
function t7() {
    let e = (0, M.Li)(),
        t = (0, k.A)(),
        { handleTabChange: n } = O();
    return (0, M.xr)() || (t && e)
        ? null
        : (0, l.jsx)("div", {
              className: t6.x6,
              children: t
                  ? (0, l.jsx)(h.$, {
                        variant: "primary",
                        text: el.intl.string(el.t.LhlgY9),
                        onClick: () => n(U.u9.REQUESTS),
                    })
                  : (0, l.jsx)(t9, {}),
          });
}
let t4 = function () {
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
        className: s()(t6.kL, tt.a),
        children: [
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)("div", {
                        children: (0, l.jsxs)("div", {
                            className: t6.TK,
                            children: [
                                (0, l.jsx)(B.D, {
                                    variant: "heading-xl/medium",
                                    children: (0, l.jsx)(eo.F, { children: t }),
                                }),
                                (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                            ],
                        }),
                    }),
                    (0, l.jsx)(t7, {}),
                ],
            }),
            (0, l.jsx)("div", {
                className: t6.F0,
                children: (0, l.jsx)("img", {
                    src: e ? "/assets/bc9100f5e54f39a8.svg" : "/assets/12ee06c12c73e78e.svg",
                    alt: el.intl.string(en.default.ffg6xd),
                }),
            }),
        ],
    });
};
var ne = n(299628),
    nt = n(324149);
let nn = function (e) {
    let { icon: t, iconClassName: n, header: i, description: r } = e;
    return (0, l.jsxs)("div", {
        className: s()(nt.kL, tt.a),
        children: [
            (0, l.jsx)("div", {
                className: nt.n1,
                children: (0, l.jsx)(t, {
                    className: s()(nt.Kk, n),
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
                        className: nt.wx,
                        children: (0, l.jsx)(eo.F, { children: i }),
                    }),
                    (0, l.jsx)(x.E, { variant: "body-sm/medium", color: "text-muted", children: r }),
                ],
            }),
        ],
    });
};
var nl = n(738188),
    ni = n(825484),
    nr = n(581694),
    ns = n(33666),
    na = n(852047);
function nd() {
    tT.A.showAgeVerificationGetStartedModal({ entryPoint: tI.q1.FAMILY_CENTER_CONNECTION });
}
function nc(e) {
    var t;
    let { fullWidth: n = !1, showDisconnect: r = !1 } = e,
        { title: s, description: a } =
            ((t = "teen" === (0, ns.A)()),
            {
                title: el.intl.string(en.default["0XMcJf"]),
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
        className: `${tt.a} ${na.k} ${n ? na.I : ""}`,
        children: [
            (0, l.jsxs)(o.B, {
                direction: "vertical",
                align: "center",
                gap: 16,
                children: [
                    (0, l.jsx)(nl.WarningIcon, { size: "lg", color: c.A.colors.ICON_FEEDBACK_WARNING }),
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
            (0, l.jsxs)(ni.e, {
                justify: "center",
                children: [
                    r &&
                        (0, l.jsx)(h.$, {
                            variant: "secondary",
                            text: el.intl.string(en.default["c5L+sl"]),
                            onClick: u,
                        }),
                    (0, l.jsx)(h.$, { variant: "primary", text: el.intl.string(nr.default["cI+bc/"]), onClick: nd }),
                ],
            }),
        ],
    });
}
var no = n(683071);
function nu() {
    tT.A.showAgeVerificationGetStartedModal({ entryPoint: tI.q1.FAMILY_CENTER_CONNECTION });
}
function nm() {
    let e = "teen" === (0, ns.A)();
    if ((0, R.A)()) return null;
    let {
        title: t,
        message: n,
        actionText: i,
    } = {
        title: el.intl.string(e ? en.default.asr1ST : en.default.bFUXIH),
        message: e
            ? el.intl.format(en.default.aN87O7, { handleOnConfirmAgeHook: nu })
            : el.intl.string(en.default.Gf6Bxb),
        actionText: e ? null : el.intl.string(nr.default["cI+bc/"]),
    };
    return (0, l.jsx)(no.w, {
        type: "info",
        title: t,
        message: n,
        action: null != i ? { text: i, onClick: nu } : void 0,
        role: "none",
    });
}
var nx = n(28863),
    nh = n(987197),
    nf = n(822585);
function ng() {
    (0, el.useSyncMessages)(en.messagesLoader);
    let e = (0, nh.f)(),
        t = (0, nf.L)()?.daysRemaining ?? null;
    if (!e || null == t || t < 0) return null;
    function n(e, t) {
        return (0, l.jsx)(
            nx.Anchor,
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
        children: (0, l.jsx)(no.w, {
            type: "warning",
            message:
                0 === t
                    ? el.intl.format(en.default.S5kmfO, { learnMoreHook: n })
                    : el.intl.format(en.default["5jm+T3"], { count: t, learnMoreHook: n }),
            role: "none",
        }),
    });
}
var nj = n(847374),
    nA = n(143133),
    nv = n(922529),
    nE = n(780964),
    np = n(830543),
    nN = n(766075),
    ny = n(219893),
    nb = n(465323),
    nT = n(361157);
function nI(e, t, n) {
    let l = e % 10 ** n == 0;
    return (0, et.$g)(e, t, l ? { maximumFractionDigits: 0 } : void 0);
}
function nS(e) {
    let t = (0, t$.bG)([L.A], () => L.A.getMonthlyPurchases());
    return (function (e, t) {
        if (null == e) return { kind: "off" };
        let n = e.currency,
            l = nb.yR[e.currency] ?? 2,
            i = (0, et.CE)(nI(e.amount, n, l), eE.WT.MONTH, 1);
        if (0 === e.amount) return { kind: "blocked", monthlyText: i };
        if (t >= e.amount) return { kind: "spent", monthlyText: i };
        let r = 10 * 10 ** l,
            s = e.amount - t;
        return s <= r
            ? {
                  kind: "close-to-limit",
                  monthlyText: i,
                  remainingText: el.intl.formatToPlainString(en.default["+Q+bU1"], { amount: nI(s, n, l) }),
              }
            : { kind: "on", monthlyText: i };
    })(e, t?.total_amount ?? 0);
}
let nC = (0, n(945810).mj)({
    kind: "user",
    name: "2026-12-family-center-subscription-parental-consent",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function n_() {
    let { enabled: e } = nC.useConfig({ location: "family_center_spending_limit" });
    return e;
}
var nL = n(534654),
    nR = n(327919),
    nk = n(165862),
    nD = n(477782),
    nU = n(943255),
    nP = n(265872),
    nF = n(408278),
    nO = n(365199),
    nM = n(143129),
    nG = n(95396),
    nw = n(585634);
function nV(e) {
    let { closePopout: t, onEdit: n, onDelete: i } = e;
    return (0, l.jsxs)(nk.W, {
        "data-menu-migrated": !0,
        "aria-label": el.intl.string(el.t["UKOtz+"]),
        navId: "schedule-actions",
        onClose: t,
        onSelect: t,
        children: [
            (0, l.jsx)(nD.Dr, { id: "edit", label: el.intl.string(en.default.b3DPqg), action: n }),
            (0, l.jsx)(nD.Dr, { id: "delete", label: el.intl.string(en.default.d8pizZ), color: "danger", action: i }),
        ],
    });
}
function nz(e) {
    let { rule: t, teenId: r, readOnly: s = !1 } = e,
        a = i.useRef(null),
        d = t?.enabled ?? !0,
        c = (0, ny.li)(t),
        u = (0, ny.n1)(t.days);
    function m() {
        (0, K.mM)(async () => {
            let { default: e } = await Promise.all([n.e(58008), n.e(777848), n.e(386135)]).then(n.bind(n, 362890));
            return (n) => (0, l.jsx)(e, { ...n, teenId: r, rule: t });
        });
    }
    async function h() {
        try {
            await (0, nG.CS)(r, t.ruleId);
        } catch {
            (0, X.P0)({ text: el.intl.string(en.default.Wu8BK2), variant: "critical" });
        }
    }
    return (0, l.jsxs)(o.B, {
        direction: "horizontal",
        align: "center",
        gap: 12,
        children: [
            (0, l.jsx)("div", { className: nw.X, children: (0, l.jsx)(nU.ThemeDarkIcon, { size: "md" }) }),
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
                        (0, l.jsx)(nP.Y, {
                            targetElementRef: a,
                            renderPopout: (e) => (0, l.jsx)(nV, { ...e, onEdit: m, onDelete: h }),
                            position: "bottom",
                            align: "right",
                            animation: nP.Y.Animation.NONE,
                            children: (e) => {
                                let { onClick: t } = e;
                                return (0, l.jsx)(nF.K, {
                                    buttonRef: a,
                                    size: "sm",
                                    icon: nO.MoreHorizontalIcon,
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
                        className: nw.m,
                        children: (0, l.jsx)(nM.d, {
                            checked: d,
                            label: el.intl.string(en.default["30Owsd"]),
                            hideLabel: !0,
                            onChange: async function () {
                                try {
                                    await (0, nG.Um)(r, t.ruleId, { enabled: !d });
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
var nB = n(314116),
    nH = n(12350);
function nY(e) {
    let { teenId: t } = e,
        n = tv.Bx.useControlledSetting(t),
        i = (0, Y.y3)();
    if (null == n) return null;
    function r(e) {
        (0, tN._)(tv.Bx.updateControlledSetting(t, e));
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(nv.A, { className: nH.yF }),
            (0, l.jsx)(o.B, {
                padding: { top: 12, bottom: 12 },
                children: (0, l.jsx)(nM.d, {
                    label: el.intl.string(en.default.bUeYRf),
                    description: el.intl.string(en.default["v4z/im"]),
                    checked: n,
                    onChange: function (e) {
                        e
                            ? (0, nB.A)({
                                  title: el.intl.string(en.default.fBqerK),
                                  subtitle: el.intl.format(en.default.jnSZTM, { teenName: eh.Ay.getName(i) ?? "" }),
                                  confirmText: el.intl.string(en.default.SjzvrV),
                                  cancelText: el.intl.string(en.default["DEz1/V"]),
                                  variant: "primary",
                                  onConfirm: () => r(!0),
                              })
                            : r(!1);
                    },
                }),
            }),
        ],
    });
}
function nq() {
    let e = (0, t$.bG)([L.A], () => L.A.getSubscriptionPurchasesAllowed());
    return null == e
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(nv.A, { className: nH.yF }),
                  (0, l.jsx)(o.B, {
                      padding: { top: 12, bottom: 12 },
                      children: (0, l.jsx)(nM.d, {
                          label: el.intl.string(en.default.bUeYRf),
                          description: el.intl.string(en.default["v4z/im"]),
                          checked: e,
                          disabled: !0,
                          onChange: () => {},
                      }),
                  }),
              ],
          });
}
var nZ = n(290782);
function nK(e) {
    let { title: t, description: n, subtitle: i, buttonText: r, onButtonPress: s, readOnly: a = !1 } = e;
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
                    null != i && (0, l.jsx)(x.E, { variant: "body-sm/normal", color: "text-subtle", children: i }),
                ],
            }),
            (0, l.jsx)("div", {
                className: a ? nH.nh : void 0,
                children: (0, l.jsx)(h.$, { text: r, onClick: s, variant: "secondary", size: "sm", disabled: a }),
            }),
        ],
    });
}
function nW(e, t, i, r) {
    return (0, l.jsx)(nK, {
        title: el.intl.string(en.default.gMeekL),
        description: i ? el.intl.string(en.default.SOZoha) : void 0,
        subtitle:
            null != t
                ? (function (e, t) {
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
                              return t
                                  ? (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            e.monthlyText,
                                            " \xb7 ",
                                            (0, l.jsx)(x.E, {
                                                variant: "body-sm/normal",
                                                color: "text-feedback-critical",
                                                tag: "span",
                                                children: el.intl.string(en.default["04rD6m"]),
                                            }),
                                        ],
                                    })
                                  : (0, l.jsx)(x.E, {
                                        variant: "body-sm/normal",
                                        color: "text-feedback-critical",
                                        tag: "span",
                                        children: el.intl.string(en.default.FUu2b0),
                                    });
                      }
                  })(t, i)
                : void 0,
        buttonText: el.intl.string(el.t.bt75uw),
        onButtonPress: () => {
            (0, K.mM)(async () => {
                let { default: t } = await Promise.all([n.e(781173), n.e(760064)]).then(n.bind(n, 270915));
                return (n) => (0, l.jsx)(t, { ...n, teenId: e });
            });
        },
        readOnly: r,
    });
}
function nX(e) {
    let { teenId: t } = e,
        n = (0, t$.bG)(
            [L.A],
            () => {
                let e = L.A.getSpendingLimit();
                return e?.amount == null ? null : { amount: e.amount, currency: e.currency };
            },
            void 0,
            nT.Ky,
        ),
        l = n_();
    return nW(t, nS(n), l, !0);
}
function nQ(e) {
    let { teenId: t } = e,
        n = tv.fD.useControlledSetting(t),
        l = n_(),
        i = nS(n),
        r = (0, Y.Vt)(t);
    return nW(t, r ? i : null, l);
}
function nJ(e) {
    let { teenId: t, readOnly: r = !1 } = e,
        s = (0, Y.y3)(),
        a = s?.restrictedSchedule?.rules ?? [],
        d = (0, ny.I2)(a),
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
        ? (0, l.jsx)(nK, {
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
                      className: nH.dV,
                      onClick: () => u((e) => !e),
                      "aria-expanded": c,
                      children: [
                          (0, l.jsx)("div", {
                              className: nH.WB,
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
                              className: nH.pt,
                              children: (0, l.jsx)(nj.ChevronSmallDownIcon, {
                                  size: "sm",
                                  color: "currentColor",
                                  className: `${nH.ai} ${c ? nH.hg : ""}`,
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
                                  children: d.map((e) => (0, l.jsx)(nz, { rule: e, teenId: t, readOnly: r }, e.ruleId)),
                              }),
                              (0, l.jsx)("div", {
                                  className: r ? nH.nh : void 0,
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
function n$() {
    let e = (0, M.vx)(),
        t = (0, Y.y3)();
    function n() {
        (0, nN.openUserSettings)(nE.X.MESSAGING_PERMISSIONS_PANEL);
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
                                    openSettingsHook: (e, t) => (0, l.jsx)(nx.Anchor, { onClick: n, children: e }, t),
                                }),
                            }),
                        ],
                    }),
                    (0, l.jsx)(h.$, {
                        text: el.intl.formatToPlainString(en.default.ggcjPR, { count: e.length }),
                        onClick: function () {
                            (0, nR.A)(e, np.default, () =>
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
                        (0, l.jsx)(nv.A, { className: nH.yF }),
                        (0, l.jsx)(nX, { teenId: t.id }),
                        (0, l.jsx)(nq, {}),
                        (0, l.jsx)(nv.A, { className: nH.yF }),
                        (0, l.jsx)(nJ, { teenId: t.id, readOnly: !0 }),
                    ],
                }),
        ],
    });
}
function n0() {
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
                (0, l.jsx)(nK, {
                    title: el.intl.string((0, nA.dU)(el.t["+o1pDZ"], nZ.default.SYkgOv)),
                    buttonText: el.intl.string(el.t.bt75uw),
                    onButtonPress: () => {
                        n(U.u9.CONTENT_AND_SOCIAL);
                    },
                }),
                (0, l.jsx)(nv.A, { className: nH.yF }),
                (0, l.jsx)(nK, {
                    title: el.intl.string((0, nA.dU)(el.t.OAuOHD, nZ.default.y1q1RR)),
                    buttonText: el.intl.string(el.t.bt75uw),
                    onButtonPress: () => {
                        n(U.u9.DATA_AND_PRIVACY);
                    },
                }),
                e?.id != null &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(nv.A, { className: nH.yF }),
                            (0, l.jsx)(nQ, { teenId: e.id }),
                            (0, l.jsx)(nY, { teenId: e.id }),
                            (0, l.jsx)(nv.A, { className: nH.yF }),
                            (0, l.jsx)(nJ, { teenId: e.id }),
                        ],
                    }),
            ],
        })
    );
}
function n1() {
    let e = (0, nL.A)();
    return 0 === (0, M.vx)().length
        ? null
        : (0, l.jsx)("div", { className: nH.kL, children: e ? (0, l.jsx)(n$, {}) : (0, l.jsx)(n0, {}) });
}
var n3 = n(768775);
let n2 = function () {
    let e = (0, M.vx)().length > 0,
        t = tJ(),
        n = (0, d.bG)([eQ.default], () => eQ.default.getCurrentUser()),
        i = (0, es.y)(el.intl.string(en.default["5RZ8Tq"]), el.intl.string(en.default.bmhCnL)),
        r = (0, es.y)(el.intl.string(en.default.XKnFFq), el.intl.string(en.default["68zfxD"])),
        s = (0, es.y)(el.intl.string(en.default["Rm/6a0"]), el.intl.string(en.default["1xPTwE"]));
    return void 0 === n
        ? null
        : t
          ? (0, l.jsx)("div", {
                className: n3.mn,
                "data-locked-parent": !0,
                children: (0, l.jsx)(nc, { showDisconnect: !0 }),
            })
          : (0, l.jsxs)("div", {
                className: n3.kL,
                children: [
                    (0, l.jsx)(ng, {}),
                    e
                        ? null
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(nm, {}),
                                  (0, l.jsx)("div", { className: n3.vK, children: (0, l.jsx)(t4, {}) }),
                                  (0, l.jsxs)("div", {
                                      className: n3.yk,
                                      children: [
                                          (0, l.jsx)(nn, {
                                              icon: tW.ChatCheckIcon,
                                              header: el.intl.string(en.default["001l3m"]),
                                              description: i,
                                          }),
                                          (0, l.jsx)(nn, {
                                              icon: Q.EyeIcon,
                                              header: el.intl.string(en.default.yipAeP),
                                              description: r,
                                          }),
                                          (0, l.jsx)(nn, {
                                              icon: tX.QrCodeIcon,
                                              header: el.intl.string(en.default.hhOuMe),
                                              description: s,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                    e ? (0, l.jsx)(td, {}) : (0, l.jsx)(ne.A, { showSectionDescriptions: !0 }),
                    (0, l.jsx)(n1, {}),
                ],
            });
};
n(801541);
var n8 = n(889137),
    n9 = n(837381),
    n5 = n(62617);
function n6(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: s, width: a, height: d, className: c, style: o } = e,
        u = i.useMemo(
            () => (0, n5.H)({ width: a, height: d, intrinsicWidth: 288, intrinsicHeight: 192, style: o }),
            [a, d, o],
        );
    return (0, l.jsx)("img", {
        style: u,
        src: "https://cdn.discordapp.com/assets/content/bb4093f4ae937ad09bc359b162988c3cbb7d49d924073fee7d66a763e738fc67.svg",
        className: (0, n5.Z)(c),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: s ?? "img",
    });
}
var n7 = n(475825),
    n4 = n(260762),
    le = n(485947),
    lt = n(426190),
    ln = n(789645),
    ll = n(866665),
    li = n(883005);
function lr(e) {
    let { icon: t, tooltip: n, onClick: i, className: r } = e;
    return (0, l.jsx)(ll.m, {
        text: n,
        children: (0, l.jsx)(V.D, {
            "aria-label": n,
            onClick: function (e) {
                (e.preventDefault(), e.stopPropagation(), i(e));
            },
            className: s()(li.hP, r),
            children: (0, l.jsx)(t, { className: li.Kk, color: "currentColor" }),
        }),
    });
}
var ls = n(854627),
    la = n(253400),
    ld = n(218750);
let lc = la.Ay.getEnableHardwareAcceleration() ? ez.Js : ez.eu;
function lo(e) {
    let { otherUser: t, status: n } = e,
        i = (0, M.XC)(t.id, n),
        {
            avatarSrc: r,
            avatarDecorationSrc: s,
            eventHandlers: a,
        } = (0, ls.A)({ userId: t.id, size: w._3.SIZE_40, animateOnHover: !0 });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", {
                ...a,
                children: (0, l.jsx)(lc, {
                    className: ld.my,
                    src: r,
                    avatarDecoration: s,
                    size: w._3.SIZE_40,
                    "aria-label": t.username,
                }),
            }),
            (0, l.jsxs)("div", {
                className: ld.yt,
                children: [
                    (0, l.jsx)("div", { className: ld.Vx, children: (0, l.jsx)(e1.A, { user: t }) }),
                    (0, l.jsx)(x.E, { color: "text-muted", variant: "body-xs/normal", children: i }),
                ],
            }),
        ],
    });
}
var lu = n(856087);
function lm(e) {
    let { user: t } = e,
        r = (0, d.bG)([eQ.default], () => eQ.default.getCurrentUser()),
        s = i.useCallback(() => {
            (Z()(void 0 !== r, "User must be logged in to accept a link request"),
                (0, K.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(321855), n.e(943139)]).then(n.bind(n, 179950));
                    return (n) => (0, l.jsx)(e, { ...n, currentUser: r, otherUser: t });
                }));
        }, [r, t]);
    return (0, l.jsxs)("div", {
        className: lu.kL,
        children: [
            (0, l.jsx)("div", { className: lu.zH, children: (0, l.jsx)(lo, { otherUser: t, status: U.Ef.ACTIVE }) }),
            (0, l.jsx)("div", {
                className: lu.o1,
                children: (0, l.jsx)(lr, {
                    icon: ln.XSmallIcon,
                    tooltip: el.intl.string(en.default.l20ZZp),
                    onClick: s,
                }),
            }),
        ],
    });
}
var lx = n(933832);
function lh(e) {
    let { user: t } = e,
        r = (0, k.A)(),
        s = (0, M.xr)(),
        a = (0, d.bG)([eQ.default], () => eQ.default.getCurrentUser()),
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
        className: lu.kL,
        children: [
            (0, l.jsx)("div", { className: lu.zH, children: (0, l.jsx)(lo, { otherUser: t, status: U.Ef.PENDING }) }),
            (0, l.jsx)("div", {
                className: lu.o1,
                children: r
                    ? (0, l.jsx)(lr, { icon: ln.XSmallIcon, tooltip: el.intl.string(en.default.e5iHmZ), onClick: u })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              s
                                  ? null
                                  : (0, l.jsx)(lr, {
                                        icon: lx.CheckmarkLargeIcon,
                                        tooltip: el.intl.string(en.default.krWQZK),
                                        onClick: c,
                                    }),
                              (0, l.jsx)(lr, {
                                  icon: ln.XSmallIcon,
                                  tooltip: el.intl.string(en.default.bBDeNI),
                                  onClick: o,
                              }),
                          ],
                      }),
            }),
        ],
    });
}
var lf = n(615300),
    lg = n(559106),
    lj = n(100663),
    lA = n(487565);
let lv = function (e) {
    let { userId: t, children: n, isLast: r, className: a } = e,
        [d, c] = i.useState(!1),
        { analyticsLocations: o } = (0, N.Ay)(),
        u = i.useCallback(() => {
            (0, lj.openUserProfileModal)({ userId: t, sourceAnalyticsLocations: o });
        }, [t, o]);
    function m() {
        c(!0);
    }
    function x() {
        c(!1);
    }
    return (0, l.jsx)(n9.tG, {
        id: t,
        children: (e) =>
            (0, l.jsx)(lg.vN, {
                offset: { left: -8, right: -8 },
                children: (0, l.jsx)(lf.A.div, {
                    style: { opacity: 1 },
                    className: s()(lA.KG, a, { [lA.HV]: r, [lA.vu]: d }),
                    onMouseEnter: m,
                    onMouseLeave: x,
                    onClick: u,
                    ...e,
                    children: n(d),
                }),
            }),
    });
};
var lE = n(327337),
    lp = n(375980);
function lN(e) {
    let { header: t, description: n, stepNumber: i } = e;
    return (0, l.jsxs)("div", {
        className: lp.PM,
        children: [
            (0, l.jsx)("div", {
                className: lp.CD,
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
function ly() {
    return (0, l.jsxs)("div", {
        className: s()(lp.aP, tt.a, lp.dO, lp.p2),
        children: [
            (0, l.jsxs)("div", {
                className: lp.Np,
                children: [
                    (0, l.jsxs)("div", {
                        children: [
                            (0, l.jsx)(B.D, {
                                className: e2.QB,
                                variant: "heading-xl/medium",
                                children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default.pHEnV5) }),
                            }),
                            (0, l.jsx)(x.E, {
                                variant: "body-sm/medium",
                                color: "text-muted",
                                className: e2.SX,
                                children: el.intl.string(en.default["1J/gZ4"]),
                            }),
                        ],
                    }),
                    (0, l.jsx)(n6, { alt: "", ariaHidden: !0, width: 224, className: lp._u }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: lp.Ci,
                children: [
                    (0, l.jsx)(lN, {
                        header: el.intl.string(en.default["7xxAni"]),
                        description: el.intl.string(en.default["1M9So2"]),
                        stepNumber: 1,
                    }),
                    (0, l.jsx)(lN, {
                        header: el.intl.string(en.default["AXgx+a"]),
                        description: el.intl.string(en.default.GzMFnb),
                        stepNumber: 2,
                    }),
                    (0, l.jsx)(lN, {
                        header: el.intl.string(en.default.MZn1tG),
                        description: el.intl.string(en.default["8rLBxD"]),
                        stepNumber: 3,
                    }),
                ],
            }),
        ],
    });
}
function lb() {
    let e = (0, M.xr)();
    return (0, l.jsxs)("div", {
        className: s()(lp.aP, tt.a, lp.dO),
        children: [
            (0, l.jsxs)("div", {
                children: [
                    (0, l.jsx)(B.D, {
                        className: e2.QB,
                        variant: "heading-xl/medium",
                        children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default.zUCWEL) }),
                    }),
                    (0, l.jsx)(x.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        className: e2.SX,
                        children: el.intl.format(en.default.yMnoDl, {
                            link: "https://support.discord.com/hc/articles/14155060633623",
                        }),
                    }),
                    e ? null : (0, l.jsx)(t9, {}),
                ],
            }),
            (0, l.jsx)(n6, { alt: "", ariaHidden: !0, width: 224, className: lp._u }),
        ],
    });
}
function lT(e) {
    let { sectionType: t, sectionTitle: n, requests: r } = e,
        s = i.useRef(null),
        a = `${t}-list`,
        d = (0, n4.A)(a),
        c = i.useCallback(
            (e) => {
                let { row: n, listIndex: i } = e,
                    s = r[n],
                    a = i === r.length;
                return null == s
                    ? null
                    : (0, l.jsx)(
                          lv,
                          {
                              userId: s.id,
                              isLast: a,
                              children: () =>
                                  t === U.Ef.ACTIVE ? (0, l.jsx)(lm, { user: s }) : (0, l.jsx)(lh, { user: s }),
                          },
                          s.id,
                      );
            },
            [r, t],
        ),
        o = i.useCallback(
            () =>
                (0, l.jsx)(
                    le.A,
                    {
                        children: (0, l.jsx)(x.E, {
                            className: e2.QB,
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
        children: (0, l.jsx)(n9.hD, {
            navigator: d,
            children: (0, l.jsx)(n9.PR, {
                children: (e) => {
                    let { ref: t, role: i, ...d } = e;
                    return (0, l.jsx)(
                        n7.OZ,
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
function lI() {
    let e = (0, k.A)(),
        t = (0, M.GR)(),
        n = { count: t.length, max: e ? 8 : 3 },
        i = (0, es.y)(
            el.intl.formatToPlainString(en.default["+tnO34"], n),
            el.intl.formatToPlainString(en.default["pu6/U0"], n),
        );
    return t.length > 0
        ? (0, l.jsx)(lT, { sectionType: U.Ef.ACTIVE, sectionTitle: i, requests: t })
        : (0, l.jsxs)("div", {
              children: [
                  (0, l.jsx)(x.E, { className: e2.QB, variant: "body-sm/medium", color: "text-default", children: i }),
                  (0, l.jsx)("div", {
                      className: lp.aP,
                      children: (0, l.jsx)(x.E, {
                          variant: "body-sm/medium",
                          color: "text-muted",
                          children: el.intl.string(en.default.C4ScLD),
                      }),
                  }),
              ],
          });
}
function lS() {
    let e = (0, M.xr)(),
        t = (0, k.A)() ? 8 : 3,
        n = (0, es.y)(
            el.intl.formatToPlainString(en.default["1/PzIj"], { maxConnections: t }),
            el.intl.formatToPlainString(en.default.RcTgiE, { maxConnections: t }),
        );
    return e
        ? (0, l.jsx)("div", {
              className: lp.rv,
              children: (0, l.jsx)(x.E, { variant: "footnote/medium", color: "text-muted", children: n }),
          })
        : null;
}
function lC() {
    let e = (0, lt.N)(),
        t = (0, lt.z)(),
        n = (0, k.A)(),
        i = (0, n8.YW)({ helpline: e, throughline: t })
            .with({ helpline: !0 }, () =>
                el.intl.format(en.default["KOwsf/"], {
                    helpLink: "https://support.discord.com/hc/articles/7925648993943-Crisis-Text-Line",
                }),
            )
            .with({ throughline: !0 }, () => el.intl.format(en.default["6tsC8u"], { helpLink: lE.CL }))
            .otherwise(() => null);
    return n || null == i
        ? null
        : (0, l.jsxs)("div", {
              children: [
                  (0, l.jsx)(B.D, {
                      className: lp.rH,
                      variant: "heading-xs/semibold",
                      children: (0, l.jsx)(eo.F, { children: el.intl.string(en.default["7/tVhv"]) }),
                  }),
                  (0, l.jsx)(x.E, { variant: "body-xs/medium", color: "text-muted", children: i }),
              ],
          });
}
function l_() {
    let e = (0, M.xk)(U.Ef.PENDING),
        t = (0, es.y)(
            el.intl.formatToPlainString(en.default.IkAgkG, { count: e.length }),
            el.intl.formatToPlainString(en.default.Q8XnAa, { count: e.length }),
        );
    return 0 === e.length ? null : (0, l.jsx)(lT, { sectionType: U.Ef.PENDING, sectionTitle: t, requests: e });
}
let lL = function () {
    let e = (0, k.A)(),
        t = tJ();
    return (0, l.jsxs)("div", {
        className: lp.kL,
        children: [
            (0, l.jsx)(ng, {}),
            t ? (0, l.jsx)(nc, { fullWidth: !0 }) : e ? (0, l.jsx)(ly, {}) : (0, l.jsx)(lb, {}),
            (0, l.jsx)(lI, {}),
            (0, l.jsx)(l_, {}),
            (0, l.jsx)(lS, {}),
            (0, l.jsx)(lC, {}),
        ],
    });
};
var lR = n(561028),
    lk = n(946015),
    lD = n(270003),
    lU = n(993077),
    lP = n(935286),
    lF = n(840559),
    lO = n(997187),
    lM = n(723923),
    lG = n(629143);
let lw = function () {
    let e = S.dm.useSetting(),
        { categories: t, initialized: n } = (0, t$.cf)([lO.A], () => lO.A.getEmailSettings());
    return (
        i.useEffect(() => {
            null == n && (0, lF.cR)();
        }, [n]),
        (0, l.jsx)("div", {
            className: lG.kL,
            children: (0, l.jsxs)(lD.n, {
                label: el.intl.string(en.default.USIXU7),
                children: [
                    (0, l.jsx)(nM.d, {
                        checked: e,
                        description: el.intl.string(en.default["5MdB3j"]),
                        onChange: S.dm.updateSetting,
                        label: el.intl.string(en.default.zkEceS),
                    }),
                    e
                        ? (0, l.jsx)(lU.Z, {
                              className: lG.MT,
                              type: lU.Z.Types.CUSTOM,
                              outline: !0,
                              children: (0, l.jsxs)(lk.s, {
                                  justify: lk.s.Justify.END,
                                  children: [
                                      (0, l.jsx)(lk.s.Child, {
                                          children: (0, l.jsx)(x.E, {
                                              variant: "body-sm/semibold",
                                              color: "text-default",
                                              children: el.intl.string(en.default.xAVm7K),
                                          }),
                                      }),
                                      (0, l.jsx)(lg.vN, {
                                          children: (0, l.jsx)(lR.N_, {
                                              onClick: np.default,
                                              to: { pathname: P.BVt.FAMILY_CENTER, state: { scrollRestoration: !1 } },
                                              children: el.intl.string(en.default.cUIXFY),
                                          }),
                                      }),
                                      (0, l.jsx)(g.fk, {
                                          icon: lP.ArrowSmallRightIcon,
                                          className: lG.UE,
                                          disableColor: !0,
                                      }),
                                  ],
                              }),
                          })
                        : null,
                    (0, l.jsx)(nM.d, {
                        checked: !!t[lM.HO.FAMILY_CENTER_DIGEST],
                        description: el.intl.string(en.default.y34S46),
                        onChange: function (e) {
                            (0, lF.CA)(lM.HO.FAMILY_CENTER_DIGEST, e);
                        },
                        label: el.intl.string(en.default.irvJKR),
                    }),
                ],
            }),
        })
    );
};
var lV = n(731738),
    lz = n(36149),
    lB = n(612200),
    lH = n(913379),
    lY = n(210714);
let lq = new (n(611599).Vy)("useRefetchWhenSelectedTeenMissing");
var lZ = n(204925);
function lK(e) {
    let { location: t, onMountEffect: n } = e,
        l = (0, ns.A)(),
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
        x = eQ.default.getCurrentUser(),
        { enabled: h } = tQ.A.useConfig({ location: "family_center_age_gate" }),
        f = null != l,
        g = s && null != x && !f && !h;
    ((0, t1.Ay)(() => {
        ((0, lY.d0)("family-center"), null != n && n());
    }),
        (function () {
            let {
                    isInitialized: e,
                    isLoading: t,
                    selectedTeenId: n,
                } = (0, t$.cf)([L.A], () => ({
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
                            lq.error("Failed to refetch Family Center for a missing selected teen", e);
                        }
                    })());
            }, [e, t, n, l]);
        })(),
        (0, lz.Nl)(() => _.Ay.initialPageLoad({ showLoading: !1 })));
    let j = { isConsideredAdult: "adult" === l, numOfAcceptedRequests: r, selectedTab: u, selectedTeenId: o },
        A = i.useRef(j);
    return (
        i.useEffect(() => {
            A.current = j;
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
                    lH.A.increment({ name: lV.K.FAMILY_CENTER_VIEW }));
            }
        }, [s, f, t]),
        i.useEffect(() => {
            g && !L.A.isLoading() && (0, lB.yO)(lZ.w_.FAMILY_CENTER);
        }, [g, a]),
        { isLoading: a, hasLoadFailed: c, selectedTab: u, handleTabChange: m, showAgeGateModal: g }
    );
}
var lW = n(220330);
let lX = {
        [U.u9.REQUESTS]: lL,
        [U.u9.ACTIVITY]: n2,
        [U.u9.SETTINGS]: lw,
        [U.u9.CONTENT_AND_SOCIAL]: tB,
        [U.u9.DATA_AND_PRIVACY]: tK,
        [U.u9.SCREEN_TIME_CONTROLS]: lw,
    },
    lQ = { [U.u9.REQUESTS]: lL, [U.u9.ACTIVITY]: n2, [U.u9.CONTENT_AND_SOCIAL]: tB, [U.u9.DATA_AND_PRIVACY]: tK };
function lJ() {
    return (0, l.jsx)(o.B, { justify: "center", align: "center", className: lW.g4, children: (0, l.jsx)(u.y, {}) });
}
function l$(e) {
    let { fillPanel: t = !1 } = e;
    return (0, l.jsxs)(o.B, {
        justify: "center",
        align: "center",
        gap: 24,
        padding: t ? 24 : { top: 96, bottom: 96 },
        className: s()(lW._I, { [lW.TP]: t }),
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
function l0(e) {
    let { section: t, handleItemSelect: n } = e,
        i = (0, M.VT)(),
        r = (0, k.A)();
    return [U.u9.CONTENT_AND_SOCIAL, U.u9.DATA_AND_PRIVACY, U.u9.SCREEN_TIME_CONTROLS].includes(t)
        ? null
        : (0, l.jsxs)(f.V, {
              className: lW.c5,
              "aria-label": el.intl.string(en.default.RZqaJn),
              selectedItem: t,
              type: "top",
              look: "brand",
              onItemSelect: n,
              children: [
                  (0, l.jsx)(f.V.Item, {
                      className: lW.jA,
                      id: U.u9.ACTIVITY,
                      children: el.intl.string(en.default.bdBmqy),
                  }),
                  (0, l.jsxs)(f.V.Item, {
                      className: lW.jA,
                      id: U.u9.REQUESTS,
                      "aria-label": el.intl.string(en.default["gVWG+6"]),
                      children: [
                          el.intl.string(en.default["gVWG+6"]),
                          i > 0 ? (0, l.jsx)(g.hV, { className: lW.qS, count: i }) : null,
                      ],
                  }),
                  r
                      ? (0, l.jsx)(f.V.Item, {
                            className: lW.jA,
                            id: U.u9.SETTINGS,
                            children: el.intl.string(el.t["3D5yo/"]),
                        })
                      : null,
              ],
          });
}
function l1(e) {
    let { theme: t, section: n, handleItemSelect: i } = e,
        r = (0, b.GV)(),
        d = (0, M.VT)();
    return (0, l.jsx)(j.N, {
        theme: t,
        children: (e) =>
            (0, l.jsxs)(T.A, {
                className: s()(e, lW.ZB),
                scrollable: a.Fr,
                role: "navigation",
                "aria-labelledby": r,
                toolbar: !0,
                children: [
                    (0, l.jsx)(T.A.Icon, { icon: A.GroupIcon, "aria-hidden": !0 }),
                    (0, l.jsx)(T.A.Title, { id: r, children: el.intl.string(en.default.RZqaJn) }),
                    (0, l.jsx)(T.A.Divider, {}),
                    (0, l.jsxs)(f.V, {
                        "aria-label": el.intl.string(en.default.RZqaJn),
                        selectedItem: n,
                        type: "top-pill",
                        onItemSelect: i,
                        children: [
                            (0, l.jsx)(f.V.Item, {
                                id: U.u9.ACTIVITY,
                                className: lW.AS,
                                children: el.intl.string(en.default.bdBmqy),
                            }),
                            (0, l.jsxs)(f.V.Item, {
                                id: U.u9.REQUESTS,
                                className: lW.AS,
                                "aria-label": el.intl.string(en.default["gVWG+6"]),
                                children: [
                                    el.intl.string(en.default["gVWG+6"]),
                                    d > 0 ? (0, l.jsx)(g.hV, { className: lW.qS, count: d }) : null,
                                ],
                            }),
                        ],
                    }),
                ],
            }),
    });
}
function l3() {
    let {
        isLoading: e,
        hasLoadFailed: t,
        selectedTab: n,
        handleTabChange: r,
        showAgeGateModal: s,
    } = lK({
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
    let a = lX[n];
    return (0, l.jsxs)("main", {
        className: lW.kL,
        "aria-label": el.intl.string(en.default.RZqaJn),
        children: [
            (0, l.jsx)(y.HI, { location: el.intl.string(en.default.RZqaJn) }),
            (0, l.jsx)(l0, {
                section: n,
                handleItemSelect: function (e) {
                    r(e);
                },
            }),
            (0, l.jsx)(f.V.Panel, {
                id: n,
                className: lW.Us,
                children: t ? (0, l.jsx)(l$, {}) : e ? (0, l.jsx)(lJ, {}) : (0, l.jsx)(a, {}),
            }),
        ],
    });
}
function l2() {
    let { analyticsLocations: e } = (0, N.Ay)(p.A.FAMILY_CENTER),
        t = (0, R.A)(),
        n = (0, d.bG)([L.A], () => L.A.getIsInitialized()),
        r = (0, d.bG)([I.A], () => I.A.theme),
        {
            isLoading: a,
            hasLoadFailed: c,
            selectedTab: o,
            handleTabChange: u,
            showAgeGateModal: m,
        } = lK({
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
        h = lQ[x];
    return (0, l.jsx)(N.f5, {
        value: e,
        children: (0, l.jsxs)("main", {
            className: s()(lW.kL, lW.ei),
            "aria-label": el.intl.string(en.default.RZqaJn),
            children: [
                (0, l.jsx)(y.HI, { location: el.intl.string(en.default.RZqaJn) }),
                (0, l.jsx)(l1, {
                    theme: r,
                    section: x,
                    handleItemSelect: function (e) {
                        u(e);
                    },
                }),
                (0, l.jsx)(f.V.Panel, {
                    id: x,
                    className: lW.Om,
                    children: c
                        ? (0, l.jsx)(l$, { fillPanel: !0 })
                        : (0, l.jsx)(v.Ip, {
                              children: (0, l.jsx)("div", {
                                  className: lW.O4,
                                  children: a ? (0, l.jsx)(lJ, {}) : (0, l.jsx)(h, {}),
                              }),
                          }),
                }),
            ],
        }),
    });
}
