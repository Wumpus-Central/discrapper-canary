var i = n(287809);
n.d(
    t,
    {},
    {
        L: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : i.default.getCurrentUser();
            return !__OVERLAY__ && (e?.isStaff() ?? !1);
        },
    },
);
