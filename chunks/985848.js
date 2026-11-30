var r = n(630017),
    a = Function.prototype,
    o = a.apply,
    i = a.call;
e.exports =
    ("object" == typeof Reflect && Reflect.apply) ||
    (r
        ? i.bind(o)
        : function () {
              return i.apply(o, arguments);
          });
