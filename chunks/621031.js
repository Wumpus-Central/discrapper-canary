n.d(t, { A: () => k });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(284009),
    o = n.n(a),
    u = n(855986),
    c = n(192308),
    d = n(43990),
    g = n(28863),
    m = n(289873),
    A = n(834730),
    h = n(331322),
    E = n(683071),
    S = n(391048),
    f = n(158032),
    p = n(362111),
    b = n(506426),
    x = n(637141),
    T = n(136857),
    I = n(688810),
    _ = n(669815),
    y = n(351906),
    N = n(97352),
    C = n(927578),
    v = n(83617),
    j = n(615396),
    O = n(543767),
    D = n(198317),
    P = n(793574),
    R = n(166532),
    L = n(778705);
function U(e) {
    let { dropdownProps: t, subscription: n, openInvoice: s } = e,
        { analyticsLocations: l } = (0, I.Ay)(P.A.SUBSCRIPTION_DETAILS);
    return null == s
        ? (0, i.jsx)(x.Ay, { ...t, disabled: !0 })
        : (0, i.jsx)(x.Ay, {
              ...t,
              onChange: (e) => {
                  null != e &&
                      (0, L.A)({
                          initialPlanId: n.planIdFromItems,
                          openInvoiceId: s.id,
                          analyticsLocations: l,
                          initialPaymentSourceId: e.id,
                      });
              },
              onPaymentSourceAdd: () => {
                  (0, L.A)({
                      initialPlanId: n.planIdFromItems,
                      openInvoiceId: s.id,
                      analyticsLocations: l,
                      startingStepOverride: R.pn.ADD_PAYMENT_STEPS,
                  });
              },
          });
}
var G = n(652215),
    M = n(146587),
    w = n(153345),
    V = n(938442);
function k(e) {
    let {
            subscription: t,
            onPaymentSourceAdded: l,
            highlightAddPaymentMethodButton: a,
            analyticsLocation: P,
            currentInvoicePreview: R,
            disabled: L = !1,
            openInvoice: k,
            isBrandRefresh: F = !1,
            ref: W,
        } = e,
        B = (0, u.bG)([y.A], () => y.A.hidePersonalInformation),
        {
            validPaymentSources: z,
            hasFetchedPaymentSources: H,
            hasFetchedSubscriptionPlans: Y,
            hasFetchError: K,
        } = (0, D.A)(t, R),
        { analyticsLocations: q } = (0, I.Ay)(),
        [X, Z] = s.useState(!1),
        [Q, J] = s.useState(null),
        [$, ee] = s.useState(t.currency);
    async function et(e, n, i) {
        (Z(!0), J(null));
        try {
            (null == e ? await f.r6(t, n, i, q, P) : await f.uK(t, e, i, q, P), ee(n));
        } catch (e) {
            J(e instanceof T.Ay ? e : new T.Ay(e));
        } finally {
            Z(!1);
        }
    }
    async function en(e, s, l) {
        (Z(!0), J(null));
        try {
            var r, a;
            let o = await (0, O.OQ)({
                    subscriptionId: t.id,
                    paymentSourceId: e?.id,
                    renewal: !0,
                    currency: null != e ? void 0 : s,
                    analyticsLocations: q,
                    analyticsLocation: P,
                }),
                u = { amount: o.subtotal, currency: o.currency };
            R.currency !== o.currency || R.total !== o.total
                ? await ((r = o),
                  (a = () => l(e, o.currency, u)),
                  new Promise((e, t) => {
                      let s = !1;
                      function l() {
                          s || e();
                      }
                      !(async function () {
                          try {
                              await (0, c.mM)(
                                  async () => {
                                      let { default: o } = await n.e(771678).then(n.bind(n, 760941));
                                      return (n) =>
                                          (0, i.jsx)(o, {
                                              newInvoice: r,
                                              onConfirm: async () => {
                                                  s = !0;
                                                  try {
                                                      (await a(), e());
                                                  } catch (e) {
                                                      t(e);
                                                  }
                                              },
                                              onCancel: l,
                                              modalProps: n,
                                          });
                                  },
                                  { onCloseCallback: l },
                              );
                          } catch (e) {
                              t(e);
                          }
                      })();
                  }))
                : await l(e, o.currency, u);
        } catch (e) {
            J(e instanceof T.Ay ? e : new T.Ay(e));
        } finally {
            Z(!1);
        }
    }
    async function ei(e) {
        (Z(!0), J(null));
        let n = (0, v.c_)(e.id, (0, j.MP)(t));
        l?.(e.id);
        try {
            (await n, await en(e, void 0, et));
        } catch (e) {
            (J(e instanceof T.Ay ? e : new T.Ay(e)), Z(!1));
        }
    }
    let es = () => {
            (0, c.mM)(
                async () => (e) => (0, i.jsx)(p.default, { ...e, onAddPaymentSource: ei, analyticsLocation: P }),
                {
                    onCloseCallback: () => {
                        (0, S.ET)();
                    },
                    onCloseRequest: G.tEg,
                },
            );
        },
        el = s.useRef(null);
    if (
        (s.useImperativeHandle(W, () => ({
            openManagePayment() {
                if (t.isPurchasedExternally) return;
                if (0 === z.length) return void es();
                let e = el.current;
                if (null == e) return;
                e.scrollIntoView({ block: "center" });
                let n = e.querySelector('[role="combobox"]');
                (n?.focus(), n?.click());
            },
        })),
        t.isPurchasedExternally)
    ) {
        let e;
        return (
            o()(null != t.paymentGateway, "Expected payment gateway when managed externally"),
            (e = (0, C.tW)(t.paymentGateway, "PAYMENT_SOURCE_MANAGEMENT")),
            (0, i.jsx)(g.Anchor, {
                href: e,
                useDefaultUnderlineStyles: !1,
                className: w.uZ,
                children: (0, i.jsx)(d.$, { variant: "secondary", text: M.intl.string(M.t.SgX7Ra), fullWidth: !0 }),
            })
        );
    }
    if ((!H && !K) || !Y) return (0, i.jsx)(m.y, {});
    if (z.length > 0) {
        let e,
            n,
            s = N.A.get(t.planIdForCurrencies);
        o()(null != s, "Unable to fetch plan");
        let l = null != R.checkoutContext ? R.checkoutContext.allowed_currencies : null,
            a = null != l && l.length > 0 ? l : (0, v._w)(s, t.paymentSourceId, !1),
            u = null != t.paymentSourceId ? z.find((e) => e.id === t.paymentSourceId) : null,
            c = u?.type === G.hes.TDS_WALLET,
            d = (0, i.jsx)(b.A, {
                label: M.intl.string(M.t["0YjaXf"]),
                selectedCurrency: $,
                currencies: a,
                onChange: (e) => {
                    en(void 0, e, et);
                },
            });
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    ref: el,
                    children:
                        ((n = {
                            prependOption:
                                null == (e = t.paymentSourceId)
                                    ? { label: M.intl.string(M.t.iA5vA1), value: null }
                                    : null,
                            paymentSources: z,
                            hidePersonalInformation: B,
                            selectedPaymentSourceId: e,
                            onChange: async function (e) {
                                null != e && (await en(e, void 0, et));
                            },
                            onPaymentSourceAdd: es,
                            dropdownLoading: X,
                            disabled: L,
                            paymentGatewayRestrictions: t.eligiblePaymentGateways,
                        }),
                        t.status === G.Dmq.PAST_DUE && t.isPremium
                            ? (0, i.jsx)(U, { dropdownProps: n, subscription: t, openInvoice: k ?? null })
                            : (0, i.jsx)(x.Ay, { ...n })),
                }),
                null != Q
                    ? (0, i.jsx)(A.E, {
                          variant: "body-sm/normal",
                          color: "text-feedback-critical",
                          role: "alert",
                          children: Q.message,
                      })
                    : null,
                null == t.paymentSourceId || c
                    ? null
                    : (0, i.jsx)(b.f, {
                          currencies: a,
                          children: F
                              ? (0, i.jsx)(h.B, {
                                    direction: "horizontal",
                                    align: "center",
                                    gap: 0,
                                    className: w.Gl,
                                    children: d,
                                })
                              : (0, i.jsx)("div", { className: r()(w.Gl, V.Uu, V.Hu), children: d }),
                      }),
            ],
        });
    }
    if (!K)
        return (0, i.jsx)(d.$, {
            fullWidth: !0,
            variant: a ? "primary" : "secondary",
            onClick: es,
            text: M.intl.string(M.t.CpOiEO),
        });
    return F
        ? null
        : (0, i.jsxs)(h.B, {
              direction: "vertical",
              align: "start",
              gap: 8,
              children: [
                  (0, i.jsx)(E.w, { type: "critical", message: M.intl.string(M.t["5mlOCW"]), role: "alert" }),
                  (0, i.jsx)(d.$, {
                      variant: "secondary",
                      onClick: () => (0, _.$o)(),
                      text: M.intl.string(M.t["5911Lb"]),
                  }),
              ],
          });
}
