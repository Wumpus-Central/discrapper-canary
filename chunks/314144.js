var r,
    i,
    a,
    o,
    u = n(860511),
    s = n(985848),
    l = n(221015),
    c = n(339626),
    f = n(210140),
    d = n(503628),
    h = n(469520),
    p = n(192819),
    m = n(447280),
    y = n(627),
    v = n(705333),
    g = n(13570),
    b = u.setImmediate,
    _ = u.clearImmediate,
    w = u.process,
    k = u.Dispatch,
    x = u.Function,
    S = u.MessageChannel,
    O = u.String,
    E = 0,
    T = {},
    A = "onreadystatechange";
d(function () {
    r = u.location;
});
var P = function (e) {
        if (f(T, e)) {
            var t = T[e];
            (delete T[e], t());
        }
    },
    C = function (e) {
        return function () {
            P(e);
        };
    },
    R = function (e) {
        P(e.data);
    },
    j = function (e) {
        u.postMessage(O(e), r.protocol + "//" + r.host);
    };
((b && _) ||
    ((b = function (e) {
        y(arguments.length, 1);
        var t = c(e) ? e : x(e),
            n = p(arguments, 1);
        return (
            (T[++E] = function () {
                s(t, void 0, n);
            }),
            i(E),
            E
        );
    }),
    (_ = function (e) {
        delete T[e];
    }),
    g
        ? (i = function (e) {
              w.nextTick(C(e));
          })
        : k && k.now
          ? (i = function (e) {
                k.now(C(e));
            })
          : S && !v
            ? ((o = (a = new S()).port2), (a.port1.onmessage = R), (i = l(o.postMessage, o)))
            : u.addEventListener && c(u.postMessage) && !u.importScripts && r && "file:" !== r.protocol && !d(j)
              ? ((i = j), u.addEventListener("message", R, !1))
              : (i =
                    A in m("script")
                        ? function (e) {
                              h.appendChild(m("script"))[A] = function () {
                                  (h.removeChild(this), P(e));
                              };
                          }
                        : function (e) {
                              setTimeout(C(e), 0);
                          })),
    (e.exports = { set: b, clear: _ }));
