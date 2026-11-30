n.d(
    t,
    {},
    {
        A: function (e) {
            if (null === e || !0 === e || !1 === e) return 0 / 0;
            var t = Number(e);
            return isNaN(t) ? t : t < 0 ? Math.ceil(t) : Math.floor(t);
        },
    },
);
