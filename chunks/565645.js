var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(855986),
    o = n(724442),
    d = n(692051),
    c = n(39738),
    u = n(498924),
    _ = n(776231),
    E = n(830178),
    A = n(253932),
    f = n(373954),
    h = n(486020),
    I = n(690521),
    p = n(218394),
    m = n(732139);
n(627403);
let g = __OVERLAY__ ? () => (0, l.bG)([f.default], () => f.default.isInstanceFocused()) : p.j;
function T(e) {
    let {
            src: t,
            alt: n,
            className: a,
            emojiId: l,
            emojiName: d,
            channelId: E,
            messageId: f,
            animated: p,
            size: T = "default",
            isInteracting: S = !1,
            shouldAnimate: N,
            onMouseEnter: C,
            onMouseLeave: O,
            canSelect: R = !0,
            autoplay: y,
            registerInnerRef: L,
            registerAnimatedElementRef: b,
            surrogate: D,
            ...v
        } = e,
        [P, M] = r.useState(!1),
        [U, w] = r.useState(void 0),
        G = r.useRef(void 0),
        { triggerAnimation: x, untriggerAnimation: k } = r.useContext(u.w),
        F = A.Sf.useSetting(),
        B = g(),
        V = null == y ? F : y,
        H = m.Ec[T],
        j = r.useRef(null),
        W = r.useMemo(() => {
            if (null != t) return t;
            if (null != l) {
                let e = !0 === N && V;
                return h.Ay.getEmojiURL({ id: l, animated: B && !0 === p && (e || P || !0 === S), size: H });
            }
            if (null != d) return I.Ay.getURL(d);
            throw Error("Unknown Src for Emoji");
        }, [p, V, l, d, H, B, P, S, N, t]),
        Y = r.useCallback(() => {
            null != W &&
                ((0, _.sM)(W),
                (G.current = (0, _.yt)(W, (e) => {
                    e || w(Date.now());
                })));
        }, [W]),
        K = r.useCallback(
            (e) => {
                (p && M(!0), null == l && x(d), C?.(e));
            },
            [p, d, C, x, l],
        ),
        $ = r.useCallback(
            (e) => {
                (p && M(!1), null == l && k(d), O?.(e));
            },
            [p, l, d, O, k],
        ),
        z = r.useMemo(() => {
            let e = null != l && "" !== l ? { "data-id": l } : { "data-name": d };
            return {
                ...v,
                className: s()("emoji", a, { jumboable: "jumbo" === T }),
                onError: Y,
                onMouseEnter: K,
                onMouseLeave: $,
                "data-type": "emoji",
                ...e,
            };
        }, [a, l, d, K, $, Y, v, T]);
    r.useEffect(() => () => G.current?.(), []);
    let X = r.useCallback(
            (e) => {
                ((j.current = e), L?.(e), b?.(e));
            },
            [L, b],
        ),
        q = (0, o.A)(j);
    return null == W || "" === W
        ? (0, i.jsx)("span", { ...z, ref: X, className: s()("emoji", "emoji-text"), children: D ?? d })
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(c.q, {
                      channelId: E,
                      messageId: f,
                      emojiName: d,
                      disable: !1 === V || !1 === F,
                      emojiRef: q,
                  }),
                  R
                      ? (0, i.jsx)("img", { ...z, ref: X, src: W, alt: n ?? d ?? void 0, draggable: !1 }, U)
                      : (0, i.jsx)(
                            "div",
                            {
                                ...z,
                                ref: X,
                                role: "img",
                                "aria-label": n ?? d ?? void 0,
                                style: {
                                    backgroundImage: `url(${W})`,
                                    backgroundSize: "contain",
                                    backgroundRepeat: "no-repeat",
                                    backgroundPosition: "center center",
                                },
                            },
                            U,
                        ),
              ],
          });
}
function S(e) {
    let { useThoughtfullyAnimated: t } = r.useContext(E.W),
        { animate: n, registerRef: a } = t(),
        { disableAnimations: s } = r.useContext(d.Y);
    return (0, i.jsx)(T, { ...e, registerAnimatedElementRef: a, shouldAnimate: n && !s });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return null == e.emojiId && null == e.emojiName && null == e.src
                ? null
                : e.animated && void 0 === e.shouldAnimate
                  ? (0, i.jsx)(S, { ...e })
                  : (0, i.jsx)(T, { ...e });
        },
    },
);
