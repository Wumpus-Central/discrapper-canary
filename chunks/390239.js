var n = r(73153),
    a = r(46653),
    i = r(611441);
r.d(
    t,
    {},
    {
        Jj: function (e) {
            let t = a.default.getId();
            null != t && n.h.dispatch({ type: i.T.ENABLED_SET, userId: t, enabled: e });
        },
        SL: function (e, t) {
            n.h.dispatch({ type: i.T.ACCOUNT_SAVE, userId: e, update: t });
        },
        l1: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.default.getId();
            null != t && n.h.dispatch({ type: i.T.METRICS_UPDATE, userId: t, update: e });
        },
        me: function (e) {
            let t = a.default.getId();
            null != t && n.h.dispatch({ type: i.T.PREFERENCES_SET, userId: t, update: e });
        },
        sz: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.default.getId();
            null != t && n.h.dispatch({ type: i.T.STATUS_SET, userId: t, status: e });
        },
    },
);
