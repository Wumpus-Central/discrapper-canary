var i = n(196765),
    r = n(129230),
    a = n(716761),
    s = n(301270),
    l = n(437614),
    o = n(652215);
let d = { campaign: null, status: l.yY.PENDING, wasShown: !1 },
    c = (0, i.v)(() => d);
n.d(
    t,
    {},
    {
        Cp: function () {
            let { campaign: e, status: t, wasShown: n } = c.getState();
            null == e ||
                n ||
                t === l.yY.PREVIEW ||
                (c.setState({ wasShown: !0 }),
                r.default.track(o.HAw.SLAYER_STOREFRONT_GAME_EXIT_PROMO_SHOWN, {
                    campaign_id: e.id,
                    application_id: e.applicationId,
                }));
        },
        M6: c,
        Q9: function () {
            c.setState({ status: l.yY.READY });
        },
        SS: function (e) {
            c.setState({ ...d, campaign: e });
        },
        ik: function (e) {
            let { campaign: t, status: n, wasShown: i } = c.getState();
            null == t ||
                (c.setState(d),
                n !== l.yY.PREVIEW &&
                    (0, a.X)(
                        i
                            ? o.HAw.SLAYER_STOREFRONT_GAME_EXIT_PROMO_CLOSED
                            : o.HAw.SLAYER_STOREFRONT_GAME_EXIT_PROMO_SKIPPED,
                        t,
                        e,
                    ));
        },
        sC: function (e) {
            let { isPreview: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            c.setState({ ...d, campaign: (0, s.KJ)(e), status: t ? l.yY.PREVIEW : l.yY.PENDING });
        },
    },
);
