var r,
    i = n(860511),
    a = n(985848),
    o = n(339626),
    u = n(676528),
    s = n(65978),
    l = n(192819),
    c = n(627),
    f = i.Function,
    d =
        /MSIE .\./.test(s) ||
        ("BUN" === u &&
            ((r = i.Bun.version.split(".")).length < 3 ||
                ("0" === r[0] && (r[1] < 3 || ("3" === r[1] && "0" === r[2])))));
e.exports = function (e, t) {
    var n = t ? 2 : 1;
    return d
        ? function (r, i) {
              var u = c(arguments.length, 1) > n,
                  s = o(r) ? r : f(r),
                  d = u ? l(arguments, n) : [],
                  h = u
                      ? function () {
                            a(s, this, d);
                        }
                      : s;
              return t ? e(h, i) : e(h);
          }
        : e;
};
