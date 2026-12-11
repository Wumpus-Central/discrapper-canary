var n,
    i =
        (this && this.__createBinding) ||
        (Object.create
            ? function (e, t, r, n) {
                  void 0 === n && (n = r);
                  var i = Object.getOwnPropertyDescriptor(t, r);
                  ((!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) &&
                      (i = {
                          enumerable: !0,
                          get: function () {
                              return t[r];
                          },
                      }),
                      Object.defineProperty(e, n, i));
              }
            : function (e, t, r, n) {
                  (void 0 === n && (n = r), (e[n] = t[r]));
              }),
    a =
        (this && this.__setModuleDefault) ||
        (Object.create
            ? function (e, t) {
                  Object.defineProperty(e, "default", { enumerable: !0, value: t });
              }
            : function (e, t) {
                  e.default = t;
              }),
    o =
        (this && this.__importStar) ||
        ((n = function (e) {
            return (n =
                Object.getOwnPropertyNames ||
                function (e) {
                    var t = [];
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[t.length] = r);
                    return t;
                })(e);
        }),
        function (e) {
            if (e && e.__esModule) return e;
            var t = {};
            if (null != e) for (var r = n(e), o = 0; o < r.length; o++) "default" !== r[o] && i(t, e, r[o]);
            return (a(t, e), t);
        }),
    s =
        (this && this.__importDefault) ||
        function (e) {
            return e && e.__esModule ? e : { default: e };
        };
Object.defineProperty(t, "__esModule", { value: !0 });
let l = r(167385),
    u = r(767130),
    c = s(r(641140)),
    d = o(r(681743)),
    f = r(628403),
    h = RegExp(
        "(jetzt|heute|morgen|\xfcbermorgen|uebermorgen|gestern|vorgestern|letzte\\s*nacht)(?:\\s*(morgen|vormittag|mittags?|nachmittag|abend|nacht|mitternacht))?(?=\\W|$)",
        "i",
    );
class p extends l.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return h;
    }
    innerExtract(e, t) {
        let r = e.reference.getDateWithAdjustedTimezone(),
            n = (t[1] || "").toLowerCase(),
            i = (t[2] || "").toLowerCase(),
            a = e.createParsingComponents();
        switch (n) {
            case "jetzt":
                a = d.now(e.reference);
                break;
            case "heute":
                a = d.today(e.reference);
                break;
            case "morgen":
                ((r = (0, f.addDuration)(r, { day: 1 })),
                    (0, u.assignSimilarDate)(a, r),
                    (0, u.implySimilarTime)(a, r));
                break;
            case "\xfcbermorgen":
            case "uebermorgen":
                ((r = (0, f.addDuration)(r, { day: 2 })),
                    (0, u.assignSimilarDate)(a, r),
                    (0, u.implySimilarTime)(a, r));
                break;
            case "gestern":
                ((r = (0, f.addDuration)(r, { day: -1 })),
                    (0, u.assignSimilarDate)(a, r),
                    (0, u.implySimilarTime)(a, r));
                break;
            case "vorgestern":
                ((r = (0, f.addDuration)(r, { day: -2 })),
                    (0, u.assignSimilarDate)(a, r),
                    (0, u.implySimilarTime)(a, r));
                break;
            default:
                n.match(/letzte\s*nacht/) &&
                    (r.getHours() > 6 && (r = (0, f.addDuration)(r, { day: -1 })),
                    (0, u.assignSimilarDate)(a, r),
                    a.imply("hour", 0));
        }
        return (i && (a = c.default.extractTimeComponents(a, i)), a);
    }
}
t.default = p;
