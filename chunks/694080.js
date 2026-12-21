var i = n(620632),
    r = n(554146),
    a = n(73153),
    s = n(826673),
    l = n(446935),
    o = n(959165),
    d = n(594061),
    u = n(875112),
    c = n(129230),
    _ = n(723702),
    E = n(856383),
    f = n(682901),
    A = n(652215);
function h() {
    return (0, _.m0)() ? A.kM_.GOOGLE : (0, _.un)() ? A.kM_.APPLE_ADVANCED_COMMERCE : null;
}
n.d(
    t,
    {},
    {
        Vn: async function () {
            a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
            try {
                let e = (await i.Bo.get({ url: A.Rsh.CHURN_USER_OFFER, rejectWithError: !0 })).body.offer ?? null,
                    t = null != e ? l.A.createFromServer(e) : null;
                return (
                    a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: t }),
                    { userDiscountOffer: t }
                );
            } catch (e) {
                a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
            }
        },
        _D: async function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : { offerId: void 0 },
                u = arguments.length > 3 ? arguments[3] : void 0,
                _ = arguments.length > 4 ? arguments[4] : void 0;
            if (t) {
                a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_START" });
                try {
                    null != e && c.default.track(A.HAw.FETCH_USER_OFFER_STARTED, { call_location: e });
                    let { offerId: t } = n,
                        I = h(),
                        p =
                            (
                                await i.Bo.post({
                                    url: A.Rsh.USER_OFFER,
                                    body:
                                        null != I || null != t
                                            ? { payment_gateway: I, offer_id: t, allow_triggers: !0 }
                                            : { allow_triggers: !0 },
                                    rejectWithError: !0,
                                    retries: null != u ? u.retries : void 0,
                                })
                            ).body ?? {},
                        m = p.user_trial_offer ?? null,
                        g = p.user_discount_offer ?? null,
                        T = p.available_nudge;
                    if (null != t && null != g && g.discount_id !== t) {
                        let e = Error("Returned user discount offer does not match offer ID request parameter");
                        throw (E.A.captureException(e, { extra: { offer_id: t, user_discount_offer: g }, ..._ }), e);
                    }
                    return (
                        null == m &&
                            (0, s.k8)(r.M.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING) &&
                            (0, d.xB)(r.M.NAGBAR_NOTICE_PREMIUM_TIER_TWO_TRIAL_ENDING),
                        a.h.dispatch({
                            type: "BILLING_USER_OFFER_FETCH_SUCCESS",
                            userTrialOffer: null == m ? null : o.A.createFromServer(m),
                            userDiscountOffer: null != g ? l.A.createFromServer(g) : null,
                            shouldTriggerOffer: p.should_trigger_offer ?? null,
                            offerCreated: !0 === p.offer_created,
                            availableNudge: T === f.M4.LARGE_FILE_UPLOADS || T === f.M4.CROSS_SERVER_EMOJI ? T : null,
                        }),
                        !0
                    );
                } catch (e) {
                    a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_FAIL" });
                }
            }
            return !1;
        },
        qz: async function () {
            let e = null;
            try {
                let t = (await i.Bo.post({ url: A.Rsh.CHURN_USER_OFFER, rejectWithError: !0 })).body.offer ?? null;
                null != t &&
                    ((e = l.A.createFromServer(t)),
                    a.h.dispatch({ type: "BILLING_USER_OFFER_FETCH_SUCCESS", userDiscountOffer: e }));
            } catch (e) {}
            return e;
        },
        sq: function (e, t, n) {
            if (!u.A.canTriggerUserOffer(e)) return;
            a.h.dispatch({ type: "BILLING_USER_OFFER_TRIGGER_ATTEMPT", triggerType: e });
            let r = n?.(),
                s = {
                    payment_gateway: h(),
                    trigger_type: e,
                    trigger_location_stack: t,
                    trigger_metadata: JSON.stringify(r),
                    trigger_uptime_app: u.A.getUptimeForTrigger(),
                };
            i.Bo.post({ url: A.Rsh.USER_OFFER_TRIGGER, body: s, rejectWithError: !0 }).then((t) => {
                let n = t.body,
                    i = n.offer?.user_trial_offer,
                    r = n.offer?.user_discount_offer;
                a.h.dispatch({
                    type: "BILLING_USER_OFFER_TRIGGER_SUCCESS",
                    triggerType: e,
                    retryAfter: n.retry_after,
                    triggerSuccess: n.trigger_success,
                    userTrialOffer: null != i ? o.A.createFromServer(i) : null,
                    userDiscountOffer: null != r ? l.A.createFromServer(r) : null,
                    offerCreated: !0 === n.offer_created,
                });
            });
        },
        u1: function (e, t) {
            let n = null == e || e.hasAcknowledged ? void 0 : e.id,
                r = null == t || t.hasAcknowledged() ? void 0 : t.id;
            if (void 0 !== n || void 0 !== r)
                return i.Bo.post({
                    url: A.Rsh.USER_OFFER_ACKNOWLEDGED,
                    body: { user_trial_offer_id: n, user_discount_offer_id: r, payment_gateway: h() },
                    oldFormErrors: !0,
                    rejectWithError: !1,
                })
                    .then((e) => {
                        let t = e.body.user_discount ?? null,
                            n = e.body.user_discount_offer ?? null,
                            i = e.body.user_trial_offer ?? null;
                        a.h.dispatch({
                            type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
                            userTrialOffer: null != i ? o.A.createFromServer(i) : null,
                            userDiscount: null != t ? l.A.createFromServer(t) : null,
                            userDiscountOffer: null != n ? l.A.createFromServer(n) : null,
                        });
                    })
                    .catch((e) => {
                        404 === e.status &&
                            a.h.dispatch({
                                type: "BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS",
                                userTrialOffer: null,
                                userDiscount: null,
                                userDiscountOffer: null,
                            });
                    });
        },
    },
);
