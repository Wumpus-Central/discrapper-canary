var n = r(582128),
    i = r(937787),
    a =
        "function" == typeof Object.is
            ? Object.is
            : function (e, t) {
                  return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
              },
    o = i.useSyncExternalStore,
    s = n.useRef,
    l = n.useEffect,
    u = n.useMemo,
    c = n.useDebugValue;
t.useSyncExternalStoreWithSelector = function (e, t, r, n, i) {
    var d = s(null);
    if (null === d.current) {
        var f = { hasValue: !1, value: null };
        d.current = f;
    } else f = d.current;
    var p = o(
        e,
        (d = u(
            function () {
                function e(e) {
                    if (!l) {
                        if (((l = !0), (o = e), (e = n(e)), void 0 !== i && f.hasValue)) {
                            var t = f.value;
                            if (i(t, e)) return (s = t);
                        }
                        return (s = e);
                    }
                    if (((t = s), a(o, e))) return t;
                    var r = n(e);
                    return void 0 !== i && i(t, r) ? ((o = e), t) : ((o = e), (s = r));
                }
                var o,
                    s,
                    l = !1,
                    u = void 0 === r ? null : r;
                return [
                    function () {
                        return e(t());
                    },
                    null === u
                        ? void 0
                        : function () {
                              return e(u());
                          },
                ];
            },
            [t, r, n, i],
        ))[0],
        d[1],
    );
    return (
        l(
            function () {
                ((f.hasValue = !0), (f.value = p));
            },
            [p],
        ),
        c(p),
        p
    );
};
