var r,
    a = n(860511),
    o = n(985848),
    i = n(339626),
    u = n(676528),
    l = n(65978),
    s = n(192819),
    c = n(627),
    f = a.Function,
    d =
        /MSIE .\./.test(l) ||
        ("BUN" === u &&
            ((r = a.Bun.version.split(".")).length < 3 ||
                ("0" === r[0] && (r[1] < 3 || ("3" === r[1] && "0" === r[2])))));
e.exports = function (e, t) {
    var n = t ? 2 : 1;
    return d
        ? function (r, a) {
              var u = c(arguments.length, 1) > n,
                  l = i(r) ? r : f(r),
                  d = u ? s(arguments, n) : [],
                  h = u
                      ? function () {
                            o(l, this, d);
                        }
                      : l;
              return t ? e(h, a) : e(h);
          }
        : e;
};
