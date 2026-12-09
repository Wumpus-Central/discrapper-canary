var E = _(477900);
_(582128);
var t = _(192308),
    a = _(73153),
    T = _(171576),
    s = _(895595),
    i = _(308645);
_(239093);
var U = _(40449);
_.d(
    A,
    {},
    {
        A: {
            openV2(e, A) {
                let h = Math.floor(Date.now() / 1e3);
                (0, t.mM)(
                    async () => {
                        if (
                            (a.h.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_OPEN" }),
                            await (0, s.L)(T.q1.AUTOMATED_UNDERAGE_APPEALS))
                        ) {
                            let { default: e } = await Promise.all([_.e(787813), _.e(409609)]).then(_.bind(_, 475376));
                            return (A) => (0, E.jsx)(e, { ...A });
                        }
                        let { default: e } = await Promise.all([
                            _.e(32039),
                            _.e(637038),
                            _.e(774542),
                            _.e(748582),
                            _.e(87109),
                            _.e(404833),
                            _.e(107186),
                            _.e(252175),
                            _.e(65436),
                        ]).then(_.bind(_, 12247));
                        return (A) =>
                            (0, E.jsx)(e, {
                                entryPoint: T.q1.AUTOMATED_UNDERAGE_APPEALS,
                                onComplete: () => {
                                    ((0, i.hn)(),
                                        a.h.dispatch({ type: "SAFETY_HUB_EXPRESSIVE_MODAL_V2_VERIFICATION_SUBMITTED" }),
                                        a.h.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" }),
                                        setTimeout(() => (0, i.vN)(h), 2e3));
                                },
                                ...A,
                            });
                    },
                    { modalKey: U.NC, onCloseCallback: A },
                );
            },
            close() {
                a.h.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_CLOSE" });
            },
            success() {
                a.h.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_SUBMIT_SUCCESS" });
            },
            start_verification_check() {
                (a.h.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" }),
                    setTimeout(() => (0, i.d)(), 2e3));
            },
        },
    },
);
