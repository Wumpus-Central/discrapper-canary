var r = n(109095),
    a = n(326487),
    o = Object.prototype,
    i = o.hasOwnProperty,
    u = o.propertyIsEnumerable;
e.exports = r(
    (function () {
        return arguments;
    })(),
)
    ? r
    : function (e) {
          return a(e) && i.call(e, "callee") && !u.call(e, "callee");
      };
