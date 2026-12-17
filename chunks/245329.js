(n.d(e, { RegisterWebAuthnCredentialModal: () => j }), n(321073));
var s,
    a = n(477900),
    i = n(582128),
    r = n(620632),
    l = n(347704),
    o = n(95477),
    c = n(331322),
    u = n(834730),
    d = n(673705),
    g = n(7584),
    p = n(780964),
    h = n(466034),
    m = n(766075),
    C = n(723702),
    x = n(856383),
    y = n(253400),
    N = n(402002),
    S = n(917136),
    b = n(293731),
    E = (((s = {}).INIT = "INIT"), (s.NAME = "NAME"), (s.SUCCESS = "SUCCESS"), s),
    k = n(652215),
    A = n(146587),
    B = n(159986);
function P(t) {
    let { name: e, onNameChange: n } = t,
        { goToNextStep: s } = (0, l.n)();
    return (0, a.jsx)(o.k, {
        value: e,
        "aria-label": A.intl.string(A.t["Jzd+z/"]),
        onChange: n,
        onKeyDown: (t) => {
            "Enter" === t.key && e.length > 0 && (t.preventDefault(), s());
        },
        autoFocus: !0,
        minLength: 1,
    });
}
function j(t) {
    let {
            transitionState: e,
            onClose: s,
            ticket: l,
            challenge: o,
            showAccountSettingsButton: j = !1,
            initialStep: v = E.INIT,
        } = t,
        [I, f] = i.useState(A.intl.string(A.t["I/sJtJ"])),
        [w, z] = i.useState(v),
        [M, T] = i.useState(""),
        [U, K] = i.useState(null),
        [F, J] = i.useState(!1),
        W = i.useCallback(async () => {
            (K(null), J(!0));
            let t =
                C.isPlatformEmbedded && y.Ay.supportsFeature(k.BYE.WEBAUTHN) ? y.Ay.webAuthnRegister(o) : (0, b.v)(o);
            try {
                return (T(await t), !0);
            } catch (t) {
                return (x.A.captureException(t), K(A.intl.string(A.t.xSCvBf)), !1);
            } finally {
                J(!1);
            }
        }, [o]),
        H = i.useCallback(async () => {
            try {
                if ((await S.AF(I, l, M), j)) return !0;
                return (await (0, h.sy)(!1), s(), !1);
            } catch (t) {
                return (
                    t instanceof r.oh && t.status >= 400 && t.status < 500 && N.A.signalUnknownCredential(M),
                    K(A.intl.string(A.t.fEptJP)),
                    z(E.INIT),
                    !1
                );
            }
        }, [I, l, M, j, s]),
        L = [
            {
                stepKey: E.INIT,
                modalProps: {
                    title: F ? A.intl.string(A.t.wePEBF) : A.intl.string(A.t.vrOCCk),
                    notice: null != U ? { message: U, type: "critical", role: "alert" } : void 0,
                },
                body: (0, a.jsx)(c.B, {
                    className: B.PM,
                    children: (0, a.jsx)(u.E, {
                        variant: "body-md/normal",
                        className: B.zH,
                        children: F ? A.intl.string(A.t.aVMiX3) : A.intl.string(A.t.Lh5vTW),
                    }),
                }),
                nextButtonProps: { text: A.intl.string(A.t.oibaQa) },
                onNext: W,
            },
            {
                stepKey: E.NAME,
                modalProps: { title: A.intl.string(A.t["cY/IOu"]) },
                body: (0, a.jsxs)(c.B, {
                    direction: "horizontal",
                    align: "center",
                    gap: 16,
                    className: B.PM,
                    children: [
                        (0, a.jsx)("img", { className: B.Kk, alt: "", src: n(179644) }),
                        (0, a.jsxs)(c.B, {
                            gap: 8,
                            className: B.zH,
                            children: [
                                (0, a.jsx)(u.E, { variant: "body-md/normal", children: A.intl.string(A.t["Jzd+z/"]) }),
                                (0, a.jsx)(P, { name: I, onNameChange: f }),
                            ],
                        }),
                    ],
                }),
                nextButtonProps: { text: A.intl.string(A.t["5dyZ1S"]) },
                nextEnabled: I.length > 0,
                onNext: H,
            },
        ];
    j &&
        L.push({
            stepKey: E.SUCCESS,
            hideBackButton: !0,
            modalProps: {
                title: A.intl.string(A.t.FXC7ZC).replace(/:([^\s:]+):/g, (t, e) => g.Ay.convertNameToSurrogate(e, t)),
            },
            body: (0, a.jsxs)(c.B, {
                direction: "horizontal",
                align: "center",
                gap: 16,
                className: B.PM,
                children: [
                    (0, a.jsx)("img", { className: B.Kk, alt: "", src: n(179644) }),
                    (0, a.jsx)(u.E, {
                        variant: "body-md/normal",
                        className: B.zH,
                        children: A.intl.string(A.t.e1qv6i),
                    }),
                ],
            }),
            secondaryActionButtonProps: { text: A.intl.string(A.t.i4jeWR), onClick: s },
            nextButtonProps: {
                text: A.intl.string(A.t.MubYG8),
                onClick: () => {
                    (s(), (0, m.openUserSettings)(p.WebUserSettings.ACCOUNT_PANEL));
                },
            },
        });
    let O = i.useCallback((t) => {
        (K(null), z(t));
    }, []);
    return (0, a.jsx)(d.t, { transitionState: e, onClose: s, steps: L, currentStepKey: w, onStepChange: O });
}
