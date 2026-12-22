(r.r(t),
    r.d(t, {
        assign: () => h,
        batchedUpdates: () => f,
        colorNames: () => u,
        createStringInterpolator: () => n,
        frameLoop: () => s,
        now: () => l,
        requestAnimationFrame: () => d,
        skipAnimation: () => c,
        to: () => i,
        willAdvance: () => p,
    }));
var n,
    i,
    a = r(572377),
    o = r(132803),
    s = new a.c(),
    l = function () {
        return performance.now();
    },
    u = null,
    c = !1,
    d =
        "u" > typeof window
            ? window.requestAnimationFrame
            : function () {
                  return -1;
              },
    f = function (e) {
        return e();
    },
    p = o.lQ,
    h = function (e) {
        var t;
        return (
            (i = (t = Object.assign(
                {
                    to: i,
                    now: l,
                    frameLoop: s,
                    colorNames: u,
                    skipAnimation: c,
                    createStringInterpolator: n,
                    requestAnimationFrame: d,
                    batchedUpdates: f,
                    willAdvance: p,
                },
                (function (e) {
                    var t = {};
                    for (var r in e) void 0 !== e[r] && (t[r] = e[r]);
                    return t;
                })(e),
            )).to),
            (l = t.now),
            (s = t.frameLoop),
            (u = t.colorNames),
            (c = t.skipAnimation),
            (n = t.createStringInterpolator),
            (d = t.requestAnimationFrame),
            (f = t.batchedUpdates),
            (p = t.willAdvance),
            t
        );
    };
