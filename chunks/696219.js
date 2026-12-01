var t,
    r,
    n = Function.prototype.toString,
    i = "object" == typeof Reflect && null !== Reflect && Reflect.apply;
if ("function" == typeof i && "function" == typeof Object.defineProperty)
    try {
        ((t = Object.defineProperty({}, "length", {
            get: function () {
                throw r;
            },
        })),
            (r = {}),
            i(
                function () {
                    throw 42;
                },
                null,
                t,
            ));
    } catch (e) {
        e !== r && (i = null);
    }
else i = null;
var a = /^\s*class\b/,
    o = function (e) {
        try {
            var t = n.call(e);
            return a.test(t);
        } catch (e) {
            return !1;
        }
    },
    s = function (e) {
        try {
            if (o(e)) return !1;
            return (n.call(e), !0);
        } catch (e) {
            return !1;
        }
    },
    l = Object.prototype.toString,
    u = "function" == typeof Symbol && !!Symbol.toStringTag,
    c = !(0 in [,]),
    d = function () {
        return !1;
    };
if ("object" == typeof document) {
    var f = document.all;
    l.call(f) === l.call(document.all) &&
        (d = function (e) {
            if ((c || !e) && (void 0 === e || "object" == typeof e))
                try {
                    var t = l.call(e);
                    return (
                        ("[object HTMLAllCollection]" === t ||
                            "[object HTML document.all class]" === t ||
                            "[object HTMLCollection]" === t ||
                            "[object Object]" === t) &&
                        null == e("")
                    );
                } catch (e) {}
            return !1;
        });
}
e.exports = i
    ? function (e) {
          if (d(e)) return !0;
          if (!e || ("function" != typeof e && "object" != typeof e)) return !1;
          try {
              i(e, null, t);
          } catch (e) {
              if (e !== r) return !1;
          }
          return !o(e) && s(e);
      }
    : function (e) {
          if (d(e)) return !0;
          if (!e || ("function" != typeof e && "object" != typeof e)) return !1;
          if (u) return s(e);
          if (o(e)) return !1;
          var t = l.call(e);
          return (
              ("[object Function]" === t || "[object GeneratorFunction]" === t || !!/^\[object HTML/.test(t)) && s(e)
          );
      };
