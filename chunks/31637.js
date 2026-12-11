i.d(e, { x: () => tk, A: () => tD });
var l = i(477900),
    n = i(582128),
    s = i(503698),
    a = i.n(s),
    r = i(855986),
    o = i(534514),
    c = i(696986),
    u = i(866665),
    d = i(707554),
    m = i(123292),
    h = i(885574),
    x = i(331322),
    g = i(43990),
    f = i(683071),
    v = i(834730),
    j = i(241524),
    _ = i(915089),
    p = i(164956),
    b = i(615405),
    A = i(486020),
    N = i(500345),
    I = i(599941),
    E = i(697685),
    C = i(700206),
    S = i(320137),
    y = i(881288),
    T = i(417360),
    k = i(792105),
    P = i(35275),
    D = i(939249),
    L = i(377578),
    M = i(898612),
    R = i(232492),
    w = i(461859);
function G(t) {
    let { benefit: e, guildId: i } = t,
        n = (0, R.A)(i, e.ref_id),
        s = (0, l.jsx)(L.A, { guildId: i, emojiId: e.emoji_id, emojiName: e.emoji_name }),
        r =
            null != n
                ? (0, l.jsx)(D.D, {
                      className: w.__invalid_channelLink,
                      onClick: n.navigateToChannel,
                      "aria-label": n.ariaLabel,
                      role: "link",
                      children: (0, l.jsx)(v.E, {
                          variant: "body-md/medium",
                          color: "text-strong",
                          className: a()(w.UU, w.F$),
                          children: (0, M.A)(e),
                      }),
                  })
                : (0, l.jsx)(v.E, {
                      variant: "body-md/medium",
                      color: "text-strong",
                      className: w.UU,
                      children: (0, M.A)(e),
                  });
    return (0, l.jsxs)("div", {
        className: w.kL,
        children: [
            (0, l.jsxs)("div", {
                className: w.op,
                children: [
                    r,
                    (0, l.jsx)(v.E, {
                        color: "interactive-text-default",
                        variant: "body-sm/normal",
                        children: e.description,
                    }),
                ],
            }),
            (0, l.jsx)("div", { className: w.qq, children: s }),
        ],
    });
}
var U = i(724609),
    O = i(580630),
    F = i(23339),
    B = i(319060),
    V = i(2242);
let Y = (0, F.xI)(B.A.GUILD_ROLE_SUBSCRIPTION_CARD_BASIC_INFO_TIER_IMAGE_SIZE),
    K = (0, F.xI)(B.A.GUILD_ROLE_SUBSCRIPTION_CARD_BASIC_INFO_TIER_IMAGE_SIZE_MOBILE);
function W() {
    return (0, j.A)(V.Yl) ? K : Y;
}
var z = i(146587),
    X = i(149625);
function H(t) {
    let { listingName: e } = t;
    return (0, l.jsx)(o.D, {
        variant: "body-md/normal",
        color: "interactive-text-active",
        className: X.KR,
        children: e,
    });
}
function Z(t) {
    let { image: e } = t;
    return null == e ? null : (0, l.jsx)("img", { src: e, alt: "", className: X.ah });
}
function $(t) {
    let { listingId: e, isListingPublished: i } = t,
        n = W(),
        [s] = E.tx(e),
        [a] = E.lK(e, n),
        [r] = E.A_(e);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(H, { listingName: s }),
            (0, l.jsx)(Z, { image: a }),
            !i && (0, l.jsx)("div", { className: X.U0, children: (0, l.jsx)(U.k, {}) }),
            (0, l.jsx)(v.E, {
                variant: "heading-xl/semibold",
                className: X.Us,
                tag: "div",
                children: (0, O.$g)(r.price, r.currency),
            }),
            (0, l.jsx)(v.E, {
                variant: "body-xs/normal",
                color: "interactive-text-default",
                className: X.gV,
                children: z.intl.format(z.t.isLGyX, {
                    period: (0, N.cV)({ interval: r.interval, interval_count: r.interval_count }),
                }),
            }),
        ],
    });
}
var q = i(900797),
    Q = i(847374),
    J = i(422129);
function tt(t) {
    let { listingId: e, isListingPublished: i, expanded: n, onToggleExpanded: s } = t,
        a = W(),
        [r] = E.tx(e),
        [o] = E.lK(e, a),
        [c] = E.A_(e);
    return (0, l.jsxs)("div", {
        className: J.kL,
        children: [
            (0, l.jsx)(Z, { image: o }),
            (0, l.jsxs)("div", {
                className: J.nj,
                children: [
                    (0, l.jsx)(H, { listingName: r }),
                    (0, l.jsxs)("div", {
                        className: J.VS,
                        children: [
                            !i && (0, l.jsx)(U.k, {}),
                            (0, l.jsxs)(v.E, {
                                variant: "body-xs/normal",
                                className: J.Us,
                                children: [
                                    (0, O.$g)(c.price, c.currency),
                                    " ",
                                    z.intl.format(z.t.isLGyX, {
                                        period: (0, N.cV)({ interval: c.interval, interval_count: c.interval_count }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, l.jsx)(D.D, {
                onClick: s,
                children: n
                    ? (0, l.jsx)(q.ChevronSmallUpIcon, { size: "md", color: "currentColor", className: J.Rm })
                    : (0, l.jsx)(Q.ChevronSmallDownIcon, { size: "md", color: "currentColor", className: J.Rm }),
            }),
        ],
    });
}
var te = i(284009),
    ti = i.n(te),
    tl = i(536637),
    tn = i.n(tl),
    ts = i(73825),
    ta = i(688810),
    tr = i(202384),
    to = i(513461),
    tc = i(212455),
    tu = i(51758),
    td = i(857071),
    tm = i(589078),
    th = i(97352),
    tx = i(624456),
    tg = i(695825),
    tf = i(701273),
    tv = i(71393);
i(321073);
let tj = ["a", "b", "c", "d"];
function t_(t) {
    return t;
}
function tp(t, e) {
    let i = {},
        l = Math.min(t.length, tj.length);
    for (let n = 0; n < l; ++n) i[tj[n]] = (i, l) => e(t[n], l);
    return i;
}
class tb {
    items;
    constructor(t) {
        this.items = t;
    }
    asString() {
        return this.transformed(t_);
    }
    isEmpty() {
        return 0 === this.items.length;
    }
    transformed(t) {
        switch (this.items.length) {
            case 0:
                return "";
            case 1:
                return t(this.items[0], "");
            case 2:
                return z.intl.format(z.t.GENERIC_FORMATTED_LIST_TWO, tp(this.items, t));
            case 3:
                return z.intl.format(z.t.GENERIC_FORMATTED_LIST_THREE, tp(this.items, t));
            default:
                return z.intl.format(z.t.GENERIC_FORMATTED_LIST_FOUR, tp(this.items, t));
        }
    }
}
var tA = i(738245);
function tN(t) {
    let { onClose: e, listing: i, guildId: s } = t,
        a = (0, r.bG)([tv.A], () => tv.A.getGuild(s), [s]),
        c = (function (t) {
            let { includeFlairAsBenefit: e, listing: i, guildId: l } = t,
                s = 0,
                a = 0;
            for (let t of i.role_benefits.benefits) (0, N.B1)(t) ? (s += 1) : (0, N.b1)(t) && (a += 1);
            let r = i.role_id,
                o = (0, S.A)(l).filter((t) => t.roles.includes(r)).length;
            return n.useMemo(() => {
                let t = [];
                return (
                    !0 === e && t.push(z.intl.string(z.t.EhdV2x)),
                    0 !== s && t.push(z.intl.formatToPlainString(z.t["p/l+BI"], { channelCount: s })),
                    0 !== a && t.push(z.intl.formatToPlainString(z.t.eXP5vt, { benefitCount: a })),
                    0 !== o && t.push(z.intl.formatToPlainString(z.t.YjmQwW, { emojiCount: o })),
                    new tb(t)
                );
            }, [s, a, o, e]);
        })({ listing: i, guildId: s });
    return (0, l.jsxs)("div", {
        className: tA.RP,
        children: [
            (0, l.jsx)(o.D, {
                className: tA.RS,
                variant: "heading-lg/semibold",
                children: z.intl.format(z.t.I5dYFs, { serverName: a?.name, tierName: i.name }),
            }),
            !c.isEmpty() &&
                (0, l.jsx)(v.E, {
                    className: tA.sT,
                    variant: "body-sm/normal",
                    color: "text-default",
                    children: z.intl.format(z.t.TnhFHv, { benefits: c.asString() }),
                }),
            (0, l.jsxs)("div", {
                className: tA.o1,
                children: [
                    (0, l.jsx)(g.$, {
                        variant: "primary",
                        text: z.intl.string(z.t.WWvswD),
                        fullWidth: !0,
                        onClick: () => (0, tf.A)("role_sub_mweb_success_modal"),
                    }),
                    (0, l.jsx)(g.$, {
                        variant: "secondary",
                        text: z.intl.string(z.t.y84Dhr),
                        fullWidth: !0,
                        onClick: () => e(!0),
                    }),
                ],
            }),
        ],
    });
}
var tI = i(354033);
let tE = function (t, e, i, s) {
    let a,
        o = (0, r.bG)([td.A], () => td.A.isLurking(e)),
        c = (0, tu.H)(e),
        u = (0, r.bG)([tc.A], () => (null != e ? tc.A.getRequest(e) : null)),
        d = u?.applicationStatus === to.B5.SUBMITTED,
        m = t?.subscription_plans[0],
        h = m?.id,
        x = t?.published === !0,
        g = m?.sku_id,
        f = (0, r.bG)([th.A], () => (null != h ? th.A.get(h) : null)),
        { activeSubscription: v, activeSubscriptionPlanFromStore: _ } = (0, C.A)(i),
        p = null == v || null != _,
        b = (0, I.cY)(i, { includeSoftDeleted: !0 }).map((t) => t.subscription_plans[0].id),
        A = (0, tx.lJ)(v),
        N = null != A,
        E = !!v?.hasActiveTrial,
        { loading: S, getTrialPurchaseEligibility: y } = (function () {
            let [t, e] = n.useState(!1),
                [i, l] = n.useState(null);
            return {
                loading: t,
                error: i,
                getTrialPurchaseEligibility: n.useCallback(async (t, i, n) => {
                    (e(!0), l(null));
                    try {
                        return await (0, tg.KD)(t, i, n);
                    } catch (t) {
                        l(t);
                    } finally {
                        e(!1);
                    }
                }, []),
            };
        })(),
        T = (0, I.dL)(t?.id),
        { analyticsLocations: k } = (0, ta.Ay)(),
        P = v?.isPurchasedViaAppleGeneric,
        D = !o && null != f && p && !d && !N && !E && !P;
    d || (o && !c)
        ? (a = z.intl.string(z.t.pQK5ho))
        : A === h
          ? (a = z.intl.formatToPlainString(z.t.UlBRTl, {
                changeDate: null != v ? tn()(v.currentPeriodEnd).format("MMM DD, YYYY") : "",
            }))
          : N
            ? (a = z.intl.string(z.t.ePFYOS))
            : E
              ? (a = z.intl.string(z.t["0lPoT2"]))
              : P && (a = z.intl.string(z.t.cEMaCt));
    let L = (0, j.A)(V.Yl);
    n.useEffect(() => {
        x && null != g && (0, ts.ur)(g);
    }, [x, g]);
    let M = n.useCallback(async () => {
            let i, n;
            if (
                (ti()(null != t, "No subscription listing"),
                ti()(null != m, "No subscription plan"),
                ti()(x, "Cannot purchase this unpublished plan"),
                T?.active_trial != null)
            ) {
                let l = await y(e, t.id, T.active_trial.id);
                l?.is_eligible === !0 ? (i = T?.active_trial?.id) : (n = z.intl.string(z.t.vuvsK5));
            }
            !(function (t) {
                let {
                    initialPlanId: e,
                    activeSubscription: i,
                    onClose: l,
                    analyticsObject: n,
                    analyticsLocations: s,
                    skuId: a,
                    listing: r,
                    guildId: o,
                    trialId: c,
                    analyticsLocation: u,
                    renderPurchaseConfirmation: d,
                    planGroup: m,
                    reviewWarningMessage: h,
                } = t;
                tm.UnifiedCheckoutFlowManagerSingletons[tm.CL.GUILD_ROLE_CHECKOUT]
                    .get()
                    .openCheckoutModal({
                        checkoutConfiguration: { skuId: a, activeSubscription: i },
                        sharedCheckoutParams: { initialPlanId: e, trialId: c, planGroup: m, reviewWarningMessage: h },
                        unifiedCheckoutProviderProps: { analyticsLocations: s },
                        forwardedPaymentModalProps: { analyticsObject: n, analyticsLocation: u },
                        checkoutHandlers: { onClose: l },
                        modalAPIOptions: { modalKey: "guild-role-subscription-payment-modal" },
                        tenantParams: { listing: r, guildId: o, renderPurchaseConfirmation: d },
                    });
            })({
                activeSubscription: v,
                trialId: i,
                analyticsLocations: k,
                analyticsLocation: s,
                initialPlanId: m.id,
                skuId: m.sku_id,
                planGroup: b,
                renderPurchaseConfirmation: (i, n) =>
                    L
                        ? (0, l.jsx)(tN, { listing: t, onClose: n, guildId: e })
                        : (0, l.jsx)(tI.X, { listing: t, onClose: n, guildId: e }),
                reviewWarningMessage: n,
                listing: t,
                guildId: e,
            });
        }, [x, t, m, v, b, e, k, s, y, T, L]),
        R = n.useCallback(() => {
            (0, tr.Ze)(e);
        }, [e]);
    return { openModal: c ? R : M, canOpenModal: D, cannotOpenReason: a, isCheckingTrialEligibility: S };
};
var tC = i(652215),
    tS = i(998535);
function ty(t) {
    let { benefits: e, header: i, guildId: s } = t,
        [a, r] = n.useState(!1),
        u = a ? e : e.slice(0, 5),
        d = e.length > 5,
        m = e.length - 5,
        h = z.intl.formatToPlainString(z.t.XSdy72, { numTruncated: m }),
        x = (0, _.GV)();
    return 0 === e.length
        ? null
        : (0, l.jsxs)("div", {
              className: tS.uO,
              children: [
                  (0, l.jsx)(o.D, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: tS.bV,
                      id: x,
                      children: i,
                  }),
                  (0, l.jsx)(c.h, { size: 12 }),
                  (0, l.jsx)("ul", {
                      className: tS.Pp,
                      "aria-labelledby": x,
                      children: u.map((t, e) =>
                          (0, l.jsx)("li", { children: (0, l.jsx)(G, { guildId: s, benefit: t }, (0, N.nh)(t)) }, e),
                      ),
                  }),
                  d &&
                      (0, l.jsx)(tP, {
                          isViewAll: a,
                          onToggle: function () {
                              return r((t) => !t);
                          },
                          showMoreText: h,
                      }),
              ],
          });
}
function tT(t) {
    let { guildId: e, listingId: i } = t,
        n = (0, S.A)(e),
        [s] = E.UN(i, e),
        a = n.filter((t) => s.has(t.id));
    return 0 === a.length
        ? null
        : (0, l.jsxs)("div", {
              className: tS.uO,
              children: [
                  (0, l.jsx)(o.D, {
                      variant: "body-xs/semibold",
                      color: "text-default",
                      className: tS.bV,
                      children: z.intl.format(z.t.NAnXEo, { count: a.length }),
                  }),
                  (0, l.jsx)(c.h, { size: 12 }),
                  (0, l.jsx)("div", {
                      className: tS.vX,
                      children: a.map((t, e) =>
                          (0, l.jsx)(
                              u.m,
                              {
                                  text: t.name,
                                  "aria-label": !1,
                                  children: (0, l.jsx)("img", {
                                      className: tS.x6,
                                      src: A.Ay.getEmojiURL({ id: t.id, animated: t.animated, size: 24 }),
                                      width: 24,
                                      height: 24,
                                      alt: t.name,
                                  }),
                              },
                              t.id ?? e,
                          ),
                      ),
                  }),
              ],
          });
}
function tk(t) {
    let { listingId: e, guildId: i, className: n } = t,
        s = (0, y.A)(i, e),
        [r] = E.lZ(e),
        u = (0, T.A)(r),
        [m] = E.$O(e),
        h = E.It(e, i),
        [x] = E.UN(e, i);
    return null == s && 0 === u.length && 0 === m.length && 0 === x.size
        ? null
        : (0, l.jsxs)("div", {
              className: a()(tS.bp, n),
              children: [
                  null != s &&
                      (0, l.jsxs)(d.F, {
                          component: (0, l.jsx)(o.D, {
                              variant: "body-xs/semibold",
                              color: "text-default",
                              className: tS.bV,
                              children: z.intl.string(z.t.FJZmYx),
                          }),
                          children: [
                              (0, l.jsx)(c.h, { size: 8 }),
                              (0, l.jsx)(k.A, { role: h, guildId: i, className: tS.gP }),
                          ],
                      }),
                  (0, l.jsx)(ty, { header: z.intl.string(z.t.LtfhAj), benefits: u, guildId: i }),
                  (0, l.jsx)(ty, { header: z.intl.string(z.t["8oxWpO"]), benefits: m, guildId: i }),
                  (0, l.jsx)(tT, { guildId: i, listingId: e }),
              ],
          });
}
function tP(t) {
    let { onToggle: e, isViewAll: i, showMoreText: n } = t,
        s = i ? z.intl.string(z.t["r/xxPU"]) : n;
    return (0, l.jsx)(m.Q, { text: s, onClick: e, textVariant: "body-xs/medium", variant: "secondary" });
}
let tD = function (t) {
    let e,
        { listingId: i, guildId: s, groupListingId: o, analyticsLocation: c } = t,
        m = (0, I.dB)(i),
        { openModal: _, canOpenModal: A, cannotOpenReason: S, isCheckingTrialEligibility: y } = tE(m, s, o, c),
        T = (0, r.bG)([b.A], () => b.A.isSyncing),
        { activeSubscription: k, activeSubscriptionListing: D } = (0, C.A)(o),
        L = D?.id === i,
        M = k?.status === tC.Dmq.CANCELED,
        [R, w] = n.useState(!1),
        [G, U] = n.useState(!1),
        O = n.useCallback((t) => {
            let e = !1;
            (null != t && (e = t.scrollHeight - t.clientHeight > 1), U(e));
        }, []),
        [F] = E.tx(i),
        [B] = E.I8(i),
        [Y] = E.V_(i),
        [K] = E.hh(i),
        W =
            ((e = (0, I.dL)(i)),
            n.useMemo(
                () =>
                    null != e &&
                    (null == e.max_num_active_trial_users ||
                        e.max_num_active_trial_users > (e.num_active_trial_users ?? 0)),
                [e],
            )),
        X = null != Y && null == k && W,
        H = (0, j.A)(V.Yl),
        [Z, q] = n.useState(!1),
        Q = Z || !H,
        J = (0, r.bG)([p.A], () => p.A.isViewingServerShop(s)),
        te = m?.published === !0,
        ti = m?.soft_deleted === !0,
        tl = z.intl.string(z.t.KzmEA9);
    return (te || J) && !ti
        ? (0, l.jsxs)("article", {
              className: tS.kL,
              "aria-label": F,
              children: [
                  X &&
                      (0, l.jsxs)("div", {
                          className: a()(tS.G_, tS.rF),
                          children: [
                              z.intl.format(z.t.L2ouip, {
                                  trialPeriodDuration: (0, N.Gg)({
                                      interval: Y.interval,
                                      interval_count: Y.interval_count,
                                  }),
                              }),
                              (0, l.jsx)(u.m, {
                                  text: z.intl.formatToPlainString(z.t.FYyR4o, { activeTrialUserLimit: K ?? 0 }),
                                  children: (0, l.jsx)(h.CircleInformationIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: tS.Xz,
                                  }),
                              }),
                          ],
                      }),
                  (0, l.jsxs)("div", {
                      className: X ? void 0 : tS.e1,
                      children: [
                          (0, l.jsxs)("div", {
                              className: tS.Og,
                              children: [
                                  H
                                      ? (0, l.jsx)(tt, {
                                            listingId: i,
                                            isListingPublished: te,
                                            expanded: Q,
                                            onToggleExpanded: function () {
                                                return q((t) => !t);
                                            },
                                        })
                                      : (0, l.jsx)($, { listingId: i, isListingPublished: te }),
                                  Q &&
                                      (0, l.jsxs)(x.B, {
                                          gap: 16,
                                          children: [
                                              H && (0, l.jsx)("div", { className: tS.yF }),
                                              L
                                                  ? (0, l.jsx)(g.$, {
                                                        disabled: !0,
                                                        fullWidth: !0,
                                                        variant: M ? "secondary" : "primary",
                                                        text: M ? z.intl.string(z.t.iKHmu0) : z.intl.string(z.t.XvAuMo),
                                                    })
                                                  : (0, l.jsxs)(l.Fragment, {
                                                        children: [
                                                            A || null == S
                                                                ? null
                                                                : (0, l.jsx)("div", {
                                                                      className: tS.Ht,
                                                                      children: (0, l.jsx)(f.w, {
                                                                          type: "info",
                                                                          message: S,
                                                                          role: "status",
                                                                      }),
                                                                  }),
                                                            (0, l.jsx)(g.$, {
                                                                fullWidth: !0,
                                                                text: z.intl.string(z.t.fM5ZsX),
                                                                disabled: !A || T,
                                                                loading: y,
                                                                onClick: _,
                                                                icon: P.A,
                                                                variant: "primary",
                                                            }),
                                                        ],
                                                    }),
                                              (0, l.jsxs)(x.B, {
                                                  gap: 8,
                                                  align: "center",
                                                  children: [
                                                      (0, l.jsx)(v.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-default",
                                                          className: a()((!G || !R) && tS.Zp),
                                                          children: (0, l.jsx)("div", { ref: O, children: B }),
                                                      }),
                                                      G &&
                                                          (0, l.jsx)(tP, {
                                                              isViewAll: R,
                                                              onToggle: function () {
                                                                  return w((t) => !t);
                                                              },
                                                              showMoreText: tl,
                                                          }),
                                                  ],
                                              }),
                                          ],
                                      }),
                              ],
                          }),
                          Q && (0, l.jsx)(d.F, { children: (0, l.jsx)(tk, { listingId: i, guildId: s }) }),
                      ],
                  }),
              ],
          })
        : null;
};
