var E = _(620632),
    i = _(73153),
    n = _(273185),
    a = _(46653),
    r = _(207913),
    A = _(393033),
    s = _(239093),
    l = _(652215);
async function o() {
    i.h.dispatch({ type: "SAFETY_HUB_FETCH_START" });
    let e = a.default.getSuspendedUserToken(),
        t = null != e ? l.Rsh.SAFETY_HUB_SUSPENDED : l.Rsh.SAFETY_HUB,
        _ =
            null != e
                ? E.Bo.post({ url: t, body: { token: e }, rejectWithError: (0, E.fT)() })
                : E.Bo.get({ url: t, rejectWithError: (0, E.fT)() });
    await _.then((e) => {
        let { body: t } = e,
            {
                classifications: _,
                guild_classifications: E,
                account_standing: n,
                is_dsa_eligible: a,
                username: r,
                is_appeal_eligible: A,
                appeal_eligibility: s,
                show_expressive_modal_subtitle_alt: l,
                manual_review_fallback_enabled: o,
                manual_review_decided_underage: T,
            } = t,
            S = _.map((e) => (c(e), e));
        i.h.dispatch({
            type: "SAFETY_HUB_FETCH_SUCCESS",
            classifications: S.concat(E ?? []),
            accountStanding: n,
            isDsaEligible: a,
            username: r,
            isAppealEligible: A,
            appealEligibility: s ?? [],
            showExpressiveModalSubtitleAlt: l ?? !1,
            manualReviewFallbackEnabled: o ?? !1,
            manualReviewDecidedUnderage: T ?? !1,
        });
    }).catch((e) => {
        i.h.dispatch({ type: "SAFETY_HUB_FETCH_FAILURE", error: e?.body?.message ?? "Unknown error" });
    });
}
function c(e) {
    if (null != e.flagged_content && e.flagged_content.length > 0) {
        let t = e.flagged_content[0];
        ((t.attachments = t.attachments.filter((e) => {
            let { filename: t } = e;
            return (0, n.u)(t) || (0, n.AE)(t);
        })),
            (e.flagged_content = (0, A.Jn)(t) ? [] : [t]));
    }
}
function T() {
    i.h.dispatch({ type: "SAFETY_HUB_RESET_AGE_CHECK_STATUS" });
}
_.d(
    t,
    {},
    {
        Gf: async function (e, t, _) {
            let n = a.default.getSuspendedUserToken(),
                r = null != n ? l.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_USER_REVIEW(e) : l.Rsh.SAFETY_HUB_REQUEST_REVIEW(e),
                A =
                    null != n
                        ? E.Bo.put({
                              url: r,
                              body: { signal: t, user_input: _, token: n },
                              rejectWithError: (0, E.fT)(),
                          })
                        : E.Bo.put({ url: r, body: { signal: t, user_input: _ }, rejectWithError: (0, E.fT)() });
            (i.h.dispatch({ type: "SAFETY_HUB_REQUEST_REVIEW_START" }),
                await A.then(() => {
                    i.h.dispatch({ type: "SAFETY_HUB_REQUEST_REVIEW_SUCCESS", classificationId: e });
                }).catch((e) => {
                    throw (
                        i.h.dispatch({
                            type: "SAFETY_HUB_REQUEST_REVIEW_FAILURE",
                            error: e?.body?.message ?? "Unknown error",
                        }),
                        e
                    );
                }));
        },
        Yn: o,
        d: async function e() {
            i.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_START" });
            let t = a.default.getSuspendedUserToken(),
                _ = r.A.getAgeCheckAttempts(),
                n = l.Rsh.SAFETY_HUB_CHECK_SUSPENDED_AGE_VERIFICATION,
                A = E.Bo.post({ url: n, body: { token: t }, rejectWithError: (0, E.fT)() });
            await A.then((t) => {
                let { body: E } = t,
                    { success: n } = E;
                (!n && _ < 5 && setTimeout(() => e(), 15e3),
                    i.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_SUCCESS", success: n }));
            }).catch((e) => {
                i.h.dispatch({
                    type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_FAILURE",
                    error: e?.body?.message ?? "Unknown error",
                });
            });
        },
        hH: async function (e) {
            i.h.dispatch({ type: "SAFETY_HUB_FETCH_CLASSIFICATION_START", classificationId: e });
            let t = a.default.getSuspendedUserToken(),
                _ = null != t ? l.Rsh.SAFETY_HUB_SUSPENDED : l.Rsh.SAFETY_HUB,
                n =
                    null != t
                        ? E.Bo.post({ url: _, body: { token: t }, rejectWithError: (0, E.fT)() })
                        : E.Bo.get({ url: _, rejectWithError: (0, E.fT)() });
            await n
                .then((t) => {
                    let { body: _ } = t,
                        {
                            classifications: E,
                            account_standing: n,
                            is_dsa_eligible: a,
                            username: r,
                            is_appeal_eligible: A,
                        } = _,
                        s = E.find((t) => t.id === e);
                    null != s
                        ? (c(s),
                          i.h.dispatch({
                              type: "SAFETY_HUB_FETCH_CLASSIFICATION_SUCCESS",
                              classification: s,
                              accountStanding: n,
                              isDsaEligible: a,
                              username: r,
                              isAppealEligible: A,
                          }))
                        : i.h.dispatch({
                              type: "SAFETY_HUB_FETCH_CLASSIFICATION_FAILURE",
                              error: "Classification not found.",
                              classificationId: e,
                          });
                })
                .catch((t) => {
                    i.h.dispatch({
                        type: "SAFETY_HUB_FETCH_CLASSIFICATION_FAILURE",
                        error: t?.body?.message ?? "Unknown error",
                        classificationId: e,
                    });
                });
        },
        hn: T,
        k9: async function (e) {
            i.h.dispatch({ type: "SAFETY_HUB_REQUEST_AUTOMATED_UNDERAGE_APPEAL_START" });
            let t = a.default.getSuspendedUserToken(),
                _ = l.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_AGE_VERIFICATION,
                n = E.Bo.post({ url: _, body: { token: t, from_classification_id: e }, rejectWithError: (0, E.fT)() });
            await n
                .then((e) => {
                    let { body: t } = e,
                        { verification_request_id: _, verification_webview_url: E } = t;
                    i.h.dispatch({
                        type: "SAFETY_HUB_REQUEST_AUTOMATED_UNDERAGE_APPEAL_SUCCESS",
                        verificationRequestId: _,
                        verificationWebviewUrl: E,
                    });
                })
                .catch((e) => {
                    i.h.dispatch({
                        type: "SAFETY_HUB_REQUEST_AUTOMATED_UNDERAGE_APPEAL_FAILURE",
                        error: e?.body?.message ?? "Unknown error",
                    });
                });
        },
        vN: async function e(t) {
            i.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_START" });
            let _ = a.default.getSuspendedUserToken(),
                n = r.A.getAgeCheckAttempts(),
                A = l.Rsh.SAFETY_HUB_CHECK_SUSPENDED_AGE_VERIFICATION_V2,
                c = E.Bo.post({ url: A, body: { token: _, requested_at: t }, rejectWithError: (0, E.fT)() });
            await c
                .then((_) => {
                    let { body: E } = _,
                        { status: a } = E;
                    a === s.aC.PENDING
                        ? n < 5
                            ? setTimeout(() => e(t), 15e3)
                            : T()
                        : ((a === s.aC.UNBANNED || a === s.aC.VERIFIED_OTHER_VIOLATIONS_REMAIN) && o(),
                          i.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_SUCCESS_V2", status: a }));
                })
                .catch((e) => {
                    i.h.dispatch({
                        type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_FAILURE",
                        error: e?.body?.message ?? "Unknown error",
                    });
                });
        },
    },
);
