(n(667532), n(321073));
var i = n(474090),
    r = n(582128),
    a = n(284009),
    s = n.n(a),
    l = n(536637),
    o = n.n(l);
n(855986);
var d = n(975807),
    u = n(366999),
    c = n(930767),
    _ = n(626584),
    E = n(981088),
    f = n(367888),
    A = n(678022),
    h = n(832946),
    I = n(287809),
    p = n(615405),
    m = n(295405),
    g = n(97352),
    T = n(166403),
    S = n(949192),
    N = n(5377),
    C = n(927813),
    O = n(125584),
    R = n(580630),
    y = n(652215),
    L = n(682901),
    b = n(88001),
    D = n(818348),
    v = n(146587),
    P = n(896314),
    M = n(316898);
let U = {
        PAYMENT_SOURCE_MANAGEMENT: "https://support.apple.com/HT201266",
        BILLING_HISTORY: "https://support.apple.com/HT201266",
        SUBSCRIPTION_MANAGEMENT: "https://support.apple.com/HT202039",
    },
    w = {
        SUBSCRIPTION_MANAGEMENT: "https://play.google.com/store/account/subscriptions",
        PAYMENT_SOURCE_MANAGEMENT: "https://play.google.com/store/paymentmethods",
        BILLING_HISTORY: "https://play.google.com/store/account/orderhistory",
    },
    G = new _.A("PremiumUtils.tsx");
function x(e) {
    return e.items.find((e) => L.JM.has(e.planId));
}
function k(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0,
        r = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4],
        a = m.A.defaultPaymentSourceId ?? void 0,
        s = T.A.getPremiumTypeSubscription();
    return (
        null != s && null != s.paymentSourceId && (a = s.paymentSourceId),
        B(e, t, n, { paymentSourceId: a, currency: i }, r)
    );
}
function F(e, t) {
    return null == t ? e : { ...e, contextPlanPrices: Object.fromEntries(t.map((e) => [e.id, e.price])) };
}
function B(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        r = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4],
        { paymentSourceId: a, currency: s, contextPlanPrices: l } = i;
    if (null != l) {
        let t = l[e],
            n = null != s && null != t && t.currency !== s;
        if (null != t && !n)
            return { amount: t.amount, currency: t.currency, exponent: t.exponent, tax: 0, taxInclusive: !1 };
    }
    if (null != g.A.get(e)) {
        let i = y.lid.DEFAULT;
        n ? (i = y.lid.GIFT) : t && (i = y.lid.PREMIUM_TIER_1);
        let l = (function (e) {
            let {
                    paymentSourceId: t,
                    purchaseType: n,
                    currency: i,
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { purchaseType: y.lid.DEFAULT },
                r = V(e, { paymentSourceId: t, purchaseType: n });
            if (
                (0 === r.length &&
                    G.warn(`No prices found for planId: ${e}, paymentSourceId: ${t}, purchaseType: ${n}`),
                null != i)
            ) {
                let a = r.find((e) => e.currency === i.toLowerCase());
                return null != a
                    ? a
                    : null != t
                      ? V(e, { purchaseType: n }).find((e) => e.currency === i.toLowerCase())
                      : void 0;
            }
            return r[0];
        })(e, { paymentSourceId: a, purchaseType: i, currency: s });
        if (null == l) {
            let t = Error("Couldn't find price");
            throw (
                r &&
                    (0, S.pM)(t, {
                        extra: { paymentSourceId: a },
                        tags: { purchaseType: i.toString(), planId: e, currency: s ?? "unknown" },
                    }),
                t
            );
        }
        return l;
    }
    let o = Error("Plan not found");
    throw (r && (0, S.pM)(o, { tags: { planId: e, currency: s ?? "unknown" }, extra: { ...i, isGift: n } }), o);
}
function V(e) {
    let { paymentSourceId: t, purchaseType: n } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { purchaseType: y.lid.DEFAULT },
        i = (function (e, t) {
            let n = g.A.get(e);
            if (null == n) {
                let n = Error("Plan not found");
                throw ((0, S.pM)(n, { tags: { planId: e, purchaseType: t.toString() } }), n);
            }
            if (null == n.prices) throw Error(`No prices returned for ${e}, is your user in the experiment?`);
            let i = n.prices[t];
            if (null == i)
                throw (
                    G.info(`Purchase types: ${JSON.stringify(Object.keys(n.prices))}`),
                    Error(`No prices returned for purchase type ${t} for plan ${e}`)
                );
            return i;
        })(e, n);
    if (null != t) {
        let r = i.paymentSourcePrices[t];
        if (null == r) {
            (G.info(`Payment sources IDs: ${JSON.stringify(Object.keys(i.paymentSourcePrices))}`),
                G.info(`prices: ${r}`));
            let a = Error("Missing prices for payment source on subscription plan");
            (0, S.pM)(a, { extra: { paymentSourceId: t }, tags: { purchaseType: n.toString(), planId: e } });
        } else if (0 !== r.length) return r;
    }
    if (null == i.countryPrices.prices) {
        G.info(`countryPrices: ${JSON.stringify(i.countryPrices)}`);
        let t = Error("Missing prices for country");
        throw ((0, S.pM)(t, { tags: { countryCode: i.countryPrices.countryCode, planId: e } }), t);
    }
    return i.countryPrices.prices;
}
function H(e) {
    return { amount: e.amount, currency: e.currency, exponent: e.exponent };
}
function j(e, t, n) {
    let r,
        a,
        s = { currency: t, amount: 0, tax: 0, taxInclusive: !1 },
        l = (0, f._1)(e);
    null != l && (r = L.hd[l.planId].premiumType);
    let o = (0, i.CC)(r, L.PremiumTypes.TIER_0),
        d = (0, i.CC)(r, L.PremiumTypes.TIER_2);
    for (let i of e) {
        let e;
        ((a = L.pW.has(i.planId) ? d : !L.JM.has(i.planId) && o),
            (e = void 0 === n ? k(i.planId, a, !1, t) : B(i.planId, a, !1, { paymentSourceId: n, currency: t })),
            (s.amount += e.amount * i.quantity));
    }
    return H(s);
}
function W(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : L.PremiumTypes.TIER_2;
    if (t || n)
        switch (e) {
            case L.WT.MONTH:
                if (i > 1)
                    return r
                        ? v.intl.formatToPlainString(P.default.G1Q40N, { intervalCount: i })
                        : v.intl.formatToPlainString(v.t["0UlZnH"], { intervalCount: i });
                let s = v.intl.formatToPlainString(a === L.PremiumTypes.TIER_0 ? v.t.NPKsLz : v.t.poEovT, {
                    timeInterval: v.intl.string(v.t.FPybU7),
                });
                return r ? s : v.intl.string(v.t.Mh9bTt);
            case L.WT.YEAR:
                let l = v.intl.formatToPlainString(a === L.PremiumTypes.TIER_0 ? v.t.NPKsLz : v.t.poEovT, {
                    timeInterval: v.intl.string(v.t.tfqrhj),
                });
                return r ? l : v.intl.string(v.t.DRgqMo);
            default:
                throw Error("Unexpected interval");
        }
    switch (e) {
        case L.WT.MONTH:
            if (1 !== i) return v.intl.formatToPlainString(v.t["0UlZnH"], { intervalCount: i });
            return v.intl.string(v.t.DKzs96);
        case L.WT.YEAR:
            return v.intl.string(v.t["/Q4HRN"]);
        default:
            throw Error("Unexpected interval");
    }
}
function Y(e) {
    switch (e) {
        case L.WT.MONTH:
            return v.intl.string(v.t.FPybU7);
        case L.WT.YEAR:
            return v.intl.string(v.t.tfqrhj);
        default:
            throw Error("Unexpected interval");
    }
}
function K(e) {
    let t = L.hd[e];
    if (null != t) return t.premiumType;
    let n = Error("Unsupported plan");
    throw ((0, S.pM)(n, { tags: { planId: e } }), n);
}
function $(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = arguments.length > 3 ? arguments[3] : void 0;
    switch (e) {
        case L.gD.PREMIUM_MONTH_TIER_0:
            return t
                ? v.intl.format(v.t.TZXHNj, { duration: i })
                : n
                  ? v.intl.string(v.t["81iAgs"])
                  : v.intl.string(v.t["0efVPy"]);
        case L.gD.PREMIUM_YEAR_TIER_0:
            return t
                ? v.intl.format(v.t.eqRhC7, { duration: i })
                : n
                  ? v.intl.string(v.t.UvzqY1)
                  : v.intl.string(v.t.eoVuBn);
        case L.gD.PREMIUM_MONTH_TIER_1:
            return n ? v.intl.string(v.t["g/dH5g"]) : v.intl.string(v.t["7O6qSq"]);
        case L.gD.PREMIUM_YEAR_TIER_1:
            return n ? v.intl.string(v.t.pdZJaq) : v.intl.string(v.t.Md5xbi);
        case L.gD.PREMIUM_MONTH_TIER_2:
            return t
                ? v.intl.format(v.t.aI6QXz, { duration: i })
                : n
                  ? v.intl.string(v.t.SmVbHc)
                  : v.intl.string(v.t.FKYNC6);
        case L.gD.PREMIUM_GROUP_MONTH:
            return n
                ? v.intl.string(v.t.SmVbHc)
                : v.intl.formatToPlainString(M.default["8bPDtb"], { premiumGroupProductName: (0, b.DP)() });
        case L.gD.PREMIUM_YEAR_TIER_2:
            return t
                ? v.intl.format(v.t["1wBcPi"], { duration: i })
                : n
                  ? v.intl.string(v.t.JIq4O1)
                  : v.intl.string(v.t["cfu/5d"]);
        case L.gD.PREMIUM_3_MONTH_TIER_2:
            return v.intl.string(v.t.wCbINr);
        case L.gD.PREMIUM_6_MONTH_TIER_2:
            return v.intl.string(v.t["e3/ArU"]);
        case L.gD.PREMIUM_MONTH_GUILD:
            return n ? v.intl.string(v.t["6ZR3By"]) : v.intl.string(v.t["h80cx/"]);
        case L.gD.PREMIUM_YEAR_GUILD:
            return n ? v.intl.string(v.t.YDpAzZ) : v.intl.string(v.t.ZHkls0);
        case L.gD.PREMIUM_3_MONTH_GUILD:
            return v.intl.string(v.t.EZHHB6);
        case L.gD.PREMIUM_6_MONTH_GUILD:
            return v.intl.string(v.t.X2KDO2);
        case L.gD.PREMIUM_MONTH_LEGACY:
            return v.intl.string(v.t.PD6k79);
        case L.gD.PREMIUM_YEAR_LEGACY:
            return v.intl.string(v.t.LtJgTC);
    }
    let r = Error("Unsupported plan");
    throw ((0, S.pM)(r, { tags: { planId: e } }), r);
}
function z(e) {
    let t = L.hd[e]?.premiumType,
        n = null != t ? L.Mr[t] : null;
    if (null != n) return v.intl.string(n);
    let i = Error("Unsupported plan");
    throw ((0, S.pM)(i, { tags: { planId: e } }), i);
}
function X(e, t) {
    if (e === L.WT.MONTH) return t;
    if (e === L.WT.YEAR) return 12 * t;
    throw Error(`${e} interval subscription period not implemented`);
}
function q(e) {
    let {
            subscription: t,
            planId: n,
            price: i,
            includePremiumGuilds: r,
            showsActiveDiscount: a,
            activeDiscountInfo: s,
            renewalInvoiceWithoutEntitlementsPreview: l,
            renewalInvoiceWithEntitlementsPreview: u,
            hasFractionalPremiumWithSub: c,
            fractionalPremiumInfo: _,
        } = e,
        E = L.hd[n],
        f = eO(k(E.id), E.interval),
        A = null != u && 0 === u.subtotal,
        h =
            ec(t) ||
            (null == t.paymentSourceId &&
                !t.isPurchasedExternally &&
                !I.default.getCurrentUser()?.hasFreePremium() &&
                !A),
        p = null != i && null == t.paymentGateway,
        m = t.status === y.Dmq.UNPAID && null !== t.latestInvoice && t.latestInvoice?.status === y.lT7.OPEN,
        g = h ? y.Dmq.CANCELED : m ? y.Dmq.UNPAID : t.status,
        T = l?.taxInclusive ?? t.latestInvoice?.taxInclusive ?? !0,
        S = 2 + (r ? Z(t.additionalPlans) : 0),
        C = p
            ? T
                ? v.intl.format(v.t["cd+hqB"], { price: i })
                : v.intl.format(v.t.NUkcpF, { price: i })
            : v.intl.string(v.t.zYx3Y6),
        O = p
            ? T
                ? v.intl.format(v.t.VsKcFB, { price: i })
                : v.intl.format(v.t.hJ5xEX, { price: i })
            : v.intl.string(v.t["8rSipI"]),
        R = p
            ? T
                ? v.intl.format(v.t["jRy6/J"], { price: i, num: S })
                : v.intl.format(v.t.tTNE8M, { price: i, num: S })
            : v.intl.format(v.t["U+z/HJ"], { num: S });
    switch (n) {
        case L.gD.PREMIUM_MONTH_TIER_0:
        case L.gD.PREMIUM_YEAR_TIER_0:
            switch (g) {
                case y.Dmq.CANCELED:
                    return p
                        ? T
                            ? v.intl.format(v.t["USi/nc"], { price: i })
                            : v.intl.format(v.t["FS//l2"], { price: i })
                        : v.intl.string(v.t.JshLzq);
                case y.Dmq.ACCOUNT_HOLD:
                    return p
                        ? T
                            ? v.intl.format(v.t["5mv+2i"], { price: i })
                            : v.intl.format(v.t.nkAEfZ, { price: i })
                        : v.intl.format(v.t.SsLIXS, {});
                case y.Dmq.UNPAID:
                    return v.intl.format(v.t.cmkbFB, {});
                case y.Dmq.PAUSE_PENDING:
                    let b = null != t.pauseEndsAt ? o()(t.pauseEndsAt).diff(t.currentPeriodEnd, "days") : null;
                    return null != b
                        ? v.intl.format(v.t.WUfOD5, { pauseDate: t.currentPeriodEnd, pauseDuration: b })
                        : v.intl.format(v.t.VlWufv, { pauseDate: t.currentPeriodEnd });
                case y.Dmq.PAUSED:
                    if (c) return C;
                    return v.intl.format(v.t["6RTdZA"], { resumeDate: t.pauseEndsAt });
                case y.Dmq.PAST_DUE:
                    return v.intl.format(v.t["d+0vwo"], {
                        endDate: (0, N.i$)(ei(t).expiresDate, "LL"),
                        onClick: () => {
                            (0, d.A)("https://support.discord.com/hc/articles/23082866222871");
                        },
                    });
                default:
                    return C;
            }
        case L.gD.PREMIUM_MONTH_TIER_1:
        case L.gD.PREMIUM_YEAR_TIER_1:
            switch (g) {
                case y.Dmq.CANCELED:
                    return p
                        ? T
                            ? v.intl.format(v.t.cXy8Bp, { price: i })
                            : v.intl.format(v.t["C/XsHt"], { price: i })
                        : v.intl.string(v.t.K6tYFa);
                case y.Dmq.ACCOUNT_HOLD:
                    return p
                        ? T
                            ? v.intl.format(v.t.HBkIBi, { price: i })
                            : v.intl.format(v.t.ZsO1Sx, { price: i })
                        : v.intl.format(v.t["0+/WH7"], {});
                case y.Dmq.UNPAID:
                    return v.intl.format(v.t.McIzwj, {});
                case y.Dmq.PAUSE_PENDING:
                    let D = null != t.pauseEndsAt ? o()(t.pauseEndsAt).diff(t.currentPeriodEnd, "days") : null;
                    return null != D
                        ? v.intl.format(v.t.WUfOD5, { pauseDate: t.currentPeriodEnd, pauseDuration: D })
                        : v.intl.format(v.t.VlWufv, { pauseDate: t.currentPeriodEnd });
                case y.Dmq.PAUSED:
                    if (c) return O;
                    return v.intl.format(v.t["6RTdZA"], { resumeDate: t.pauseEndsAt });
                case y.Dmq.PAST_DUE:
                    return v.intl.format(v.t["d+0vwo"], {
                        endDate: (0, N.i$)(ei(t).expiresDate, "LL"),
                        onClick: () => {
                            (0, d.A)("https://support.discord.com/hc/articles/23082866222871");
                        },
                    });
                default:
                    return O;
            }
        case L.gD.PREMIUM_MONTH_TIER_2:
        case L.gD.PREMIUM_YEAR_TIER_2:
        case L.gD.PREMIUM_3_MONTH_TIER_2:
        case L.gD.PREMIUM_6_MONTH_TIER_2:
        case L.gD.PREMIUM_GROUP_MONTH:
            switch (g) {
                case y.Dmq.CANCELED:
                    return p
                        ? T
                            ? v.intl.format(v.t.xoFgRh, { price: i, num: S })
                            : v.intl.format(v.t.nXdbKo, { price: i, num: S })
                        : v.intl.format(v.t.EcSdRH, { num: S });
                case y.Dmq.ACCOUNT_HOLD:
                    return p
                        ? T
                            ? v.intl.format(v.t["5C/0QG"], { price: i, num: S })
                            : v.intl.format(v.t.xfYkhu, { price: i, num: S })
                        : v.intl.format(v.t.ivjxcn, { num: S });
                case y.Dmq.UNPAID:
                    return v.intl.format(v.t["0HopYf"], { num: S });
                case y.Dmq.PAUSE_PENDING:
                    let P = null != t.pauseEndsAt ? o()(t.pauseEndsAt).diff(t.currentPeriodEnd, "days") : null;
                    return null != P
                        ? v.intl.format(v.t.WUfOD5, { pauseDate: t.currentPeriodEnd, pauseDuration: P })
                        : v.intl.format(v.t.VlWufv, { pauseDate: t.currentPeriodEnd });
                case y.Dmq.PAUSED:
                    if (c) return R;
                    return v.intl.format(v.t["6RTdZA"], { resumeDate: t.pauseEndsAt });
                case y.Dmq.BILLING_RETRY:
                    return v.intl.format(v.t["IlJ/HV"], { endDate: o()(t.currentPeriodStart).add(7, "days").toDate() });
                case y.Dmq.PAST_DUE:
                    return v.intl.format(v.t["d+0vwo"], {
                        endDate: (0, N.i$)(ei(t).expiresDate, "LL"),
                        onClick: () => {
                            (0, d.A)("https://support.discord.com/hc/articles/23082866222871");
                        },
                    });
                default:
                    return a
                        ? n === L.gD.PREMIUM_YEAR_TIER_2
                            ? v.intl.format(v.t.z2oQtA, {
                                  percent: s?.percentage ?? 20,
                                  regularPrice: f,
                                  renewalDate: er(t, _),
                              })
                            : T
                              ? v.intl.formatToPlainString(v.t["3ZiutU"], {
                                    percent: s?.percentage ?? 30,
                                    regularPrice: f,
                                    numMonths: s?.duration ?? 1,
                                })
                              : v.intl.formatToPlainString(v.t["G6+XOT"], {
                                    percent: s?.percentage ?? 30,
                                    regularPrice: f,
                                    numMonths: s?.duration ?? 1,
                                })
                        : R;
            }
        default:
            throw Error(`Invalid planId ${n}`);
    }
}
function Q(e) {
    let { skuId: t, isPremium: n, defaultPlanId: i, isThreeMonthGiftingEnabled: r = !1 } = e;
    if (null == t || !n) return [];
    let a = void 0 !== i && t === L.hd[i].skuId ? i : void 0,
        s = [];
    switch (t) {
        case L.pe.TIER_0:
            s = [L.gD.PREMIUM_YEAR_TIER_0, L.gD.PREMIUM_MONTH_TIER_0];
            break;
        case L.pe.TIER_1:
            s = [L.gD.PREMIUM_MONTH_TIER_1];
            break;
        case L.pe.TIER_2:
            s = r
                ? [L.gD.PREMIUM_YEAR_TIER_2, L.gD.PREMIUM_3_MONTH_TIER_2, L.gD.PREMIUM_MONTH_TIER_2]
                : [L.gD.PREMIUM_YEAR_TIER_2, L.gD.PREMIUM_MONTH_TIER_2];
            break;
        case L.pe.GUILD:
            return [];
        default:
            throw Error(`Unexpected SKU: ${t}`);
    }
    if (void 0 !== a) {
        let e = s.indexOf(a);
        -1 !== e && (s.splice(e, 1), s.unshift(a));
    }
    return s;
}
function J(e) {
    let t = L.hd[e];
    if (null == t) {
        let t = Error("Unsupported plan");
        throw ((0, S.pM)(t, { tags: { planId: e } }), t);
    }
    return t.skuId;
}
function Z(e) {
    let t = g.A.getPlanIdsForSkus([eR(L.pe.GUILD)]);
    s()(null != t, "Missing guildSubscriptionPlanIds");
    let n = e.find((e) => {
        let { planId: n } = e;
        return t.includes(n);
    });
    return null != n ? n.quantity : 0;
}
let ee = new Set([
    L.gD.NONE_MONTH,
    L.gD.NONE_3_MONTH,
    L.gD.NONE_6_MONTH,
    L.gD.NONE_YEAR,
    L.gD.PREMIUM_MONTH_TIER_0,
    L.gD.PREMIUM_MONTH_TIER_1,
    L.gD.PREMIUM_MONTH_TIER_2,
    L.gD.PREMIUM_YEAR_TIER_0,
    L.gD.PREMIUM_YEAR_TIER_1,
    L.gD.PREMIUM_YEAR_TIER_2,
    L.gD.PREMIUM_3_MONTH_TIER_2,
    L.gD.PREMIUM_6_MONTH_TIER_2,
    L.gD.PREMIUM_GROUP_MONTH,
]);
function et(e) {
    return ee.has(e);
}
function en(e) {
    return L.pW.has(e);
}
function ei(e) {
    if (e.isPurchasedViaApple && e.metadata?.apple_grace_period_expires_date != null) {
        let t = o()(e.metadata.apple_grace_period_expires_date);
        return { days: o().duration(t.diff(e.currentPeriodStart)).days(), expiresDate: t };
    }
    if (
        e.isPurchasedViaGoogle &&
        e.metadata?.google_grace_period_expires_date != null &&
        e.metadata?.google_original_expires_date != null
    ) {
        let t = o()(e.metadata.google_grace_period_expires_date),
            n = o()(e.metadata.google_original_expires_date);
        return { days: o().duration(t.diff(n)).days(), expiresDate: t };
    }
    if (e.isPurchasedExternally) {
        let t = e.isPurchasedViaApple ? 28 : 30;
        return { days: t, expiresDate: o()(e.currentPeriodStart).add(t, "days") };
    }
    if (e.metadata?.grace_period_expires_date != null)
        return {
            days: o()(e.metadata?.grace_period_expires_date).diff(e.currentPeriodStart, "days"),
            expiresDate: o()(e.metadata.grace_period_expires_date),
        };
    {
        let t = null == e.paymentSourceId ? 3 : 30;
        return { days: t, expiresDate: o()(e.currentPeriodStart).add(t, "days") };
    }
}
function er(e, t) {
    let n = new Date(e.currentPeriodEnd);
    return (null == t || e.isBoostOnly || e.hasAnyPremiumGroup || (n = ea(n, t.unactivatedUnits)), n);
}
function ea(e, t, n, i) {
    let r = o()(i ? void 0 : e);
    if (t.length > 0) {
        let e = eL(t);
        r = r.add(e, "hours");
    }
    if (!i && void 0 !== n) {
        let e = o()(),
            t = n.diff(e, "hours", !0);
        t > 0 && (r = r.add(t, "hours"));
    }
    return r.toDate();
}
function es(e) {
    let t = eL(e.unactivatedUnits);
    if (!(t > 0 && e.fractionalState === L.xc.NONE)) return "";
    let n = { days: v.t.fYmirx, hours: v.t["C3RO+g"], minutes: v.t.r77oHc },
        i = (0, u.Vb)((0, N.Tf)(0, t * C.A.Millis.HOUR));
    return (0, N.uN)(i, n);
}
function el(e) {
    return null != e.renewalMutations || null != e.trialEndsAt || e.status === y.Dmq.PAST_DUE;
}
function eo(e) {
    let t = null;
    return (
        null != e.renewalMutations &&
            (t = e.renewalMutations.planId !== e.planId ? v.intl.string(v.t["0rzJ4J"]) : v.intl.string(v.t["9dLQ0/"])),
        null != e.trialEndsAt && (t = v.intl.string(v.t.a9Mdb3)),
        t
    );
}
function ed(e) {
    if (null == e) return !1;
    let t = m.A.getPaymentSource(e);
    return null != t && D.AD.has(t.type);
}
function eu(e) {
    return e.isPurchasedExternally
        ? e.status === y.Dmq.CANCELED
        : (function (e) {
              let { renewalMutations: t, additionalPlans: n, status: i } = e,
                  r = Z(n);
              return 0 === (null != t ? Z(t.additionalPlans) : null) && 0 !== r ? y.Dmq.CANCELED : i;
          })(e) === y.Dmq.CANCELED;
}
function ec(e) {
    let { status: t, renewalMutations: n } = e;
    return t === y.Dmq.CANCELED || (null != n && (0, h.m1)(n.planId) && !e.isPurchasedExternally);
}
function e_(e) {
    return e === y.Dmq.PAST_DUE || e === y.Dmq.ACCOUNT_HOLD || e === y.Dmq.BILLING_RETRY;
}
function eE(e, t, n, r) {
    let a = null != t ? { paymentSourceId: t, currency: n } : { country: p.A.ipCountryCodeWithFallback, currency: n },
        s = g.A.get(e);
    if (null == s) {
        let t = Error("Unsupported plan");
        throw ((0, S.pM)(t, { tags: { planId: e } }), t);
    }
    let l = g.A.getForSkuAndInterval(eR(L.pe.GUILD), s.interval, s.intervalCount);
    if (null == l) {
        let t = Error("Unsupported plan");
        throw ((0, S.pM)(t, { tags: { planId: e } }), t);
    }
    return B(l.id, (0, i.ki)(r), !1, a);
}
function ef(e, t, n) {
    let i = t.id;
    if (null != e)
        switch (i) {
            case L.gD.PREMIUM_MONTH_TIER_0:
                return v.intl.string(v.t["0ggVqN"]);
            case L.gD.PREMIUM_YEAR_TIER_0:
                return v.intl.string(v.t["jm+ZQw"]);
            case L.gD.PREMIUM_MONTH_TIER_1:
                return v.intl.string(v.t.uph4Jx);
            case L.gD.PREMIUM_YEAR_TIER_1:
                return v.intl.string(v.t["D/l7Yt"]);
            case L.gD.PREMIUM_MONTH_TIER_2:
            case L.gD.PREMIUM_GROUP_MONTH:
                return v.intl.string(v.t["5l1MuV"]);
            case L.gD.PREMIUM_YEAR_TIER_2:
                return v.intl.string(v.t.G0mISV);
        }
    switch (i) {
        case L.gD.PREMIUM_MONTH_TIER_0:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t["/G3aKw"]);
        case L.gD.PREMIUM_YEAR_TIER_0:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t["2eQpsL"]);
        case L.gD.PREMIUM_MONTH_TIER_1:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t.gueLg5);
        case L.gD.PREMIUM_YEAR_TIER_1:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t["MhH/vW"]);
        case L.gD.PREMIUM_MONTH_TIER_2:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t.LQVQIq);
        case L.gD.PREMIUM_GROUP_MONTH:
            return v.intl.formatToPlainString(M.default.LwdrNi, { premiumGroupProductName: (0, b.DP)() });
        case L.gD.PREMIUM_YEAR_TIER_2:
            return n ? v.intl.string(v.t.cRCCJ3) : v.intl.string(v.t["0nfg1x"]);
        case L.gD.PREMIUM_3_MONTH_TIER_2:
        case L.gD.PREMIUM_6_MONTH_TIER_2:
            return v.intl.formatToPlainString(v.t.BCD4fT, { intervalCount: t.intervalCount });
        case L.gD.NONE_MONTH:
        case L.gD.NONE_YEAR:
        case L.gD.NONE_3_MONTH:
        case L.gD.NONE_6_MONTH:
        case L.gD.PREMIUM_MONTH_GUILD:
        case L.gD.PREMIUM_YEAR_GUILD:
        case L.gD.PREMIUM_3_MONTH_GUILD:
        case L.gD.PREMIUM_6_MONTH_GUILD:
            return v.intl.string(v.t.eUEeCt);
    }
    let r = Error("User is purchasing an unsupported plan");
    throw ((0, S.pM)(r, { tags: { planId: i } }), r);
}
function eA(e) {
    let t = e.invoiceItems[0].subscriptionPlanId,
        n = g.A.get(t);
    return (s()(null != n, "Missing subscriptionPlan"), { intervalType: n.interval, intervalCount: n.intervalCount });
}
function eh() {
    let e = D.Yr.USD;
    try {
        e = k(L.gD.PREMIUM_MONTH_TIER_2, !1, !1, void 0, !1).currency;
    } catch {}
    return e;
}
function eI(e) {
    let { intervalType: t = L.WT.MONTH, intervalCount: n = 1 } = e,
        i = eh(),
        r = (0, R.$g)(0, i, { maximumFractionDigits: 0, minimumFractionDigits: 0 });
    switch (t) {
        case L.WT.DAY:
            if (n >= 7 && n % 7 == 0) return v.intl.formatToPlainString(v.t.C6i5Jt, { weeks: n / 7, price: r });
            return v.intl.formatToPlainString(v.t.cR9ifw, { days: n, price: r });
        case L.WT.MONTH:
            return v.intl.formatToPlainString(v.t["8FZfNo"], { months: n, price: r });
        case L.WT.YEAR:
            return v.intl.formatToPlainString(v.t.xzAcST, { years: n, price: r });
        default:
            throw Error("Unsupported interval duration.");
    }
}
function ep(e, t) {
    switch (e) {
        case y.kM_.APPLE_PARTNER:
        case y.kM_.APPLE_ADVANCED_COMMERCE:
        case y.kM_.APPLE:
            return U[t];
        case y.kM_.GOOGLE:
            return w[t];
    }
    throw Error(`Invalid external payment gateway ${e}`);
}
function em(e, t) {
    let n = [],
        i = (e.renewalMutations?.items ?? e.items).find((e) => L.JM.has(e.planId));
    return (
        null != i && n.push(i),
        n.push(...t),
        n.map((t) => {
            for (let n of e.items) if (t.planId === n.planId) return { ...n, ...t };
            return t;
        })
    );
}
function eg(e) {
    return e.filter((e) => !L.JM.has(e.planId));
}
function eT(e, t, n, i) {
    if (!i.has(t))
        throw new c.v({ message: "Expected planId in group", extraSentryInformation: { newPlanId: t, planGroup: i } });
    let r = !1,
        a = (e.renewalMutations?.items ?? e.items).map((e) =>
            i.has(e.planId) ? ((r = !0), { ...e, quantity: n, planId: t }) : e,
        );
    if (!r) {
        let i = { planId: t, quantity: n },
            r = e.items.find((e) => e.planId === t);
        (null != r && (i.id = r.id), a.push(i));
    }
    return a.filter((e) => 0 !== e.quantity);
}
function eS(e) {
    return null == e ? null : e.items.find((e) => L.pW.has(e.planId));
}
function eN(e) {
    return null != e && null == x(e) && null != eS(e);
}
function eC(e) {
    let t = null != e ? x(e) : null;
    return null != t ? J(t.planId) : null;
}
function eO(e, t) {
    let n = (0, R.$g)(e.amount, e.currency),
        i = Y(t);
    return `${n}/${i}`;
}
function eR(e) {
    return e;
}
function ey(e) {
    return null != e && !e.isProvisional && !e.bot;
}
function eL(e) {
    return eb(e.map((e) => e.skuId));
}
function eb(e) {
    return e.reduce((e, t) => {
        let [n, i] = L.NL[t],
            r = 1;
        switch (n) {
            case L.T.HOUR:
                r = 1;
                break;
            case L.T.DAY:
                r = 24;
        }
        return e + r * i;
    }, 0);
}
function eD(e) {
    let { subscriptionPlan: t, isGift: n = !1, priceOptions: i = {} } = e,
        r = L.En[t.skuId];
    return null == r ? null : B(r, !1, n, i);
}
function ev(e) {
    let { subscriptionPlan: t, isGift: n = !1, priceOptions: i = {} } = e;
    if (t.interval === L.WT.DAY || (t.interval === L.WT.MONTH && 1 === t.intervalCount)) return null;
    let r = eD({ subscriptionPlan: t, isGift: n, priceOptions: i });
    if (null == r) return null;
    let a = t.interval === L.WT.MONTH ? t.intervalCount : 12 * t.intervalCount;
    return r.amount * a;
}
function eP(e) {
    let t,
        n,
        i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        { interval: a, intervalCount: s } = e;
    if (a !== L.WT.MONTH && a !== L.WT.YEAR) return;
    let l = X(a, s);
    if (!(l <= 1)) {
        try {
            if (((t = eD({ subscriptionPlan: e, isGift: i, priceOptions: r })), null == t)) return;
            n = B(e.id, !1, i, r);
        } catch {
            return;
        }
        if (0 !== t.amount) return Math.floor(100 * (1 - n.amount / (t.amount * l)));
    }
}
function eM(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = ev({ subscriptionPlan: e, isGift: t, priceOptions: n });
    if (null == i || i <= 0) return null;
    let r = B(e.id, !1, t, n),
        a = i - r.amount;
    return a <= 0 ? null : { amount: a, currency: r.currency };
}
function eU(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if (e.interval !== L.WT.YEAR) return null;
    let i = B(e.id, !1, t, n);
    return 0 === i.amount ? null : { amount: Math.round(i.amount / 12), currency: i.currency };
}
function ew(e) {
    return null == e ? 0 : Math.max((0, N.m_)(new Date(), new Date(e)), 0);
}
let eG = Object.freeze({
    isNewUser: function (e) {
        return null != e && Date.now() - e.createdAt.getTime() < 2592e6;
    },
    isPremiumAtLeast: i.CC,
    isPremium: i.ki,
    isPremiumExactly: i.YE,
    isPremiumEligible: ey,
    getPrice: B,
    getDefaultPrice: k,
    getInterval: function (e) {
        let t = L.hd[e];
        if (null != t) return { intervalType: t.interval, intervalCount: t.intervalCount };
        let n = Error("Unsupported plan");
        throw ((0, S.pM)(n, { tags: { planId: e } }), n);
    },
    getIntervalString: W,
    getIntervalStringAsNoun: Y,
    getPremiumType: K,
    getTierDisplayNameByPlanId: z,
    getDisplayName: $,
    getPremiumPlanOptions: Q,
    formatInterval: function (e) {
        if (e === L.WT.YEAR) return v.intl.string(v.t.tfqrhj);
        if (e === L.WT.MONTH) return v.intl.string(v.t.FPybU7);
        throw Error(`Invalid interval type: ${e}`);
    },
    getPlanDescription: q,
    isPremiumSku: function (e) {
        return e === L.pe.TIER_0 || e === L.pe.TIER_1 || e === L.pe.TIER_2;
    },
    getIntervalMonths: X,
    getUserMaxFileSize: O.fJ,
    getSkuIdForPlan: J,
    getSkuIdForPremiumType: function (e) {
        switch (e) {
            case L.PremiumTypes.TIER_0:
                return L.pe.TIER_0;
            case L.PremiumTypes.TIER_1:
                return L.pe.TIER_1;
            case L.PremiumTypes.TIER_2:
                return L.pe.TIER_2;
        }
    },
    getNumIncludedPremiumGuildSubscriptionSlots: function (e) {
        return 2 * (K(e) === L.PremiumTypes.TIER_2);
    },
    getBillingInformationString: function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            r =
                arguments.length > 4 && void 0 !== arguments[4]
                    ? arguments[4]
                    : {
                          isFractionalPremiumActive: !1,
                          fetched: !0,
                          fractionalState: L.xc.NONE,
                          startsAt: o()(0),
                          endsAt: o()(0),
                          currentEntitlementId: "",
                          currentEntitlementEndsAt: o()(0),
                          unactivatedUnits: [],
                      },
            a = null !== n && e.status === y.Dmq.PAST_DUE ? n : t,
            s = i
                ? (0, R.$g)(
                      a.invoiceItems
                          .filter((e) => L.VY.has(e.subscriptionPlanId))
                          .map((e) => e.amount)
                          .reduce((e, t) => t + e, 0),
                      a.currency,
                  )
                : (0, R.$g)(a.total, a.currency);
        if (I.default.getCurrentUser()?.isOnReverseTrial()) {
            let t = null != r.currentEntitlementEndsAt ? r.currentEntitlementEndsAt.toDate() : e.currentPeriodEnd;
            return v.intl.format(v.t["7ZS2m1"], { trialEnd: t });
        }
        if (e.status === y.Dmq.CANCELED) return v.intl.format(v.t["Whp/qk"], { endDate: t.subscriptionPeriodStart });
        if (e.status === y.Dmq.PAUSE_PENDING)
            return v.intl.format(v.t.uBLUGU, { pauseDate: e.currentPeriodEnd, resumeDate: e.pauseEndsAt });
        if (e.status === y.Dmq.PAUSED)
            return r.fractionalState !== L.xc.NONE
                ? v.intl.format(v.t.Q18lRK, { renewalDate: r.endsAt.toDate(), price: s })
                : null == e.pauseEndsAt
                  ? i
                      ? v.intl.format(v.t.KTYQCg, { planName: v.intl.string(v.t.Ipxkog), price: s })
                      : v.intl.string(v.t.fMz6Lg)
                  : i
                    ? v.intl.format(v.t.zcgtzf, {
                          planName: v.intl.string(v.t.Ipxkog),
                          resumeDate: e.pauseEndsAt,
                          price: s,
                      })
                    : v.intl.format(v.t["V8+l6k"], { resumeDate: e.pauseEndsAt });
        if (e.status === y.Dmq.PAST_DUE) {
            let t = ei(e).expiresDate;
            return (e.isPurchasedViaGoogle &&
                e.metadata?.google_grace_period_expires_date != null &&
                (t = o()(e.metadata.google_grace_period_expires_date)),
            e.isPurchasedViaApple &&
                e.metadata?.apple_grace_period_expires_date != null &&
                (t = o()(e.metadata.apple_grace_period_expires_date)),
            e.isPurchasedExternally)
                ? v.intl.format(v.t.U2hb3W, {
                      endDate: t.toDate(),
                      paymentGatewayName: D.qm[e.paymentGateway],
                      paymentSourceLink: ep(e.paymentGateway, "PAYMENT_SOURCE_MANAGEMENT"),
                  })
                : v.intl.format(v.t.qEIzyi, { endDate: t.toDate(), price: s });
        }
        if (e.status === y.Dmq.BILLING_RETRY || e.status === y.Dmq.ACCOUNT_HOLD) {
            let t = o()(e.currentPeriodStart)
                .add(e.status === y.Dmq.BILLING_RETRY ? 7 : 30, "days")
                .toDate();
            return e.isPurchasedExternally
                ? e.isPurchasedViaGoogle && (0, E.xv)()
                    ? v.intl.format(v.t["IlJ/HV"], { endDate: t })
                    : v.intl.format(v.t["dtcxw+"], {
                          endDate: t,
                          paymentGatewayName: D.qm[e.paymentGateway],
                          paymentSourceLink: ep(e.paymentGateway, "PAYMENT_SOURCE_MANAGEMENT"),
                      })
                : v.intl.format(v.t.EMTLOT, { endDate: t, price: s });
        } else {
            var l;
            if (null != (l = e).paymentSourceId && ed(l.paymentSourceId))
                return v.intl.format(v.t.awpB0C, { prepaidEndDate: e.currentPeriodEnd });
            if (e.status === y.Dmq.UNPAID) return v.intl.format(v.t.CzTKom, { maxProcessingTimeInDays: 14 });
            if (e.isPurchasedExternally)
                return v.intl.format(v.t.ZlWXgR, {
                    renewalDate: t.subscriptionPeriodStart,
                    paymentGatewayName: D.qm[e.paymentGateway],
                    subscriptionManagementLink: ep(e.paymentGateway, "SUBSCRIPTION_MANAGEMENT"),
                });
            let n = new Date(t.subscriptionPeriodStart);
            return (
                e.isBoostOnly || e.hasAnyPremiumGroup || (n = ea(n, r.unactivatedUnits)),
                i
                    ? v.intl.format(v.t.Vl3cED, { planName: v.intl.string(v.t.Ipxkog), renewalDate: n, price: s })
                    : v.intl.format(v.t.Q18lRK, { renewalDate: n, price: s })
            );
        }
    },
    getExpectedRenewalDate: er,
    extendDateWithUnconsumedFractionalPremium: ea,
    getUnactivatedFractionalPremiumDurationString: es,
    isSwitchingPlansDisabled: el,
    getSwitchingPlansDisabledMessage: eo,
    isNoneSubscription: h.m1,
    getPlanIdFromInvoice: function (e, t) {
        let { planId: n } = e;
        if (e.status === y.Dmq.CANCELED || e.status === y.Dmq.PAUSE_PENDING) return n;
        s()(null != t, "Expected invoicePreview");
        let i = t.invoiceItems.find((e) => {
            let { subscriptionPlanId: t } = e;
            return et(t);
        });
        return null == i ||
            (0, h.m1)(i.subscriptionPlanId) ||
            (null != e.renewalMutations && e.renewalMutations.planId !== e.planId)
            ? e.planId
            : i.subscriptionPlanId;
    },
    getStatusFromInvoice: function (e, t) {
        let { status: n } = e;
        if (e.status === y.Dmq.CANCELED || e.status === y.Dmq.PAUSE_PENDING) return n;
        s()(null != t, "Expected invoicePreview");
        let i = t.invoiceItems.find((e) => {
                let { subscriptionPlanId: t } = e;
                return et(t);
            }),
            r = e.isPurchasedExternally && null != e.renewalMutations;
        return ((null == i || (0, h.m1)(i.subscriptionPlanId)) && !r && (n = y.Dmq.CANCELED), n);
    },
    isBaseSubscriptionCanceled: ec,
    getPremiumGuildIntervalPrice: eE,
    hasAccountCredit: function (e) {
        return (
            null != e &&
            0 !== e.size &&
            Array.from(e).some((e) => {
                let { subscriptionPlanId: t, parentId: n, consumed: i } = e;
                return null != t && null != n && !i;
            })
        );
    },
    hasUnconsumedGiftForSubscriptionPlan: function (e, t) {
        return (
            null != e &&
            0 !== e.size &&
            null != t &&
            Array.from(e).some((e) => {
                let { subscriptionPlanId: n, parentId: i, consumed: r } = e;
                return null != n && null != i && !r && n === t;
            })
        );
    },
    getBillingReviewSubheader: ef,
    getIntervalForInvoice: eA,
    getPremiumPlanItem: x,
    getGuildBoostPlanItem: eS,
    isBoostOnlySubscription: eN,
    getPremiumSkuIdForSubscription: eC,
    getPremiumTypeFromSubscription: function (e) {
        if (null != e) {
            let t = x(e);
            if (null != t) return K(t.planId);
        }
    },
    getUnactivatedFractionalPremiumHours: eL,
    castPremiumSubscriptionAsSkuId: eR,
    calculateDiscountPercentageForPlan: eP,
    calculateYearlyPlanDollarSavingsAmount: eM,
    calculateYearlyPlanMonthlyRateAmount: eU,
    getDaysSincePremium: ew,
    getDaysRemainingUntilSubscriptionCurrentPeriodEnds: function (e) {
        return Math.max(1, Math.ceil((0, N.c_)(new Date(e.currentPeriodEnd), new Date())));
    },
    canUseAnimatedEmojis: A.wK,
    canUseEmojisEverywhere: A.vB,
    canUseSoundboardEverywhere: A.MK,
    canUseCustomCallSounds: A.tx,
    canUploadLargeFiles: A.ab,
    canUseBadges: A.QB,
    canUseHighVideoUploadQuality: A.hF,
    canEditDiscriminator: A.Vj,
    hasBoostDiscount: A.Hd,
    canUseAnimatedAvatar: A.iU,
    canInstallPremiumApplications: A.QS,
    canUseIncreasedMessageLength: A.JZ,
    canUseIncreasedGuildCap: A.hw,
    canRedeemPremiumPerks: A.zG,
    canUsePremiumProfileCustomization: A.tn,
    canUsePremiumAppIcons: A.CZ,
    canUsePremiumGuildMemberProfile: A.jE,
    canUseClientThemes: A.Zg,
    canStreamQuality: A.yF,
    canUseQuestOrbMultiplier: A.Sw,
    hasFreeBoosts: A.F6,
    canUseCustomStickersEverywhere: A.PL,
    canUseCustomBackgrounds: A.Qb,
    canUseCollectibles: A.Pi,
    canUseMonthlyOrbs: A.nm,
    canUseShopDiscounts: A._A,
    canUseMoreQuestOrbs: A.xd,
    formatPriceString: eO,
    StreamQuality: A.E2,
});
n.d(
    t,
    { CC: () => i.CC, EJ: () => A.EJ, TW: () => i.ki, YE: () => i.YE },
    {
        $Q: H,
        $Y: eN,
        $k: eu,
        Ay: eG,
        D8: W,
        Dd: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (e) {
                case L.PremiumTypes.TIER_0:
                    return t ? "Basic" : v.intl.string(v.t["t9uG/o"]);
                case L.PremiumTypes.TIER_1:
                    return t ? "Classic" : v.intl.string(v.t.FSOz78);
                case L.PremiumTypes.TIER_2:
                    return v.intl.string(v.t.lG6a5x);
            }
        },
        EL: x,
        Em: function (e) {
            return "isNitroLocked" in e;
        },
        FJ: Y,
        FY: eI,
        GX: function (e, t) {
            return eT(e, t, 1, L.JM);
        },
        Ge: eA,
        J$: ed,
        JM: k,
        Ke: function (e) {
            switch (e) {
                case L.Ff.MONTH:
                    return v.intl.string(v.t.FPybU7);
                case L.Ff.YEAR:
                    return v.intl.string(v.t.tfqrhj);
                case L.Ff.DAY:
                case L.Ff.WEEK:
                default:
                    throw Error("Unexpected interval");
            }
        },
        LE: function (e, t) {
            if (null != e && null != e.subscriptionTrial && e.subscriptionTrial.skuId === t) {
                let t = e.subscriptionTrial;
                return eI({ intervalType: t.interval, intervalCount: t.intervalCount });
            }
            return null;
        },
        L_: function (e) {
            let { planId: t, isGift: n, priceOptions: i, subscriptionPlan: r } = e,
                a = L.XE[t];
            if (null != r) {
                let e = eP(r, n, i);
                null != e && (a = e);
            }
            return a;
        },
        Mn: $,
        Nc: el,
        OU: function (e) {
            let { planId: t, additionalPlans: n } = e,
                i = (0, h.m1)(t) ? null : $(t),
                r = n?.find((e) => {
                    let { planId: t } = e;
                    return L.pW.has(t);
                }),
                a =
                    r?.planId === L.gD.PREMIUM_MONTH_GUILD
                        ? v.t.Pi5yMJ
                        : r?.planId === L.gD.PREMIUM_YEAR_GUILD
                          ? v.t.H4KPuV
                          : null,
                s = null != a ? v.intl.formatToPlainString(a, { num: r?.quantity }) : void 0;
            if (null != i && null != s)
                return v.intl.formatToPlainString(v.t.FN5T9r, { premiumDescription: i, premiumGuildDescription: s });
            if (null != i) return i;
            if (null != s) return s;
            throw Error("Subscription without premium or premium guild subscription");
        },
        Of: function (e, t) {
            return (0, i.ki)(e) || e_(t?.status);
        },
        Om: function (e, t, n) {
            return eT(e, n, t, L.pW);
        },
        PK: e_,
        Pg: eT,
        Pr: function (e, t, n) {
            let i = r.useMemo(
                () =>
                    null == t || null == t.checkoutContext || null == t.checkoutContext.available_plans
                        ? null
                        : t.checkoutContext.available_plans,
                [t],
            );
            return r.useMemo(
                () => ({
                    priceOptions: F(e, i),
                    planPricesLoading: null != e.currency && null != t && t.currency !== e.currency && null == n,
                }),
                [e, t, i, n],
            );
        },
        Q8: eo,
        RH: z,
        Rb: ey,
        Rr: eh,
        Tm: Q,
        To: ew,
        U8: function (e, t, n, i) {
            return (
                null === t && (s()(null !== e, "Subscription can't be null"), (t = [])),
                j(null !== e ? em(e, t) : eg(t), n, i)
            );
        },
        UC: j,
        Uf: function (e) {
            let t,
                { subscription: n, user: i, price: r, renewalInvoicePreview: a, fractionalPremiumInfo: l } = e,
                { planId: o, additionalPlans: u, renewalMutations: c } = n,
                _ = g.A.get(o);
            s()(null != _, "Missing plan");
            let E = Z(u),
                f = c?.additionalPlans != null ? Z(c.additionalPlans) : E,
                A = Math.max(0, E - f),
                h = f > 0 && A > 0,
                I = !1;
            if (!n.isPurchasedExternally && null == (t = r)) {
                let e = null;
                if (null != a) {
                    let t = a.invoiceItems.find((e) => L.pW.has(e.subscriptionPlanId));
                    null != t && (e = t.amount);
                }
                if (null == e) {
                    let t = h ? f : E;
                    try {
                        e = eE(n.planId, n.paymentSourceId, n.currency, i).amount * t;
                    } catch {
                        I = !0;
                    }
                }
                t = null != e ? (0, R.$g)(e, n.currency) : void 0;
            }
            let p = n.isPurchasedExternally || I,
                m = null != t ? (0, R.CE)(t, _.interval, _.intervalCount) : "",
                T = a?.taxInclusive ?? n.latestInvoice?.taxInclusive ?? !0;
            if (eu(n))
                return p
                    ? v.intl.format(v.t["3/WTrI"], { quantity: E })
                    : T
                      ? v.intl.format(v.t["0ozBSB"], { quantity: E, rate: m })
                      : v.intl.format(v.t["yjsv/s"], { quantity: E, rate: m });
            switch (n.status) {
                case y.Dmq.ACCOUNT_HOLD:
                    return p
                        ? v.intl.format(v.t.Nlf3nc, { quantity: E, boostQuantity: E })
                        : T
                          ? v.intl.format(v.t.oiRy7v, { quantity: E, boostQuantity: E, rate: m })
                          : v.intl.format(v.t["0QxOAi"], { quantity: E, boostQuantity: E, rate: m });
                case y.Dmq.PAUSE_PENDING:
                case y.Dmq.PAUSED:
                    if (null != l && !l.isFractionalPremiumActive) return v.intl.string(v.t.CduWAm);
                    return v.intl.format(v.t["5iud9s"], { quantity: E });
                case y.Dmq.PAST_DUE:
                    if (n.isBoostOnly)
                        return v.intl.format(v.t["d+0vwo"], {
                            endDate: (0, N.i$)(ei(n).expiresDate, "LL"),
                            onClick: () => {
                                (0, d.A)("https://support.discord.com/hc/articles/23082866222871");
                            },
                        });
                default:
                    if (h) {
                        if (p) return v.intl.format(v.t["krRy+d"], { activeQuantity: f, pendingQuantity: A });
                        let e = T ? v.t["4nc7+E"] : v.t.BmaudS;
                        return v.intl.format(e, { activeQuantity: f, pendingQuantity: A, rate: m });
                    }
                    return p
                        ? v.intl.format(v.t["5iud9s"], { quantity: E })
                        : T
                          ? v.intl.format(v.t.eDwrLA, { quantity: E, rate: m })
                          : v.intl.format(v.t.ijSDcI, { quantity: E, rate: m });
            }
        },
        VA: ev,
        XN: eU,
        Zb: function (e) {
            return null != e && e === L.gD.PREMIUM_GROUP_MONTH;
        },
        Zw: function (e) {
            switch (e) {
                case L.pe.TIER_0:
                    return v.intl.string(v.t["t9uG/o"]);
                case L.pe.TIER_1:
                    return v.intl.string(v.t.FSOz78);
                case L.pe.TIER_2:
                    return v.intl.string(v.t.lG6a5x);
            }
            let t = Error("Unsupported sku");
            throw ((0, S.pM)(t, { tags: { skuId: e } }), t);
        },
        _J: function (e) {
            let t = "interval_count" in e ? e.interval_count : e.intervalCount,
                n = B(e.id);
            return (0, R.CE)((0, R.$g)(n.amount, n.currency), e.interval, t);
        },
        _e: ea,
        aE: em,
        aZ: eC,
        bx: Z,
        e1: function (e) {
            var t, n;
            let i = L.Eg;
            if (null != (t = e) && "trialId" in t)
                switch (e.trialId) {
                    case L.Tt:
                        return L.h7;
                    case L.yo:
                        return L.CA;
                }
            else {
                n = e;
            }
            return i;
        },
        ee: eg,
        ff: ef,
        iv: eb,
        ji: ei,
        kX: es,
        ki: ec,
        l6: F,
        m6: K,
        mH: eR,
        nB: function (e) {
            var t, n, i;
            let r,
                a,
                {
                    renewalInvoicePreview: l,
                    renewalInvoiceWithEntitlementsPreview: o,
                    subscription: d,
                    planId: u,
                    includePremiumGuilds: c = !1,
                    showsActiveDiscount: _ = !1,
                    activeDiscountInfo: E,
                    hasFractionalPremiumWithSub: f = !1,
                    fractionalPremiumInfo: A,
                } = e,
                h = g.A.get(u);
            return (
                s()(null != h, "Missing plan"),
                q({
                    subscription: d,
                    planId: h.id,
                    price:
                        ((t = l),
                        (n = d),
                        (i = h),
                        (a =
                            null == (r = t.findInvoiceItemByPlanId(i.id))
                                ? B(i.id, !1, !1, { paymentSourceId: n.paymentSourceId, currency: n.currency }).amount
                                : r.amount),
                        (0, R.CE)((0, R.$g)(a, t.currency), i.interval, i.intervalCount)),
                    includePremiumGuilds: c,
                    showsActiveDiscount: _,
                    activeDiscountInfo: E,
                    renewalInvoiceWithoutEntitlementsPreview: l,
                    renewalInvoiceWithEntitlementsPreview: o,
                    hasFractionalPremiumWithSub: f,
                    fractionalPremiumInfo: A,
                })
            );
        },
        pb: V,
        qn: function (e) {
            let t = e.find((e) => !("id" in e)) ?? e.find((e) => L.JM.has(e.planId));
            if (null != t) {
                let n = g.A.get(t.planId);
                (s()(null != n, "Missing plan"),
                    (e = e.map((e) => {
                        if (e === t) return e;
                        let i = g.A.get(e.planId);
                        if (
                            (s()(null != i, "Missing plan"),
                            n.interval === i.interval && n.intervalCount === i.intervalCount)
                        )
                            return e;
                        let r = g.A.getForSkuAndInterval(i.skuId, n.interval, n.intervalCount);
                        return (s()(null != r, "Missing planForInterval"), { ...e, planId: r.id });
                    })));
            }
            return e;
        },
        re: function (e) {
            let { intervalType: t = L.WT.MONTH, intervalCount: n = 1, capitalize: i = !1 } = e;
            switch (t) {
                case L.WT.DAY:
                    if (n >= 7 && n % 7 == 0)
                        return i
                            ? v.intl.formatToPlainString(v.t.iVZYyl, { weeks: n / 7 })
                            : v.intl.formatToPlainString(v.t.EmoBD2, { weeks: n / 7 });
                    return i
                        ? v.intl.formatToPlainString(v.t.jzH70Z, { days: n })
                        : v.intl.formatToPlainString(v.t["k2UNz+"], { days: n });
                case L.WT.MONTH:
                    return i
                        ? v.intl.formatToPlainString(v.t.erUSmA, { months: n })
                        : v.intl.formatToPlainString(v.t.kridzK, { months: n });
                case L.WT.YEAR:
                    return i
                        ? v.intl.formatToPlainString(v.t.IfYQVC, { years: n })
                        : v.intl.formatToPlainString(v.t.PClsrw, { years: n });
                default:
                    throw Error("Unsupported interval duration.");
            }
        },
        sS: function (e, t, n) {
            let i,
                r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                a = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
            if (null != t)
                try {
                    i = B(e.id, !1, r, t, a);
                } catch {
                    i = k(e.id, !1, r, void 0, a);
                }
            else i = k(e.id, !1, r, void 0, a);
            let s = (0, R.$g)(i.amount, i.currency);
            return (e.currency !== D.Yr.USD && !0 === n && (s = s.concat("*")), s);
        },
        tS: function (e) {
            let { intervalType: t = L.WT.MONTH, intervalCount: n = 1, capitalize: i = !1 } = e;
            switch (t) {
                case L.WT.DAY:
                    if (n >= 7 && n % 7 == 0)
                        return i
                            ? v.intl.formatToPlainString(v.t.fRNBRX, { weeks: n / 7 })
                            : v.intl.formatToPlainString(v.t.EIpHEj, { weeks: n / 7 });
                    return i
                        ? v.intl.formatToPlainString(v.t["6Cdzoy"], { days: n })
                        : v.intl.formatToPlainString(v.t["kbBj/h"], { days: n });
                case L.WT.MONTH:
                    return i
                        ? v.intl.formatToPlainString(v.t.x5MgxS, { months: n })
                        : v.intl.formatToPlainString(v.t["4SEnCZ"], { months: n });
                case L.WT.YEAR:
                    return i
                        ? v.intl.formatToPlainString(v.t["h+63yl"], { years: n })
                        : v.intl.formatToPlainString(v.t["9DFiHk"], { years: n });
                default:
                    throw Error("Unsupported interval duration.");
            }
        },
        tW: ep,
        xq: et,
        y8: B,
        ys: function (e) {
            return et(e) || en(e);
        },
        z4: en,
        z_: eM,
    },
);
