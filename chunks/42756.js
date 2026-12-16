var n = e(210140),
    o = e(339626),
    a = e(250594),
    i = e(583178),
    f = e(77958),
    p = i("IE_PROTO"),
    y = Object,
    u = y.prototype;
r.exports = f
    ? y.getPrototypeOf
    : function (r) {
          var t = a(r);
          if (n(t, p)) return t[p];
          var e = t.constructor;
          return o(e) && t instanceof e ? e.prototype : t instanceof y ? u : null;
      };
