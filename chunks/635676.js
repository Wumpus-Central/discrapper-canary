var r = n(477900),
    a = n(582128),
    u = n(855986),
    l = n(604121),
    h = n(775602),
    d = n(920569),
    c = n(682901);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    giftStyle: t,
                    className: n,
                    shouldAnimate: s = !0,
                    defaultAnimationState: i,
                    idleAnimationState: f,
                } = e,
                o = c.o2.hasOwnProperty(t) ? t : c.o2.STANDARD_BOX,
                b = (0, u.bG)([h.Ay], () => h.Ay.useReducedMotion),
                [A, k] = a.useState(i),
                O = a.useRef((0, d.z)(o, A)),
                [E, L] = a.useState(null == f),
                [D, S] = a.useState(!1),
                [w, p] = a.useState(-1);
            (a.useEffect(() => {
                null != f && (0, d.w)(o, [i, f]);
            }, [o, i, f]),
                a.useEffect(() => {
                    null == f && k(i);
                }, [f, i]));
            let N = {
                    applyAnimation: function () {
                        ((O.current = (0, d.z)(o, A)), p((e) => e + 1));
                    },
                    idleAnimationState: f,
                    isChanging: D,
                    resetAnimation: function () {
                        (L(!1), S(!0), p(-1), k(i));
                    },
                    versionKey: w,
                },
                P = a.useRef(N);
            return (
                a.useEffect(() => {
                    P.current = N;
                }),
                a.useEffect(() => {
                    let { resetAnimation: e, versionKey: t, applyAnimation: n } = P.current;
                    null != f && t >= 0 ? e() : n();
                }, [o, f]),
                a.useEffect(() => {
                    let { applyAnimation: e, isChanging: t, idleAnimationState: n } = P.current;
                    (t && null != n) || e();
                }, [A]),
                a.useEffect(() => {
                    let { applyAnimation: e, idleAnimationState: t } = P.current;
                    D && (L(null == t), S(!1), e());
                }, [D]),
                (0, r.jsx)(l.a, {
                    importData: O.current,
                    shouldAnimate: !b && s,
                    className: n,
                    versionKey: w,
                    onComplete:
                        null != f
                            ? function () {
                                  null != f && (k(f), L(!0));
                              }
                            : void 0,
                    loop: E,
                })
            );
        },
    },
);
