l.d(n, { default: () => S });
var a = l(477900),
    e = l(582128),
    i = l(646514),
    r = l(404938),
    s = l(331322),
    o = l(738188),
    u = l(834730),
    d = l(858899),
    c = l(95477),
    g = l(289873),
    f = l(580630),
    m = l(465323),
    h = l(855986),
    p = l(389462),
    x = l(899847),
    b = l(695515),
    y = l(361157),
    C = l(300538),
    k = l(564382),
    v = l(146587),
    j = l(681364);
function S(t) {
    let { transitionState: n, onClose: l, teenId: S } = t,
        {
            isLoaded: E,
            amountInput: A,
            handleAmountChange: N,
            currency: w,
            currencySymbol: B,
            isClearingCap: L,
            isOverspending: M,
            canSave: P,
            isSubmitting: T,
            renewalDate: F,
            monthlySpend: D,
            save: G,
        } = (function (t, n) {
            let l = p.fD.useControlledSetting(t),
                a = (0, h.bG)([b.A], () => b.A.getSpendingLimit()),
                i = (0, h.bG)([b.A], () => b.A.getMonthlyPurchases()?.total_amount ?? null),
                r = (l?.currency ?? a?.currency ?? "usd").toLowerCase(),
                s = m.yR[r] ?? 2,
                o = e.useMemo(() => (0, y.Qn)(r), [r]),
                u = e.useMemo(y.o3, []),
                d = e.useRef(!1),
                c = (0, C.A)(t, () => {
                    ((d.current = !0), n());
                });
            e.useEffect(
                () => () => {
                    d.current && x.Ay.showTeenSettingsLoadErrorToast();
                },
                [],
            );
            let [g, f] = e.useState(null),
                k = g ?? (null == l ? "" : String(Math.trunc(l.amount / 10 ** s))),
                v = e.useCallback((t) => f((0, y.cU)(t)), []),
                j = "" === k && null != l,
                S = parseFloat(k),
                E = !Number.isNaN(S) && S >= 0,
                A = c && (j || E),
                N = (0, y.CF)(g, l?.amount ?? null, s),
                w = null != i && i > 0 && null != N && N <= i,
                [B, L] = e.useState(!1),
                M = e.useCallback(async () => {
                    if (A) {
                        L(!0);
                        try {
                            j
                                ? await p.fD.updateControlledSetting(t, null)
                                : null != N && (await p.fD.updateControlledSetting(t, { amount: N, currency: r }));
                        } finally {
                            L(!1);
                        }
                    }
                }, [A, j, N, t, r]);
            return {
                isLoaded: c,
                amountInput: k,
                handleAmountChange: v,
                currency: r,
                currencySymbol: o,
                isClearingCap: j,
                isOverspending: w,
                canSave: A,
                isSubmitting: B,
                renewalDate: u,
                monthlySpend: i,
                save: M,
            };
        })(S, l);
    async function I() {
        try {
            (await G(), (0, d.P0)({ text: v.intl.string(k.default["2WKfG1"]), variant: "success" }), l());
        } catch {
            (0, d.P0)({ text: v.intl.string(k.default.Wu8BK2), variant: "critical" });
        }
    }
    let R = { variant: "secondary", text: v.intl.string(v.t["ETE/oC"]), onClick: l, disabled: T },
        W = L
            ? {
                  variant: "critical-primary",
                  text: v.intl.string(k.default.JZDGJ8),
                  onClick: I,
                  disabled: T,
                  loading: T,
              }
            : { text: v.intl.string(v.t["R3BPH+"]), onClick: I, disabled: !P || T, loading: T },
        _ = null != D && D > 0 ? (0, f.$g)(D, w) : null;
    return (0, a.jsx)(r.a, {
        transitionState: n,
        onClose: l,
        title: v.intl.string(k.default.oBkFiL),
        subtitle: v.intl.string(k.default.IFguF2),
        actions: E ? [R, W] : [R],
        children: E
            ? (0, a.jsxs)(s.B, {
                  gap: 8,
                  children: [
                      (0, a.jsx)(u.E, { variant: "body-sm/semibold", children: v.intl.string(k.default.gMeekL) }),
                      (0, a.jsx)(u.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: v.intl.formatToPlainString(k.default.IWdrfp, { date: F }),
                      }),
                      (0, a.jsx)("div", {
                          className: M ? j.B : void 0,
                          children: (0, a.jsx)(c.k, {
                              label: v.intl.string(k.default.gMeekL),
                              hideLabel: !0,
                              value: A,
                              onChange: N,
                              leading: A.length > 0 ? B : void 0,
                              placeholder: v.intl.string(k.default.YEnpaj),
                              inputMode: "numeric",
                          }),
                      }),
                      null == _
                          ? null
                          : M
                            ? (0, a.jsxs)(s.B, {
                                  direction: "horizontal",
                                  gap: 6,
                                  align: "start",
                                  children: [
                                      (0, a.jsx)(o.WarningIcon, {
                                          size: "sm",
                                          color: i.A.colors.ICON_FEEDBACK_WARNING,
                                      }),
                                      (0, a.jsx)(u.E, {
                                          variant: "body-sm/normal",
                                          className: j.i,
                                          children: v.intl.formatToPlainString(k.default.Tk6x4X, {
                                              amount: _,
                                              date: F,
                                          }),
                                      }),
                                  ],
                              })
                            : (0, a.jsx)(u.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: v.intl.formatToPlainString(k.default.pfAlRY, { amount: _ }),
                              }),
                  ],
              })
            : (0, a.jsx)(g.y, {}),
    });
}
