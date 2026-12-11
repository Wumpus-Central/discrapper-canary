var r = n(714790),
    i = n(878531),
    a = n(930940);
e.exports = function (e) {
    var t = i(e);
    return 1 == t.length && t[0][2]
        ? a(t[0][0], t[0][1])
        : function (n) {
              return n === e || r(n, e, t);
          };
};
