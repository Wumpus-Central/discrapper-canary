var i = n(620632),
    r = n(73153),
    a = n(393033),
    s = n(46653),
    l = n(652215);
function o(e) {
    return {
        methods: e.methods.map((e) => {
            var t;
            return {
                method: e.method,
                vendor: e.vendor,
                title: e.title,
                description: e.description,
                providedBy: e.provided_by ?? null,
                icon:
                    null == (t = e.icon ?? null)
                        ? null
                        : {
                              paths: t.paths.map((e) => ({
                                  d: e.d,
                                  fillRule: "evenodd" === e.fill_rule ? "evenodd" : void 0,
                              })),
                          },
                externalWindow: e.external_window ?? null,
            };
        }),
        footerMessage: e.footer_message ?? null,
        outageBannerMessage: e.outage_banner_message ?? null,
    };
}
n.d(
    t,
    {},
    {
        X: async function () {
            let e = (0, a.qn)()
                ? await (async function () {
                      let e = s.default.getSuspendedUserToken();
                      return o(
                          (
                              await i.Bo.post({
                                  url: l.Rsh.AGE_VERIFICATION_SUSPENDED_METHODS_V2,
                                  body: { token: e },
                                  rejectWithError: !0,
                              })
                          ).body,
                      );
                  })()
                : await (async function () {
                      return o((await i.Bo.get({ url: l.Rsh.AGE_VERIFICATION_METHODS_V2, rejectWithError: !0 })).body);
                  })();
            return (
                r.h.dispatch({
                    type: "AGE_VERIFICATION_METHODS_V2_LOAD_SUCCESS",
                    methods: e.methods,
                    footerMessage: e.footerMessage,
                    outageBannerMessage: e.outageBannerMessage,
                }),
                e
            );
        },
    },
);
