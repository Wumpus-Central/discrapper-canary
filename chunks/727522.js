r.r(t);
var n = r(582128);
function i(e, t) {
    var r = (0, n.useState)(function () {
            return { inputs: t, result: e() };
        })[0],
        i = (0, n.useRef)(!0),
        a = (0, n.useRef)(r),
        o =
            i.current ||
            (t &&
                a.current.inputs &&
                (function (e, t) {
                    if (e.length !== t.length) return !1;
                    for (var r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
                    return !0;
                })(t, a.current.inputs))
                ? a.current
                : { inputs: t, result: e() };
    return (
        (0, n.useEffect)(
            function () {
                ((i.current = !1), (a.current = o));
            },
            [o],
        ),
        o.result
    );
}
function a(e, t) {
    return i(function () {
        return e;
    }, t);
}
r.d(t, {}, { useCallback: a, useCallbackOne: a, useMemo: i, useMemoOne: i });
