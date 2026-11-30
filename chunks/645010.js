var r = n(714790),
    a = n(878531),
    o = n(930940);
e.exports = function (e) {
    var t = a(e);
    return 1 == t.length && t[0][2]
        ? o(t[0][0], t[0][1])
        : function (n) {
              return n === e || r(n, e, t);
          };
};
