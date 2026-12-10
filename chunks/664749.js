n.d(t, { AD: () => p, L0: () => d, fP: () => m });
var l = n(604913),
    i = n(306396),
    r = n(288106),
    a = n(65238),
    s = n(181170),
    o = n(248180),
    u = n(669470),
    c = n(518865);
function d(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (null != n) return n;
    switch (t?.tenantMetadata?.collectibles?.type) {
        case l.hE.COLLECT_AND_CLAIM:
            return (0, i.av)(e, t);
        case l.hE.TARGETED_OFFER:
            return (0, c.PY)(e, t);
        case l.hE.COLLECTION_SALE:
            return (function (e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
                return null != (0, a.NN)(t) &&
                    t.rewardStatus === r.GM.EARNED &&
                    (0, s.us)(t, n) &&
                    t.skuIds?.includes(e.skuId) === !0
                    ? t
                    : null;
            })(e, t);
        case l.hE.COLLECTION_SEQUENCED_OFFER:
            return (0, u.yH)(e, t);
        default:
            return null;
    }
}
function m(e) {
    return e?.rewardConfig?.discount?.fiatEnabled === !0;
}
function p(e, t) {
    let n,
        i = e?.tenantMetadata?.collectibles;
    if (null == e || null == i) return null;
    if (null != (n = e?.rewardConfig?.discount?.id) && t?.getDiscountIdIfExists() === String(n))
        switch (i.type) {
            case l.hE.TARGETED_OFFER: {
                let { reward: t } = i;
                return null != t ? { type: i.type, promotion: e, reward: t } : null;
            }
            case l.hE.COLLECTION_SALE: {
                let t = (0, o.G)(e);
                return null != t ? { type: i.type, promotion: e, percentOff: t } : null;
            }
            case l.hE.COLLECTION_SEQUENCED_OFFER:
                return { type: i.type, promotion: e, position: i.position };
        }
    let r = t?.orbsReward;
    return i.type === l.hE.COLLECTION_SEQUENCED_OFFER && (0, u.xG)(e) && null != r && r > 0
        ? { type: i.type, promotion: e, position: i.position }
        : i.type === l.hE.COLLECT_AND_CLAIM
          ? { type: i.type, promotion: e, collectionId: i.collectionId }
          : null;
}
