i.d(e, { default: () => k });
var n = i(477900),
    l = i(582128),
    r = i(115560),
    a = i(834730),
    o = i(123292),
    s = i(617020),
    d = i(331322),
    E = i(885574),
    c = i(43990),
    u = i(632738),
    _ = i(627575),
    m = i(393033),
    A = i(975571),
    g = i(871309),
    f = i(171576),
    L = i(295972),
    R = i(36149),
    S = i(731738),
    h = i(855986),
    p = i(913379),
    I = i(787301);
let O = (0, i(945810).mj)({
    kind: "user",
    name: "2026-03-age-verification-google-wallet",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var x = i(40693),
    v = i(40449),
    b = i(792996);
let P = function (t) {
    let { onClose: e, classificationId: i, onGoogleWalletSelect: n } = t,
        { methods: r, loading: a } = (0, h.cf)([I.A], () => ({ methods: I.A.methods, loading: I.A.loading })),
        { rateLimited: o, initiateAgeVerification: s } = (0, x.n)({
            onComplete: e,
            entryPoint: f.q1.EXPRESSIVE_GET_STARTED,
            shouldShowExpressiveModal: !0,
            classificationId: i,
        }),
        [d, E] = l.useState(!1);
    return (
        l.useEffect(() => {
            let t = !1;
            return (
                Promise.resolve(!1).then((e) => {
                    !t &&
                        (p.A.increment({ name: S.K.GOOGLE_WALLET_AVAILABILITY_CHECK, tags: [`available:${e}`] }),
                        E(e && O.getConfig({ location: "age_verification_methods" }).enabled));
                }),
                () => {
                    t = !0;
                }
            );
        }, []),
        l.useEffect(() => {
            null == r && (0, L.DJ)();
        }, [r]),
        {
            ageVerificationMethods: l.useMemo(() => {
                let t =
                    r
                        ?.filter((t) => t !== v.VF.GOOGLE_WALLET)
                        .map((t) => {
                            let e = v.uv[t];
                            if (null == e) return null;
                            let { title: i, description: n } = e;
                            return {
                                id: t,
                                title: b.intl.string(i),
                                description: b.intl.string(n),
                                onClick: async (e) => {
                                    ((0, f.St)(e, f.WU.EXPRESSIVE_PRIMARY, f._7.METHOD_SELECT, t), await s(t));
                                },
                                disabled: o,
                            };
                        })
                        .filter((t) => null != t) ?? [];
                if (d && null != n) {
                    let e = v.uv[v.VF.GOOGLE_WALLET];
                    if (null != e) {
                        let i = {
                            id: v.VF.GOOGLE_WALLET,
                            title: b.intl.string(e.title),
                            description: b.intl.string(e.description),
                            disabled: !1,
                            onClick: (t) => {
                                (p.A.increment({ name: S.K.GOOGLE_WALLET_METHOD_SELECTED }),
                                    (0, f.St)(t, f.WU.EXPRESSIVE_PRIMARY, f._7.METHOD_SELECT, v.VF.GOOGLE_WALLET),
                                    n());
                            },
                        };
                        return [...t, i];
                    }
                }
                return t;
            }, [r, d, n, s, o]),
            loading: a,
        }
    );
};
var C = i(442596),
    T = i(652215),
    M = i(239093),
    W = i(46742),
    G = i(897345),
    j = i(700129);
function V(t) {
    let { modalSessionId: e, entryPoint: i } = t;
    return (0, m.W$)()
        ? (0, n.jsx)(a.E, {
              variant: "body-xs/medium",
              children: b.intl.format(W.default.htWh1G, {
                  handleOnHelpUrlHook: () => {
                      (g.A.openUrl(M.d$.LEARN_MORE_UU_APPEAL_LINK),
                          (0, f.St)(e, f.WU.EXPRESSIVE_PRIMARY, f._7.LEARN_MORE));
                  },
              }),
          })
        : i === f.q1.SAFETY_FLOWS
          ? (0, n.jsx)(o.Q, {
                size: "sm",
                textVariant: "body-sm/medium",
                text: b.intl.string(b.t["2jxGer"]),
                onClick: () => {
                    ((0, f.St)(e, f.WU.EXPRESSIVE_PRIMARY, f._7.LOG_OUT),
                        (0, _.k)("age_verification_get_started_modal"));
                },
            })
          : null;
}
let k = function (t) {
    let { transitionState: e, entryPoint: i, onClose: o, onComplete: _, dismissable: S, classificationId: h } = t,
        p = l.useMemo(() => (0, r.A)(), []),
        I = (0, m.W$)(),
        { loading: O, ageVerificationMethods: x } = P({
            onClose: () => {
                (_?.(), o());
            },
            classificationId: h,
        });
    return (
        l.useEffect(() => {
            (0, f.Bs)(p, f.WU.EXPRESSIVE_PRIMARY, i);
        }, [p, i]),
        (0, n.jsx)(s.k, {
            transitionState: e,
            onClose: o,
            gradientColor: "blue",
            dismissable: S,
            graphic: { type: "image", src: j.A },
            title: (0, R.ST)(i),
            subtitle: (0, R.mK)(
                i,
                () => {
                    (g.A.openUrl(A.A.getArticleURL(T.MVz.AGE_VERIFICATION_LEARN_MORE)),
                        (0, f.St)(p, f.WU.EXPRESSIVE_PRIMARY, f._7.LEARN_MORE));
                },
                I,
            ),
            actionBarInput: (0, n.jsx)(V, { modalSessionId: p, entryPoint: i }),
            children: (0, n.jsxs)(d.B, {
                direction: "vertical",
                gap: 16,
                children: [
                    (0, n.jsxs)(d.B, {
                        fullWidth: !1,
                        direction: "horizontal",
                        gap: 8,
                        padding: { top: 8, bottom: 8, left: 12, right: 12 },
                        align: "center",
                        className: G.W,
                        children: [
                            (0, n.jsx)(E.CircleInformationIcon, { size: "lg", color: "currentColor" }),
                            (0, n.jsx)(a.E, {
                                variant: "body-sm/medium",
                                color: "text-feedback-info",
                                children: b.intl.string(W.default.ar3a3q),
                            }),
                        ],
                    }),
                    (0, n.jsx)(C.A, {}),
                    null == x || 0 === x.length
                        ? (0, n.jsxs)(d.B, {
                              direction: "vertical",
                              align: "center",
                              gap: 16,
                              children: [
                                  (0, n.jsx)(a.E, {
                                      variant: "body-xs/medium",
                                      color: "text-subtle",
                                      children: b.intl.string(W.default.cR6336),
                                  }),
                                  (0, n.jsx)(c.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: b.intl.string(W.default.hDvmYP),
                                      onClick: () => {
                                          (0, L.DJ)();
                                      },
                                  }),
                              ],
                          })
                        : (0, n.jsx)(d.B, {
                              direction: "vertical",
                              gap: 8,
                              children: x.map((t) => {
                                  let { title: e, description: i, disabled: l, onClick: r } = t;
                                  return (0, n.jsx)(
                                      u.PQ,
                                      {
                                          variant: "clickable",
                                          title: e,
                                          description: i,
                                          buttonDisabled: O || l,
                                          onButtonPress: () => r(p),
                                      },
                                      e,
                                  );
                              }),
                          }),
                ],
            }),
        })
    );
};
