var a = n(773669);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t =
                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { month: "numeric", day: "numeric" };
            return new Date(e).toLocaleDateString(a.default.locale, { ...t, timeZone: "UTC" });
        },
    },
);
