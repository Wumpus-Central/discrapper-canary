var r,
    a,
    o,
    i,
    u = n(860511),
    l = n(985848),
    s = n(221015),
    c = n(339626),
    f = n(210140),
    d = n(503628),
    h = n(469520),
    p = n(192819),
    y = n(447280),
    m = n(627),
    v = n(705333),
    g = n(13570),
    b = u.setImmediate,
    w = u.clearImmediate,
    _ = u.process,
    k = u.Dispatch,
    x = u.Function,
    S = u.MessageChannel,
    O = u.String,
    E = 0,
    T = {},
    C = "onreadystatechange";
d(function () {
    r = u.location;
});
var R = function (e) {
        if (f(T, e)) {
            var t = T[e];
            (delete T[e], t());
        }
    },
    A = function (e) {
        return function () {
            R(e);
        };
    },
    M = function (e) {
        R(e.data);
    },
    P = function (e) {
        u.postMessage(O(e), r.protocol + "//" + r.host);
    };
((b && w) ||
    ((b = function (e) {
        m(arguments.length, 1);
        var t = c(e) ? e : x(e),
            n = p(arguments, 1);
        return (
            (T[++E] = function () {
                l(t, void 0, n);
            }),
            a(E),
            E
        );
    }),
    (w = function (e) {
        delete T[e];
    }),
    g
        ? (a = function (e) {
              _.nextTick(A(e));
          })
        : k && k.now
          ? (a = function (e) {
                k.now(A(e));
            })
          : S && !v
            ? ((i = (o = new S()).port2), (o.port1.onmessage = M), (a = s(i.postMessage, i)))
            : u.addEventListener && c(u.postMessage) && !u.importScripts && r && "file:" !== r.protocol && !d(P)
              ? ((a = P), u.addEventListener("message", M, !1))
              : (a =
                    C in y("script")
                        ? function (e) {
                              h.appendChild(y("script"))[C] = function () {
                                  (h.removeChild(this), R(e));
                              };
                          }
                        : function (e) {
                              setTimeout(A(e), 0);
                          })),
    (e.exports = { set: b, clear: w }));
