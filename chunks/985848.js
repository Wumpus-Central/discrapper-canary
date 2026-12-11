var r = n(630017),
    i = Function.prototype,
    a = i.apply,
    o = i.call;
e.exports =
    ("object" == typeof Reflect && Reflect.apply) ||
    (r
        ? o.bind(a)
        : function () {
              return o.apply(a, arguments);
          });
