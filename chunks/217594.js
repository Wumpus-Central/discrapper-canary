n.r(t);
var r = n(29583),
    i = n(618027);
function a(e) {
    return (a =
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
        default: function (e) {
            var t, n;
            if (((0, i.A)(1, arguments), e && "function" == typeof e.forEach)) t = e;
            else {
                if ("object" !== a(e) || null === e) return new Date(0 / 0);
                t = Array.prototype.slice.call(e);
            }
            return (
                t.forEach(function (e) {
                    var t = (0, r.default)(e);
                    (void 0 === n || n > t || isNaN(t.getDate())) && (n = t);
                }),
                n || new Date(0 / 0)
            );
        },
    },
);
