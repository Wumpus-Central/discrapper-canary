var e = i(477900);
i(582128);
var l = i(855986),
    o = i(597770),
    a = i(617020),
    r = i(683071),
    c = i(793574),
    s = i(688810),
    u = i(590180),
    p = i(450047),
    d = i(61750),
    g = i(780964),
    f = i(766075),
    h = i(427262),
    m = i(620301),
    y = i(652215),
    C = i(758836),
    k = i(813408),
    T = i(146587),
    A = i(711729);
i.d(
    n,
    {},
    {
        default: function (t) {
            let n,
                {
                    transitionState: i,
                    onClose: b,
                    recipients: v,
                    failedRecipients: w,
                    rewardSkuIds: S,
                    canShowGiftingBadgePostPurchase: I,
                    openGiftingBadgePostPurchaseModal: O,
                } = t,
                { analyticsLocations: _ } = (0, s.Ay)(c.A.PREMIUM_GIFT_SUCCESS_MODAL),
                { openGiftModal: x } = (0, m.$)({
                    giftRecipient: void 0,
                    analyticsLocations: _,
                    analyticsObject: { object: y.ZSU.BUTTON_CTA, objectType: y.btD.GIFT },
                    location: "bulk-gift-success-modal",
                }),
                E = (0, p.D)(S),
                [P, ...U] = (0, l.yK)([u.A], () => S.map((t) => u.A.getProduct(t)).filter((t) => null != t)),
                j = v[0],
                G = w.length > 0;
            return null != j || G
                ? ((n =
                      S.length > 0
                          ? {
                                variant: "primary",
                                text: T.intl.string(k.default.wTKEyX),
                                loading: E,
                                onClick: function () {
                                    null != P &&
                                        (b(),
                                        (0, d.A)({
                                            product: P,
                                            remainingProducts: U,
                                            shouldShowPromotionalExperience: !0,
                                            analyticsLocations: _,
                                            purchaseType: C.gs.PROMOTIONAL,
                                            onCloseCallback: I ? O : void 0,
                                        }));
                                },
                            }
                          : I
                            ? {
                                  variant: "primary",
                                  text: T.intl.string(k.default.wTKEyX),
                                  onClick: function () {
                                      (b(), O());
                                  },
                              }
                            : {
                                  variant: "primary",
                                  text: T.intl.string(k.default.Gr02vu),
                                  icon: o.GiftIcon,
                                  onClick: function () {
                                      (b(), x());
                                  },
                              }),
                  (0, e.jsx)(a.k, {
                      transitionState: i,
                      onClose: b,
                      gradientColor: "nitro-pink",
                      graphic: { type: "image", src: A.A, aspectRatio: "16/9" },
                      title: T.intl.string(k.default.owluOg),
                      subtitle:
                          null != j
                              ? T.intl.format(k.default.wiBqTu, {
                                    recipientName: h.Ay.getName(j),
                                    otherCount: v.length - 1,
                                })
                              : void 0,
                      actions: [n],
                      children:
                          G &&
                          (0, e.jsx)(r.w, {
                              type: "warning",
                              message: T.intl.format(k.default.p0mYoH, {
                                  onInventoryClick: function () {
                                      (b(),
                                          (0, f.openUserSettings)(g.WebUserSettings.GIFT_PANEL, {
                                              analyticsLocations: _,
                                          }));
                                  },
                              }),
                              role: "alert",
                          }),
                  }))
                : null;
        },
    },
);
