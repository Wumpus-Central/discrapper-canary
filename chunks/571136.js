n.r(t);
var r = n(29583),
    a = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, a.A)(2, arguments);
            var n = (0, r.default)(e).getTime(),
                o = (0, r.default)(t.start).getTime(),
                i = (0, r.default)(t.end).getTime();
            if (!(o <= i)) throw RangeError("Invalid interval");
            return n >= o && n <= i;
        },
    },
);
