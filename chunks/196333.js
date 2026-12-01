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
        });
Object.defineProperty(t, "__esModule", { value: !0 });
let s = r(167385),
    l = r(767130),
    u = o(r(681743)),
    c = /(now|today|tonight|tomorrow|overmorrow|tmr|tmrw|yesterday|last\s*night)(?=\W|$)/i;
class d extends s.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return c;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            n = t[0].toLowerCase(),
            i = e.createParsingComponents();
        switch (n) {
            case "now":
                i = u.now(e.reference);
                break;
            case "today":
                i = u.today(e.reference);
                break;
            case "yesterday":
                i = u.yesterday(e.reference);
                break;
            case "tomorrow":
            case "tmr":
            case "tmrw":
                i = u.tomorrow(e.reference);
                break;
            case "tonight":
                i = u.tonight(e.reference);
                break;
            case "overmorrow":
                i = u.theDayAfter(e.reference, 2);
                break;
            default:
                if (n.match(/last\s*night/)) {
                    if (r.getHours() > 6) {
                        let e = new Date(r.getTime());
                        (e.setDate(e.getDate() - 1), (r = e));
                    }
                    ((0, l.assignSimilarDate)(i, r), i.imply("hour", 0));
                }
        }
        return (i.addTag("parser/ENCasualDateParser"), i);
    }
}
t.default = d;
