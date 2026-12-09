var n = r(582128),
    i = r(869038),
    c = r(153626);
r.d(
    e,
    {},
    {
        A: function (t) {
            let e = t?.code,
                r = (0, c.$k)(t),
                [u, s] = n.useState(!1);
            return (
                n.useEffect(() => {
                    null != e &&
                        r &&
                        (async function (t) {
                            try {
                                await i.Ay.resolveGiftCode(t, {
                                    withSubscriptionPlan: !0,
                                    withGiftSubscriptionAgreement: !0,
                                });
                            } catch (t) {
                                i.Ay.reportUnexpectedGiftCodeError(t);
                            }
                            s(!0);
                        })(e);
                }, [e, r]),
                { isResolvingAgreement: r && !u }
            );
        },
    },
);
