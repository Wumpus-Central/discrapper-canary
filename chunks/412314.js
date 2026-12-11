var i = e(477900),
    r = e(582128),
    l = e(289873),
    a = e(403581),
    s = e(617020),
    o = e(834730),
    u = e(136857),
    c = e(927578),
    d = e(816252),
    m = e(473702),
    f = e(916974),
    p = e(682901),
    y = e(652215),
    P = e(483769),
    h = e(146587),
    x = e(871710),
    g = e(303930),
    C = e(398932);
e.d(
    n,
    {},
    {
        M: () => {
            let t,
                {
                    transitionState: n,
                    onClose: e,
                    premiumType: v,
                    isPremiumGroupContinuation: E,
                    premiumSubscription: b,
                    setStep: D,
                    applyOffer: j,
                    churnUserDiscountOffer: N,
                    discountedPrice: S,
                    fullPrice: A,
                } = (0, f.X)(),
                [T, I] = (0, r.useState)(!1),
                [M, L] = (0, r.useState)(null);
            if (null === N || null === S) return (0, i.jsx)("div", { className: x.dc, children: (0, i.jsx)(l.y, {}) });
            let O = v === p.PremiumTypes.TIER_2,
                R = N.discount.amount;
            t = E
                ? h.intl.formatToPlainString(P.default.bu24P7, { percent: R })
                : b.status === y.Dmq.CANCELED
                  ? h.intl.string(h.t["2Otzti"])
                  : h.intl.formatToPlainString(h.t.q9Vxu4, { percent: R });
            let k = [
                { text: h.intl.string(h.t.zl7LZp), onClick: () => e(), variant: "secondary", disabled: T },
                {
                    text: h.intl.string(h.t.CKSuZJ),
                    onClick: () =>
                        (async function () {
                            if (null === N) return void L(new u.Ay("", u.Ay.ErrorCodes.UNKNOWN));
                            (I(!0), L(null));
                            try {
                                (await j(), D(m.g.DISCOUNT_APPLIED));
                            } catch (t) {
                                L(t instanceof u.Ay ? t : new u.Ay(t));
                            } finally {
                                I(!1);
                            }
                        })(),
                    variant: "primary",
                    icon: a.NitroWheelIcon,
                    loading: T,
                    disabled: T,
                },
            ];
            return (0, i.jsxs)(s.k, {
                graphic: { type: "image", src: O ? C.A : g },
                gradientColor: O ? "nitro-pink" : "nitro-green",
                transitionState: n,
                title: t,
                actions: k,
                onClose: async () => e(),
                children: [
                    (0, i.jsx)("div", {
                        className: x.TA,
                        children: (0, i.jsx)(d._, { userDiscountOffer: N, offerState: d.b.CONFIRMING }),
                    }),
                    (0, i.jsx)("div", {
                        className: x.V6,
                        children: (0, i.jsx)(o.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children:
                                b.status === y.Dmq.CANCELED
                                    ? h.intl.format(h.t.mY3ysK, {
                                          discountedPrice: S,
                                          billingPeriod: (0, c.Ke)(N.discount.intervalType),
                                          numMonths: N.discount.intervalCount,
                                          fullPrice: A,
                                          paidURL: y.X7G.PAID_TERMS,
                                      })
                                    : h.intl.format(h.t.hrGTjG, {
                                          discountedPrice: S,
                                          billingPeriod: (0, c.Ke)(N.discount.intervalType),
                                          numMonths: N.discount.intervalCount,
                                          fullPrice: A,
                                          helpdeskArticle: y.X7G.PAID_TERMS,
                                      }),
                        }),
                    }),
                    null != M
                        ? (0, i.jsx)(o.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: M.message,
                          })
                        : null,
                ],
            });
        },
    },
);
