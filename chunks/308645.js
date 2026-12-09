var i = n(620632),
    _ = n(73153),
    a = n(273185),
    E = n(46653),
    l = n(207913),
    r = n(393033),
    s = n(239093),
    A = n(652215);
async function o() {
    _.h.dispatch({ type: "SAFETY_HUB_FETCH_START" });
    let e = E.default.getSuspendedUserToken(),
        t = null != e ? A.Rsh.SAFETY_HUB_SUSPENDED : A.Rsh.SAFETY_HUB,
        n =
            null != e
                ? i.Bo.post({ url: t, body: { token: e }, rejectWithError: (0, i.fT)() })
                : i.Bo.get({ url: t, rejectWithError: (0, i.fT)() });
    await n
        .then((e) => {
            let { body: t } = e,
                {
                    classifications: n,
                    guild_classifications: i,
                    account_standing: a,
                    is_dsa_eligible: E,
                    username: l,
                    is_appeal_eligible: r,
                    appeal_eligibility: s,
                    show_expressive_modal_subtitle_alt: A,
                    manual_review_fallback_enabled: o,
                    manual_review_decided_underage: u,
                } = t,
                d = n.map((e) => (c(e), e));
            _.h.dispatch({
                type: "SAFETY_HUB_FETCH_SUCCESS",
                classifications: d.concat(i ?? []),
                accountStanding: a,
                isDsaEligible: E,
                username: l,
                isAppealEligible: r,
                appealEligibility: s ?? [],
                showExpressiveModalSubtitleAlt: A ?? !1,
                manualReviewFallbackEnabled: o ?? !1,
                manualReviewDecidedUnderage: u ?? !1,
            });
        })
        .catch((e) => {
            _.h.dispatch({ type: "SAFETY_HUB_FETCH_FAILURE", error: e?.body?.message ?? "Unknown error" });
        });
}
function c(e) {
    if (null != e.flagged_content && e.flagged_content.length > 0) {
        let t = e.flagged_content[0];
        ((t.attachments = t.attachments.filter((e) => {
            let { filename: t } = e;
            return (0, a.u)(t) || (0, a.AE)(t);
        })),
            (e.flagged_content = (0, r.Jn)(t) ? [] : [t]));
    }
}
function u() {
    _.h.dispatch({ type: "SAFETY_HUB_RESET_AGE_CHECK_STATUS" });
}
n.d(
    t,
    {},
    {
        Gf: async function (e, t, n) {
            let a = E.default.getSuspendedUserToken(),
                l = null != a ? A.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_USER_REVIEW(e) : A.Rsh.SAFETY_HUB_REQUEST_REVIEW(e),
                r =
                    null != a
                        ? i.Bo.put({
                              url: l,
                              body: { signal: t, user_input: n, token: a },
                              rejectWithError: (0, i.fT)(),
                          })
                        : i.Bo.put({ url: l, body: { signal: t, user_input: n }, rejectWithError: (0, i.fT)() });
            (_.h.dispatch({ type: "SAFETY_HUB_REQUEST_REVIEW_START" }),
                await r
                    .then(() => {
                        _.h.dispatch({ type: "SAFETY_HUB_REQUEST_REVIEW_SUCCESS", classificationId: e });
                    })
                    .catch((e) => {
                        throw (
                            _.h.dispatch({
                                type: "SAFETY_HUB_REQUEST_REVIEW_FAILURE",
                                error: e?.body?.message ?? "Unknown error",
                            }),
                            e
                        );
                    }));
        },
        Yn: o,
        d: async function e() {
            _.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_START" });
            let t = E.default.getSuspendedUserToken(),
                n = l.A.getAgeCheckAttempts(),
                a = A.Rsh.SAFETY_HUB_CHECK_SUSPENDED_AGE_VERIFICATION,
                r = i.Bo.post({ url: a, body: { token: t }, rejectWithError: (0, i.fT)() });
            await r
                .then((t) => {
                    let { body: i } = t,
                        { success: a } = i;
                    (!a && n < 5 && setTimeout(() => e(), 15e3),
                        _.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_SUCCESS", success: a }));
                })
                .catch((e) => {
                    _.h.dispatch({
                        type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_FAILURE",
                        error: e?.body?.message ?? "Unknown error",
                    });
                });
        },
        hH: async function (e) {
            _.h.dispatch({ type: "SAFETY_HUB_FETCH_CLASSIFICATION_START", classificationId: e });
            let t = E.default.getSuspendedUserToken(),
                n = null != t ? A.Rsh.SAFETY_HUB_SUSPENDED : A.Rsh.SAFETY_HUB,
                a =
                    null != t
                        ? i.Bo.post({ url: n, body: { token: t }, rejectWithError: (0, i.fT)() })
                        : i.Bo.get({ url: n, rejectWithError: (0, i.fT)() });
            await a
                .then((t) => {
                    let { body: n } = t,
                        {
                            classifications: i,
                            account_standing: a,
                            is_dsa_eligible: E,
                            username: l,
                            is_appeal_eligible: r,
                        } = n,
                        s = i.find((t) => t.id === e);
                    null != s
                        ? (c(s),
                          _.h.dispatch({
                              type: "SAFETY_HUB_FETCH_CLASSIFICATION_SUCCESS",
                              classification: s,
                              accountStanding: a,
                              isDsaEligible: E,
                              username: l,
                              isAppealEligible: r,
                          }))
                        : _.h.dispatch({
                              type: "SAFETY_HUB_FETCH_CLASSIFICATION_FAILURE",
                              error: "Classification not found.",
                              classificationId: e,
                          });
                })
                .catch((t) => {
                    _.h.dispatch({
                        type: "SAFETY_HUB_FETCH_CLASSIFICATION_FAILURE",
                        error: t?.body?.message ?? "Unknown error",
                        classificationId: e,
                    });
                });
        },
        hn: u,
        vN: async function e(t) {
            _.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_START" });
            let n = E.default.getSuspendedUserToken(),
                a = l.A.getAgeCheckAttempts(),
                r = A.Rsh.SAFETY_HUB_CHECK_SUSPENDED_AGE_VERIFICATION_V2,
                c = i.Bo.post({ url: r, body: { token: n, requested_at: t }, rejectWithError: (0, i.fT)() });
            await c
                .then((n) => {
                    let { body: i } = n,
                        { status: E } = i;
                    E === s.Je.PENDING
                        ? a < 5
                            ? setTimeout(() => e(t), 15e3)
                            : u()
                        : ((E === s.Je.UNBANNED || E === s.Je.VERIFIED_OTHER_VIOLATIONS_REMAIN) && o(),
                          _.h.dispatch({ type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_SUCCESS_V2", status: E }));
                })
                .catch((e) => {
                    _.h.dispatch({
                        type: "SAFETY_HUB_CHECK_AUTOMATED_UNDERAGE_APPEAL_FAILURE",
                        error: e?.body?.message ?? "Unknown error",
                    });
                });
        },
    },
);
