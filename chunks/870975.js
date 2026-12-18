var n = i(913290),
    s = i(975571),
    a = i(297966),
    l = i(652215);
let r = "1476683556242718862";
i.d(
    t,
    {},
    {
        MM: function (e) {
            if (e.sku_id !== r || e.deleted) return null;
            if (null == e.ends_at || new Date(e.ends_at) > new Date()) return a.gR.ACTIVATED;
            let t = e.fulfillment_status;
            return t === n.w.FULFILLED || t === n.w.UNFULFILLMENT_NEEDED || t === n.w.UNFULFILLMENT_NEEDED_MANUAL
                ? a.gR.CANCELLATION_PENDING
                : null;
        },
        cc: r,
        xA: function () {
            return s.A.getArticleURL(l.MVz.NITRO_2_POINT_0);
        },
    },
);
