var i = t(582128),
    l = t(517352),
    r = t(855986),
    a = t(554146),
    o = t(841702),
    s = t(826673),
    c = t(412260),
    u = t(860300),
    d = t(113457);
function f(e) {
    return (0, d.H)(e?.id);
}
t.d(
    n,
    {},
    {
        JW: function () {
            let [e, n] = i.useState(),
                t = (0, r.yK)([c.A], () => c.A.getGiftPromotionRewardSkuIds()),
                { purchases: l, hasPreviouslyFetched: a, fetchPurchasesError: s } = (0, o.Wg)(),
                u = i.useRef(!1);
            return (
                i.useEffect(() => {
                    a &&
                        !u.current &&
                        t.length > 0 &&
                        (n(null == s ? t.filter((e) => null == l.get(e)) : []), (u.current = !0));
                }, [t, l, a, s]),
                e
            );
        },
        K5: function (e, n) {
            if (null == e) return;
            let { reverse: t = !1, colorStops: i, defaultAngle: l = 78.98 } = n ?? {},
                r = Array.isArray(e) ? e : e.gradient,
                a = Array.isArray(e) || null == e.angle ? l : e.angle;
            t && (a = (a + 180) % 360);
            let o = null != i ? r.map((e, n) => `${e} ${i[n]}%`).join(", ") : r.join(", ");
            return { background: `linear-gradient(${a}deg, ${o})` };
        },
        MD: function () {
            let { enabled: e } = u.J.getConfig({ location: "shouldShowGiftPromotionReminderNotice" });
            if (!e || null == c.A.getMarketingComponentBySurface(l.oW.GIFT_REMINDER_NAGBAR)) return !1;
            let n = c.A.getGiftPromotion()?.id;
            return (
                null != n &&
                !!(0, s.u$)(a.M.GIFTING_PROMOTION_DESKTOP_FIRST_TIME_COACHMARK, n).isDismissed &&
                !(0, s.u$)(a.M.GIFTING_PROMOTION_REMINDER, n).isDismissed
            );
        },
        Mq: f,
        gc: function (e) {
            if (null != e)
                return {
                    backgroundImage: `url(${e})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                };
        },
        kz: function (e, n, t) {
            let i = f(e);
            return null != t && 1 === t.length && i && n;
        },
        x: function (e, n) {
            if (null != e && null != n) {
                let t = n.background,
                    i = e.backgroundImage;
                return (
                    (e.backgroundImage = `${i}, ${t}`),
                    (e.backgroundColor = "lightgray"),
                    (e.backgroundRepeat = "no-repeat, no-repeat"),
                    null == e.backgroundSize && (e.backgroundSize = "auto 110%, auto"),
                    null == e.backgroundPosition && (e.backgroundPosition = "right 90% center, 0% 0%"),
                    e
                );
            }
            return null != e ? e : null != n ? n : {};
        },
    },
);
