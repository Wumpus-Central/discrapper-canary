var n = i(620632);
i(73153);
var r = i(393033),
    o = i(46653),
    a = i(40449),
    s = i(652215);
async function u(e) {
    let { method: t, classificationId: i, vendor: a } = e;
    return (0, r.qn)()
        ? await (async function (e) {
              let { classificationId: t, method: i } = e,
                  r = o.default.getSuspendedUserToken();
              return (
                  await n.Bo.post({
                      url: s.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_AGE_VERIFICATION,
                      body: { token: r, from_classification_id: t, method: i },
                      rejectWithError: !0,
                      failImmediatelyWhenRateLimited: !0,
                  })
              ).body;
          })({ classificationId: i, method: t })
        : await (async function (e, t) {
              return (
                  await n.Bo.post({
                      url: s.Rsh.VERIFY_AGE,
                      body: { method: e, vendor: t },
                      rejectWithError: !0,
                      failImmediatelyWhenRateLimited: !0,
                  })
              ).body;
          })(t, a);
}
i.d(
    t,
    {},
    {
        D0: async function (e) {
            let {
                api_url: t,
                session_token: i,
                consent_id: n,
                interview_id: r,
            } = (await u({ method: e, vendor: a.XM.INCODE })).incode_parameters ?? {};
            return null == t || null == i || null == n || null == r
                ? null
                : { apiUrl: t, sessionToken: i, consentId: n, interviewId: r };
        },
        Zo: async function (e) {
            await n.Bo.post({ url: s.Rsh.REGISTER_INCODE_INTERVIEW, body: { interview_id: e }, rejectWithError: !0 });
        },
        eb: async function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return (
                await n.Bo.post({
                    url: s.Rsh.CREATE_INCODE_SESSION,
                    body: null != e.previousInterviewId ? { previous_interview_id: e.previousInterviewId } : void 0,
                    rejectWithError: !0,
                })
            ).body;
        },
        en: async function (e, t) {
            return (0, r.qn)()
                ? await (async function (e, t) {
                      let i = o.default.getSuspendedUserToken();
                      return (
                          await n.Bo.post({
                              url: s.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_AGE_VERIFICATION_V2,
                              body: { token: i, method: e, vendor: t },
                              rejectWithError: !0,
                              failImmediatelyWhenRateLimited: !0,
                          })
                      ).body;
                  })(e, t)
                : await (async function (e, t) {
                      return (
                          await n.Bo.post({
                              url: s.Rsh.VERIFY_AGE_V2,
                              body: { method: e, vendor: t },
                              rejectWithError: !0,
                              failImmediatelyWhenRateLimited: !0,
                          })
                      ).body;
                  })(e, t);
        },
        uf: u,
    },
);
