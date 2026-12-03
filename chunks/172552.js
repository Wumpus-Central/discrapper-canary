var i = n(129230),
    s = n(410558),
    l = n(361670),
    r = n(652215);
n.d(
    t,
    {},
    {
        F: function (e) {
            let { descriptor: t, currentUser: n, channel: a, onSelect: o } = e;
            switch ((0, l.W$)(t.sticker, n, a)) {
                case l.Ux.SENDABLE:
                    o(t);
                    break;
                case l.Ux.SENDABLE_WITH_PREMIUM:
                    (i.default.track(r.HAw.PREMIUM_PROMOTION_OPENED, {
                        location_section: r.JJy.STICKER_PICKER_UPSELL,
                        location_object: r.ZSU.STICKER,
                    }),
                        (0, s.U)(!0));
                case l.Ux.SENDABLE_WITH_BOOSTED_GUILD:
                case l.Ux.NONSENDABLE:
            }
        },
    },
);
