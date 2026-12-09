var n = i(477900),
    s = i(582128),
    l = i(115560),
    r = i(617020),
    o = i(331322),
    a = i(683071),
    c = i(834730),
    d = i(632738),
    u = i(975571),
    p = i(478835),
    R = i(171576),
    E = i(40693),
    g = i(442596),
    b = i(652215),
    m = i(792996),
    A = i(227746),
    h = i(700129);
i.d(
    e,
    {},
    {
        default: function (t) {
            let { transitionState: e, entryPoint: i, onClose: x } = t,
                {
                    loading: _,
                    rateLimited: k,
                    initiateAgeVerification: T,
                } = (0, E.n)({ onComplete: x, entryPoint: R.q1.RETRY_MODAL }),
                M = s.useMemo(() => (0, l.A)(), []),
                f = m.intl.string(m.t.JSdbBe),
                j = m.intl.string(m.t.JNK1ue),
                C = m.intl.string(m.t.mFvt9M);
            s.useEffect(() => {
                (0, R.Bs)(M, R.WU.RETRY, i);
            }, [M, i]);
            let L = s.useMemo(
                () => [
                    {
                        title: m.intl.string(m.t.FYkioq),
                        description: m.intl.string(m.t.xMfbRz),
                        buttonText: C,
                        buttonLoading: _,
                        buttonDisabled: k,
                        onButtonPress: () => {
                            (T(), (0, R.St)(M, R.WU.RETRY, R._7.GET_STARTED));
                        },
                    },
                ],
                [T, M, _, k, C],
            );
            return (0, n.jsx)(r.k, {
                transitionState: e,
                onClose: x,
                gradientColor: "blue",
                graphic: { src: h.A, type: "image" },
                title: f,
                subtitle: j,
                children: (0, n.jsxs)(o.B, {
                    direction: "vertical",
                    gap: 16,
                    children: [
                        (0, n.jsx)(a.w, { type: "info", message: m.intl.string(m.t.El4aXl), role: "none" }),
                        (0, n.jsx)(g.A, {}),
                        L.map((t, e) => (0, n.jsx)(d.PQ, { variant: "clickable", ...t }, e)),
                        (0, n.jsx)(c.E, {
                            variant: "body-xs/medium",
                            color: "text-muted",
                            className: A.Z,
                            children: m.intl.format(m.t["L+FgkZ"], {
                                handleOnHelpUrlHook: () => {
                                    (p.A.openUrl(u.A.getArticleURL(b.MVz.AGE_VERIFICATION_LEARN_MORE)),
                                        (0, R.St)(M, R.WU.RETRY, R._7.LEARN_MORE));
                                },
                            }),
                        }),
                    ],
                }),
            });
        },
    },
);
