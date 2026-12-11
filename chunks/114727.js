var r = n(109095),
    i = n(326487),
    a = Object.prototype,
    o = a.hasOwnProperty,
    u = a.propertyIsEnumerable;
e.exports = r(
    (function () {
        return arguments;
    })(),
)
    ? r
    : function (e) {
          return i(e) && o.call(e, "callee") && !u.call(e, "callee");
      };
