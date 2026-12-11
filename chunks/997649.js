n.d(
    t,
    {},
    {
        AS: function () {
            return { audioModelDataPerUser: {}, gameEventData: [], participationByClipId: {} };
        },
        Ll: function (e, t) {
            if (e.length < 2) return !1;
            for (let n = e.length - 2; n < e.length; n++) if (e[n].value <= t) return !1;
            return !0;
        },
        pY: function (e, t, n) {
            return e.filter((e) => e.timestamp_ms >= t && e.timestamp_ms <= n);
        },
    },
);
