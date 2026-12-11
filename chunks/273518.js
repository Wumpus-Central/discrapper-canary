n.r(t);
var r = n(618027);
function i(e) {
    return (i =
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
            return (
                (0, r.A)(1, arguments),
                e instanceof Date || ("object" === i(e) && "[object Date]" === Object.prototype.toString.call(e))
            );
        },
    },
);
