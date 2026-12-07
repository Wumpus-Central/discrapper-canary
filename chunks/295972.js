var n = i(620632),
    r = i(73153),
    o = i(393033),
    a = i(46653),
    E = i(40449),
    s = i(652215);
async function d(t) {
    let { method: e, classificationId: i, vendor: r } = t;
    return (0, o.qn)()
        ? await (async function (t) {
              let { classificationId: e, method: i } = t,
                  r = a.default.getSuspendedUserToken();
              return (
                  await n.Bo.post({
                      url: s.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_AGE_VERIFICATION,
                      body: { token: r, from_classification_id: e, method: i },
                      rejectWithError: !0,
                      failImmediatelyWhenRateLimited: !0,
                  })
              ).body;
          })({ classificationId: i, method: e })
        : await (async function (t, e) {
              return (
                  await n.Bo.post({
                      url: s.Rsh.VERIFY_AGE,
                      body: { method: t, vendor: e },
                      rejectWithError: !0,
                      failImmediatelyWhenRateLimited: !0,
                  })
              ).body;
          })(e, r);
}
i.d(
    e,
    {},
    {
        D0: async function (t) {
            let {
                api_url: e,
                session_token: i,
                consent_id: n,
                interview_id: r,
            } = (await d({ method: t, vendor: E.XM.INCODE })).incode_parameters ?? {};
            return null == e || null == i || null == n || null == r
                ? null
                : { apiUrl: e, sessionToken: i, consentId: n, interviewId: r };
        },
        DJ: async function () {
            let t, e;
            return (
                r.h.dispatch({ type: "AGE_VERIFICATION_METHODS_LOAD_START" }),
                (t = (0, o.qn)()
                    ? ((e = a.default.getSuspendedUserToken()),
                      n.Bo.post({
                          url: s.Rsh.SAFETY_HUB_GET_SUSPENDED_AGE_VERIFICATION_METHODS,
                          rejectWithError: !0,
                          body: { token: e },
                      }))
                    : n.Bo.get({ url: s.Rsh.AGE_VERIFICATION_METHODS, rejectWithError: !0 })),
                await t
                    ?.then((t) => {
                        r.h.dispatch({ type: "AGE_VERIFICATION_METHODS_LOAD_SUCCESS", methods: t.body.methods });
                    })
                    .catch(() => {
                        r.h.dispatch({ type: "AGE_VERIFICATION_METHODS_LOAD_FAILURE" });
                    })
            );
        },
        Zo: async function (t) {
            await n.Bo.post({ url: s.Rsh.REGISTER_INCODE_INTERVIEW, body: { interview_id: t }, rejectWithError: !0 });
        },
        eb: async function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return (
                await n.Bo.post({
                    url: s.Rsh.CREATE_INCODE_SESSION,
                    body: null != t.previousInterviewId ? { previous_interview_id: t.previousInterviewId } : void 0,
                    rejectWithError: !0,
                })
            ).body;
        },
        en: async function (t, e) {
            return (0, o.qn)()
                ? await (async function (t, e) {
                      let i = a.default.getSuspendedUserToken();
                      return (
                          await n.Bo.post({
                              url: s.Rsh.SAFETY_HUB_REQUEST_SUSPENDED_AGE_VERIFICATION_V2,
                              body: { token: i, method: t, vendor: e },
                              rejectWithError: !0,
                              failImmediatelyWhenRateLimited: !0,
                          })
                      ).body;
                  })(t, e)
                : await (async function (t, e) {
                      return (
                          await n.Bo.post({
                              url: s.Rsh.VERIFY_AGE_V2,
                              body: { method: t, vendor: e },
                              rejectWithError: !0,
                              failImmediatelyWhenRateLimited: !0,
                          })
                      ).body;
                  })(t, e);
        },
        uf: d,
    },
);
