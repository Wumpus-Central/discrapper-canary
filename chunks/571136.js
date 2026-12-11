n.r(t);
var r = n(29583),
    i = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, i.A)(2, arguments);
            var n = (0, r.default)(e).getTime(),
                a = (0, r.default)(t.start).getTime(),
                o = (0, r.default)(t.end).getTime();
            if (!(a <= o)) throw RangeError("Invalid interval");
            return n >= a && n <= o;
        },
    },
);
