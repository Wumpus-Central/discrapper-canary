n.r(t);
var r = n(29583),
    i = n(535305),
    a = n(998280),
    o = n(618027);
function u(e) {
    return (u =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
            ? function (e) {
                  return typeof e;
              }
            : function (e) {
                  return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
              })(e);
}
n.d(
    t,
    {},
    {
        default: function (e, t) {
            if (((0, o.A)(2, arguments), "object" !== u(t) || null === t))
                throw RangeError("values parameter must be an object");
            var n = (0, r.default)(e);
            return isNaN(n.getTime())
                ? new Date(0 / 0)
                : (null != t.year && n.setFullYear(t.year),
                  null != t.month && (n = (0, i.default)(n, t.month)),
                  null != t.date && n.setDate((0, a.A)(t.date)),
                  null != t.hours && n.setHours((0, a.A)(t.hours)),
                  null != t.minutes && n.setMinutes((0, a.A)(t.minutes)),
                  null != t.seconds && n.setSeconds((0, a.A)(t.seconds)),
                  null != t.milliseconds && n.setMilliseconds((0, a.A)(t.milliseconds)),
                  n);
        },
    },
);
