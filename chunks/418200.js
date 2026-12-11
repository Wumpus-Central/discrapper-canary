r.d(t, { dX: () => _, Mq: () => A, Pv: () => C });
var n = r(477900),
    u = r(582128),
    l = r(70283),
    i = r(682618),
    s = r(125423),
    a = r(242874),
    c = r(810498),
    d = r(855986),
    o = r(192308),
    f = r(982240),
    g = r(566980),
    S = r(315693),
    G = r(287809),
    h = r(129230),
    P = r(786300),
    E = r(45938),
    R = r(652215),
    p = r(682901),
    I = r(146587);
let M = p.o2.STANDARD_BOX,
    k,
    [w, C, v] = (0, P.A)();
function _(e) {
    let {
            isGift: t = !1,
            giftRecipient: P,
            giftMessage: p,
            giftStyle: C,
            giftingOrigin: v,
            children: _,
            additionalUserIds: m,
        } = e,
        {
            selectedSkuId: A,
            isRecurringGiftCheckout: y,
            setClaimableGiftingPromotionRewards: B,
        } = (0, s.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
            setClaimableGiftingPromotionRewards: e.setClaimableGiftingPromotionRewards,
        })),
        [b, O] = u.useState(P),
        [N, T] = u.useState(),
        [D, L] = u.useState(!1),
        U = (0, E.Ik)(b),
        q = k;
    U && (q = null != C ? C : M);
    let [F, X] = u.useState(q),
        [Z, j] = u.useState([]),
        x = (0, c.JW)(),
        $ = null != x && x.length > 0;
    u.useEffect(() => {
        null != x && B(x);
    }, [x, B]);
    let [H, J] = u.useState(
            t && (0, E.lo)(b) === E.tB.CUSTOM_MESSAGE_EMOJI_SOUNDBOARD && null == p ? I.intl.string(I.t.ZkOo1U) : p,
        ),
        [V, W] = u.useState(void 0),
        [z, K] = u.useState(void 0),
        {
            openGiftingBadgePostPurchaseModal: Q,
            canShowGiftingBadgePostPurchase: Y,
            prePurchaseGiftingBadgeProgress: ee,
        } = (function () {
            let e = (0, d.bG)([f.Ay], () => f.Ay.getBadgeById(l.$.GIFTING)?.tiers),
                { purchaseState: t, quantity: i } = (0, s.t4)((e) => ({
                    purchaseState: e.purchaseState,
                    quantity: e.quantity,
                })),
                a = u.useRef(null);
            return (
                u.useEffect(() => {
                    t === g.h.PURCHASING &&
                        (a.current = f.Ay.getSingleRequirementProgress(l.$.GIFTING)?.current ?? null);
                }, [t]),
                {
                    openGiftingBadgePostPurchaseModal: u.useCallback(() => {
                        if (null != a.current && null != (null != e ? (0, S.aZ)(e, a.current) : null)) {
                            let e = a.current;
                            (0, o.mM)(async () => {
                                let { default: t } = await Promise.all([
                                    r.e(417867),
                                    r.e(976389),
                                    r.e(707319),
                                    r.e(119994),
                                ]).then(r.bind(r, 649793));
                                return (r) => (0, n.jsx)(t, { ...r, currentProgress: e, quantity: i });
                            });
                        }
                    }, [e, i]),
                    canShowGiftingBadgePostPurchase: null != a.current && null != e && null != (0, S.aZ)(e, a.current),
                    prePurchaseGiftingBadgeProgress: null != e && e.length > 0 ? a.current : null,
                }
            );
        })();
    u.useEffect(() => {
        t && (0, i.o0)(l.$.GIFTING);
    }, [t]);
    let et = (0, E.Vt)(A, t && !y),
        [er, en] = u.useState(!1),
        [eu, el] = u.useState(!1),
        [ei, es] = u.useState(),
        ea = u.useCallback(
            (e) => {
                let { onSubscriptionConfirmation: t } = e;
                return (
                    el(!0),
                    (0, a.UN)(b, et)
                        .then(() => {
                            (el(!1), t?.(), en(!0));
                        })
                        .catch((e) => {
                            (el(!1), es(e), en(!0));
                        })
                );
            },
            [b, et, el, en, es],
        ),
        ec = u.useRef(new Set());
    u.useEffect(() => {
        if (!$) return;
        let e = Z.filter((e) => !ec.current.has(e));
        if (0 === e.length) return;
        let t = G.default.getCurrentUser();
        for (let r of e)
            (h.default.track(R.HAw.GIFT_PROMOTION_REWARD_SELECTED, { user_id: t?.id, reward_sku_id: r }),
                ec.current.add(r));
    }, [Z, $]);
    let ed = u.useMemo(
        () => ({
            isGift: t,
            giftCode: et,
            giftMessage: p,
            giftRecipient: b,
            setGiftRecipient: O,
            giftRecipientError: N,
            setGiftRecipientError: T,
            validatingGiftRecipient: D,
            setValidatingGiftRecipient: L,
            soundEffect: V,
            setSoundEffect: W,
            emojiConfetti: z,
            setEmojiConfetti: K,
            customGiftMessage: H,
            setCustomGiftMessage: J,
            selectedGiftStyle: F,
            setSelectedGiftStyle: X,
            sendGiftMessage: ea,
            hasSentMessage: y || er,
            isSendingMessage: eu,
            giftMessageError: ei,
            giftingOrigin: v,
            claimableRewards: x,
            selectedGiftingPromotionRewards: Z,
            setSelectedGiftingPromotionRewards: j,
            additionalUserIds: m,
            openGiftingBadgePostPurchaseModal: Q,
            canShowGiftingBadgePostPurchase: Y,
            prePurchaseGiftingBadgeProgress: ee,
        }),
        [t, et, p, b, N, D, V, z, H, F, ea, y, er, eu, ei, v, x, Z, m, Q, Y, ee],
    );
    return (0, n.jsx)(w.Provider, { value: ed, children: _ });
}
let m = {
    isGift: !1,
    setGiftRecipient: R.tEg,
    setGiftRecipientError: R.tEg,
    setValidatingGiftRecipient: R.tEg,
    selectedGiftStyle: void 0,
    setSelectedGiftStyle: R.tEg,
    giftCode: null,
    sendGiftMessage: R.tEg,
    hasSentMessage: !1,
    isSendingMessage: !1,
    giftMessageError: void 0,
    claimableRewards: void 0,
    selectedGiftingPromotionRewards: [],
    setSelectedGiftingPromotionRewards: R.tEg,
    openGiftingBadgePostPurchaseModal: R.tEg,
    canShowGiftingBadgePostPurchase: !1,
};
function A(e) {
    let { children: t } = e;
    return (0, n.jsx)(w.Provider, { value: m, children: t });
}
