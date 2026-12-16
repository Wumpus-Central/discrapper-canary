var e = o(19167),
    n = o(598349),
    p = o(321727),
    c = o(828027);
r.exports =
    Object.setPrototypeOf ||
    ("__proto__" in {}
        ? (function () {
              var r,
                  t = !1,
                  o = {};
              try {
                  ((r = e(Object.prototype, "__proto__", "set"))(o, []), (t = o instanceof Array));
              } catch (r) {}
              return function (o, e) {
                  return (p(o), c(e), n(o) && (t ? r(o, e) : (o.__proto__ = e)), o);
              };
          })()
        : void 0);
