var n = i(477900),
    a = i(582128),
    s = i(192308),
    u = i(858899),
    c = i(475743),
    l = i(942370),
    r = i(280561),
    d = i(146587);
let o = "in-game-auth-check-modal";
i.d(
    e,
    {},
    {
        z: function (t, e) {
            let { showInGameModal: v = !0, showToastOnSuccess: h = !0 } =
                    arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                [b, f] = a.useState(!1),
                m = a.useCallback(
                    function () {
                        for (var e = arguments.length, a = Array(e), u = 0; u < e; u++) a[u] = arguments[u];
                        f(!0);
                        let c = t(...a);
                        return (
                            c === l._M.RPC &&
                                v &&
                                (0, s.mM)(
                                    async () => {
                                        let { default: t } = await i.e(630724).then(i.bind(i, 272047));
                                        return (e) => (0, n.jsx)(t, { ...e });
                                    },
                                    { modalKey: o },
                                ),
                            c
                        );
                    },
                    [t, f, v],
                ),
                y = (0, c.Ay)(e);
            return (
                a.useEffect(() => {
                    if (b && !1 === y && !0 === e) {
                        function t() {
                            (0, u.P0)({ text: d.intl.string(r.default.uG6teD), variant: "success" });
                        }
                        ((0, s.Oo)(o),
                            f(!1),
                            h &&
                                ("visible" === document.visibilityState
                                    ? t()
                                    : document.addEventListener("visibilitychange", function e() {
                                          "visible" === document.visibilityState &&
                                              (t(), document.removeEventListener("visibilitychange", e));
                                      })));
                    }
                }, [b, e, y, h]),
                m
            );
        },
    },
);
