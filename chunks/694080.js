var l = t(620632),
    i = t(554146),
    n = t(73153),
    u = t(826673),
    _ = t(446935),
    o = t(959165),
    a = t(594061),
    s = t(241572),
    f = t(129230),
    c = t(723702),
    d = t(856383),
    p = t(682901),
    E = t(652215);
function h() {
    let e = null;
    return ((0, c.m0)() ? (e = E.kM_.GOOGLE) : (0, c.un)() && (e = E.kM_.APPLE), e);
}
t.d(
    r,
    {},
    {
        Vn: async function () {
            n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
            try {
                let e = (await l.Bo.get({ url: E.Rsh.CHURN_USER_OFFER, rejectWithError: !0 })).body.offer ?? null,
                    r = null != e ? _.A.createFromServer(e) : null;
                return (
                    n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: r }),
                    { userDiscountOffer: r }
                );
            } catch (e) {
                n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
            }
        },
        _D: async function (e) {
            let r = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                t =
                    arguments.length > 2 && void 0 !== arguments[2]
                        ? arguments[2]
                        : { offerId: void 0, paymentGatewayOverride: void 0 },
                s = arguments.length > 3 ? arguments[3] : void 0,
                c = arguments.length > 4 ? arguments[4] : void 0;
            if (r) {
                n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
                try {
                    null != e && f.default.track(E.HAw.FETCH_USER_OFFER_STARTED, { call_location: e });
                    let { offerId: r, paymentGatewayOverride: g } = t,
                        R = void 0 !== g ? g : h(),
                        y = await l.Bo.post({
                            url: E.Rsh.USER_OFFER,
                            body:
                                null != R || null != r
                                    ? { payment_gateway: R, offer_id: r, allow_triggers: !0 }
                                    : { allow_triggers: !0 },
                            rejectWithError: !0,
                            retries: null != s ? s.retries : void 0,
                        }),
                        F = y.body.user_trial_offer ?? null,
                        S = y.body.user_discount_offer ?? null,
                        m = y.body.available_nudge;
                    if (null != r && null != S && S.discount_id !== r) {
                        let e = Error("Returned user discount offer does not match offer ID request parameter");
                        throw (d.A.captureException(e, { extra: { offer_id: r, user_discount_offer: S }, ...c }), e);
                    }
                    return (
                        null == F &&
                            (0, u.k8)(i.M.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING) &&
                            (0, a.xB)(i.M.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING),
                        n.h.dispatch({
                            type: "BILLING_USER_OFFER_FETCH_SUCCESS",
                            userTrialOffer: null == F ? null : o.A.createFromServer(F),
                            userDiscountOffer: null != S ? _.A.createFromServer(S) : null,
                            shouldTriggerOffer: y.body.should_trigger_offer ?? null,
                            offerCreated: !0 === y.body.offer_created,
                            availableNudge: m === p.M4.LARGE_FILE_UPLOADS || m === p.M4.CROSS_SERVER_EMOJI ? m : null,
                        }),
                        !0
                    );
                } catch (e) {
                    n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
                }
            }
            return !1;
        },
        qz: async function () {
            let e = null;
            try {
                let r = (await l.Bo.post({ url: E.Rsh.CHURN_USER_OFFER, rejectWithError: !0 })).body.offer ?? null;
                null != r &&
                    ((e = _.A.createFromServer(r)),
                    n.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: e }));
            } catch (e) {}
            return e;
        },
        sq: function (e, r, t) {
            if (!s.A.canTriggerUserOffer(e)) return;
            n.h.dispatch({ type: "BILLING_USER_OFFER_TRIGGER_ATTEMPT", triggerType: e });
            let i = t?.(),
                u = {
                    payment_gateway: h(),
                    trigger_type: e,
                    trigger_location_stack: r,
                    trigger_metadata: JSON.stringify(i),
                    trigger_uptime_app: s.A.getUptimeForTrigger(),
                };
            l.Bo.post({ url: E.Rsh.USER_OFFER_TRIGGER, body: u, rejectWithError: !0 }).then((r) => {
                let t = r.body,
                    l = t.offer?.user_trial_offer,
                    i = t.offer?.user_discount_offer;
                n.h.dispatch({
                    type: "BILLING_USER_OFFER_TRIGGER_SUCCESS",
                    triggerType: e,
                    retryAfter: t.retry_after,
                    triggerSuccess: t.trigger_success,
                    userTrialOffer: null != l ? o.A.createFromServer(l) : null,
                    userDiscountOffer: null != i ? _.A.createFromServer(i) : null,
                    offerCreated: !0 === t.offer_created,
                });
            });
        },
        u1: function (e, r) {
            let t = null == e || e.hasAcknowledged ? void 0 : e.id,
                i = null == r || r.hasAcknowledged() ? void 0 : r.id;
            if (void 0 !== t || void 0 !== i)
                return l.Bo.post({
                    url: E.Rsh.USER_OFFER_ACKNOWLEDGED,
                    body: { user_trial_offer_id: t, user_discount_offer_id: i },
                    oldFormErrors: !0,
                    rejectWithError: !1,
                })
                    .then((e) => {
                        let r = e.body.user_discount ?? null,
                            t = e.body.user_discount_offer ?? null,
                            l = e.body.user_trial_offer ?? null;
                        n.h.dispatch({
                            type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
                            userTrialOffer: null != l ? o.A.createFromServer(l) : null,
                            userDiscount: null != r ? _.A.createFromServer(r) : null,
                            userDiscountOffer: null != t ? _.A.createFromServer(t) : null,
                        });
                    })
                    .catch((e) => {
                        404 === e.status &&
                            n.h.dispatch({
                                type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
                                userTrialOffer: null,
                                userDiscount: null,
                                userDiscountOffer: null,
                            });
                    });
        },
    },
);
