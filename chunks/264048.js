var n = r(691262),
    i = (function () {
        try {
            return !!Object.defineProperty({}, "a", {});
        } catch (e) {
            return !1;
        }
    })();
i || Object.prototype.__defineGetter__;
var a = i
        ? Object.defineProperty
        : function (e, t, r) {
              "get" in r && e.__defineGetter__
                  ? e.__defineGetter__(t, r.get)
                  : (!n.hop.call(e, t) || "value" in r) && (e[t] = r.value);
          },
    o =
        Object.create ||
        function (e, t) {
            var r, i;
            function o() {}
            for (i in ((o.prototype = e), (r = new o()), t)) n.hop.call(t, i) && a(r, i, t[i]);
            return r;
        };
((t.defineProperty = a), (t.objCreate = o));
