var l = n(129230),
    i = n(410558),
    s = n(361670),
    r = n(652215);
n.d(
    t,
    {},
    {
        F: function (e) {
            let { descriptor: t, currentUser: n, channel: o, onSelect: a } = e;
            switch ((0, s.W$)(t.sticker, n, o)) {
                case s.Ux.SENDABLE:
                    a(t);
                    break;
                case s.Ux.SENDABLE_WITH_PREMIUM:
                    (l.default.track(r.HAw.PREMIUM_PROMOTION_OPENED, {
                        location_section: r.JJy.STICKER_PICKER_UPSELL,
                        location_object: r.ZSU.STICKER,
                    }),
                        (0, i.U)(!0));
                case s.Ux.SENDABLE_WITH_BOOSTED_GUILD:
                case s.Ux.NONSENDABLE:
            }
        },
    },
);
