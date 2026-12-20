var e = i(477900),
    E = i(582128),
    _ = i(404938),
    I = i(192308),
    r = i(975807),
    l = i(478835),
    s = i(171576),
    o = i(36149),
    a = i(945276),
    A = i(780964),
    C = i(766075),
    c = i(975571),
    L = i(390248),
    R = i(788322),
    M = i(652215),
    g = i(146587),
    u = i(557270);
i.d(
    n,
    {},
    {
        default: function (t) {
            let { channelId: n, messageId: T, transitionState: d, onClose: k } = t,
                N = (0, a.A)(),
                S = (0, o.yM)(),
                D = (0, L._R)(),
                O = (0, R.ek)(n, T),
                f = E.useMemo(() => S && D, [S, D]),
                P = E.useCallback(
                    (t) => {
                        (0, L.hv)({ action: t, channelId: n, messageId: T });
                    },
                    [n, T],
                );
            function h() {
                (P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_LEARN_MORE),
                    (0, r.A)(c.A.getArticleURL(M.MVz.EXPLICIT_MEDIA_REDACTION)));
            }
            function Y() {
                (P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_DISMISS), k());
            }
            let V = E.useCallback(() => {
                (k(),
                    P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_FALSE_POSITIVE),
                    (0, I.mM)(async () => {
                        let { default: t } = await i(652442);
                        return (i) => (0, e.jsx)(t, { channelId: n, messageId: T, ...i });
                    }));
            }, [n, T, k, P]);
            return (
                E.useEffect(() => {
                    (0, L.hv)({ action: L.rY.EXPLICIT_MEDIA_LEARN_MORE_VIEWED, channelId: n, messageId: T });
                }, [n, T]),
                (0, e.jsx)(_.a, {
                    title: D ? g.intl.string(g.t["2t3DCx"]) : g.intl.string(g.t.sGW77l),
                    subtitle: f
                        ? g.intl.format(g.t["24JQP1"], {
                              handleOnTeenAgeGroupHook: function () {
                                  (P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_AGE_VERIFY_LEARN_MORE),
                                      l.A.openUrl(c.A.getArticleURL(g.intl.string(u.default.agiNYw))));
                              },
                          })
                        : D
                          ? g.intl.string(g.t["3y2fov"])
                          : !0 === N
                            ? g.intl.format(g.t.kIEcIY, { handleOnHelpCenterHook: h })
                            : g.intl.string(g.t["E/oQYL"]),
                    actions: [
                        f
                            ? { text: g.intl.string(g.t.bmbHPA), onClick: Y, variant: "secondary" }
                            : D
                              ? { text: g.intl.string(g.t.hvVgAZ), onClick: h, variant: "secondary" }
                              : O
                                ? { text: g.intl.string(g.t.GMeoVu), onClick: V, variant: "secondary" }
                                : { text: g.intl.string(g.t.bmbHPA), onClick: Y, variant: "secondary" },
                        f
                            ? { text: g.intl.string(g.t.hvVgAZ), onClick: h }
                            : D
                              ? {
                                    text: g.intl.string(g.t.DVywUB),
                                    onClick: function () {
                                        (P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_AGE_VERIFY_REVERIFY),
                                            k(),
                                            l.A.showAgeVerificationGetStartedModal({
                                                entryPoint: s.q1.SENSITIVE_MEDIA_LEARN_MORE,
                                            }));
                                    },
                                }
                              : !0 === N
                                ? {
                                      text: g.intl.string(g.t["9D+zGX"]),
                                      onClick: function () {
                                          (P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_SETTINGS),
                                              (0, C.openUserSettings)(A.WebUserSettings.CONTENT_FILTERS_SETTING),
                                              k());
                                      },
                                  }
                                : { text: g.intl.string(g.t.hvVgAZ), onClick: h },
                    ],
                    onClose: () => (k(), P(L.rY.EXPLICIT_MEDIA_LEARN_MORE_CLICK_DISMISS), Promise.resolve()),
                    transitionState: d,
                })
            );
        },
    },
);
