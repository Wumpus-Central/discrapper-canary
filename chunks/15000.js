n.d(t, { A: () => D });
var l = n(477900),
    i = n(582128),
    r = n(613412),
    a = n(855986),
    s = n(620632),
    o = n(192308),
    u = n(830215),
    c = n(398590),
    d = n(631670),
    m = n(475743),
    f = n(775121),
    p = n(139286),
    h = n(80556),
    g = n(557722),
    A = n(413599),
    C = n(870570),
    x = n(446868),
    E = n(503698),
    v = n.n(E),
    _ = n(607399),
    T = n(43990),
    b = n(331322),
    y = n(534514),
    I = n(834730),
    N = n(241003),
    S = n(975571),
    j = n(652215),
    R = n(146587),
    O = n(690807);
let M = S.A.getArticleURL(j.MVz.VERIFICATION_FAQ);
class P extends i.PureComponent {
    static defaultProps = { types: [j.Fz7.CAPTCHA], onCaptchaVerify: j.tEg, onLogout: j.tEg };
    renderFields() {
        let { types: e, captchaKey: t, theme: n, onCaptchaVerify: i } = this.props;
        return (0, l.jsx)(l.Fragment, {
            children: e.map((e) =>
                e === j.Fz7.CAPTCHA
                    ? (0, l.jsx)(N.A, { onVerify: i, theme: n }, t)
                    : (0, l.jsx)(T.$, { onClick: () => this.handleClick(e), text: x.A.getButtonTitle(e) }, e),
            ),
        });
    }
    render() {
        return (0, l.jsxs)(b.B, {
            gap: 16,
            className: O.Ot,
            align: "center",
            direction: "vertical",
            justify: "center",
            children: [
                (0, l.jsxs)(b.B, {
                    gap: 16,
                    fullWidth: !1,
                    className: v()(O.kL, { [O.Fr]: _.Fr }),
                    align: "center",
                    direction: "vertical",
                    justify: "center",
                    children: [
                        (0, l.jsxs)(b.B, {
                            align: "center",
                            direction: "vertical",
                            justify: "center",
                            gap: 16,
                            children: [
                                (0, l.jsx)("div", { className: O.Sl }),
                                (0, l.jsxs)(b.B, {
                                    className: O.FS,
                                    gap: 4,
                                    align: "center",
                                    direction: "vertical",
                                    justify: "center",
                                    children: [
                                        (0, l.jsx)(y.D, {
                                            variant: "heading-xl/medium",
                                            children: R.intl.string(R.t.Iz0kDg),
                                        }),
                                        (0, l.jsx)(I.E, {
                                            variant: "body-md/normal",
                                            children: R.intl.format(R.t["0rqMV5"], { helpCenterURL: M }),
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, l.jsx)(b.B, {
                            gap: 16,
                            direction: "vertical",
                            justify: "center",
                            align: "center",
                            children: this.renderFields(),
                        }),
                    ],
                }),
                (0, l.jsxs)(b.B, {
                    gap: 8,
                    align: "center",
                    direction: "vertical",
                    justify: "center",
                    children: [
                        (0, l.jsx)(I.E, {
                            variant: "body-sm/normal",
                            className: O.qr,
                            children: R.intl.string(R.t.qqYun3),
                        }),
                        (0, l.jsxs)(b.B, {
                            gap: 8,
                            align: "center",
                            direction: "horizontal",
                            justify: "center",
                            children: [
                                (0, l.jsx)(I.E, {
                                    variant: "body-sm/semibold",
                                    className: O.qr,
                                    children: R.intl.format(R.t.WL51ZR, { supportURL: S.A.getSubmitRequestURL() }),
                                }),
                                (0, l.jsx)("div", { className: v()(O.qr, O.mf), children: "\u2022" }),
                                (0, l.jsx)(I.E, {
                                    variant: "body-sm/semibold",
                                    className: O.qr,
                                    children: R.intl.format(R.t.Hv7ztc, { logoutOnClick: this.props.onLogout }),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }
    handleClick = (e) => {
        let { onClick: t } = this.props;
        t?.(e);
    };
}
var k = n(87404),
    L = n(53516);
function D() {
    let { action: e, theme: t } = (0, a.cf)([C.A, A.A], () => ({ action: C.A.getAction(), theme: A.A.theme })),
        E = x.A.getVerificationTypes(e),
        [v, _] = i.useState(0),
        T = (0, m.Ay)(E);
    function b() {
        ((0, d.Cw)(),
            (0, o.mM)(
                async () => {
                    let { default: e } = await Promise.all([n.e(647999), n.e(689913), n.e(248069)]).then(
                        n.bind(n, 9124),
                    );
                    return (t) => (0, l.jsx)(e, { ...t });
                },
                { modalKey: k.H1, Layer: h.Ay },
            ));
    }
    return (
        (0, p.A)(
            {
                type: r.ImpressionTypes.MODAL,
                name: r.ImpressionNames.USER_ACTION_REQUIRED,
                properties: { verification_type: E[0], verification_types: E },
            },
            {},
            [E.toString()],
        ),
        i.useEffect(
            () => (
                f.A.disable(),
                () => {
                    f.A.enable();
                }
            ),
            [],
        ),
        i.useEffect(() => {
            T?.[0] === j.Fz7.PHONE &&
                E?.[0] === j.Fz7.EMAIL &&
                (0, o.mM)(
                    async () => {
                        let { Alert: e } = await Promise.all([n.e(844331), n.e(542369)]).then(n.bind(n, 291064));
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                title: R.intl.string(R.t.KLnLIP),
                                body: R.intl.string(R.t.XGbCq3),
                                confirmText: R.intl.string(R.t["3oK4qw"]),
                            });
                    },
                    { modalKey: k.Pr, Layer: h.Ay, onCloseCallback: b },
                );
        }, [E, T]),
        (0, l.jsx)(P, {
            types: E,
            captchaKey: v,
            onCaptchaVerify: function (e) {
                s.Bo.post({
                    url: j.Rsh.CAPTCHA,
                    body: { captcha_key: e },
                    oldFormErrors: !0,
                    rejectWithError: !0,
                }).then(c.jH, () => {
                    _((e) => e + 1);
                });
            },
            theme: t,
            onClick: (e) => {
                e === j.Fz7.EMAIL_OR_PHONE || e === j.Fz7.EMAIL || e === j.Fz7.REVERIFY_EMAIL
                    ? b()
                    : (0, o.mM)(
                          async () => {
                              let { default: e } = await Promise.all([
                                  n.e(619213),
                                  n.e(766806),
                                  n.e(14775),
                                  n.e(989545),
                                  n.e(991531),
                                  n.e(757786),
                                  n.e(84704),
                              ]).then(n.bind(n, 615715));
                              return (t) =>
                                  (0, l.jsx)(e, { layerContext: h.OH, reason: g.d.USER_ACTION_REQUIRED, ...t });
                          },
                          { modalKey: L.V, Layer: h.Ay },
                      );
            },
            onLogout: function () {
                (0, o.mM)(
                    async () => {
                        let { ConfirmModal: e } = await Promise.all([n.e(304823), n.e(223976), n.e(977260)]).then(
                            n.bind(n, 397927),
                        );
                        return (t) =>
                            (0, l.jsx)(e, {
                                title: R.intl.string(R.t["2jxGer"]),
                                subtitle: R.intl.string(R.t.SUnWBB),
                                confirmText: R.intl.string(R.t["2jxGer"]),
                                cancelText: R.intl.string(R.t["ETE/oC"]),
                                onConfirm: () => u.A.logout("verification"),
                                ...t,
                            });
                    },
                    { Layer: h.Ay },
                );
            },
        })
    );
}
