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
let s = r(115004),
    l = r(167385),
    u = r(767130),
    c = o(r(681743));
class d extends l.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return /(maintenant|aujourd'hui|demain|hier|cette\s*nuit|la\s*veille)(?=\W|$)/i;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            n = t[0].toLowerCase(),
            i = e.createParsingComponents();
        switch (n) {
            case "maintenant":
                return c.now(e.reference);
            case "aujourd'hui":
                return c.today(e.reference);
            case "hier":
                return c.yesterday(e.reference);
            case "demain":
                return c.tomorrow(e.reference);
            default:
                if (n.match(/cette\s*nuit/))
                    ((0, u.assignSimilarDate)(i, r), i.imply("hour", 22), i.imply("meridiem", s.Meridiem.PM));
                else if (n.match(/la\s*veille/)) {
                    let e = new Date(r.getTime());
                    (e.setDate(e.getDate() - 1), (0, u.assignSimilarDate)(i, e), i.imply("hour", 0));
                }
        }
        return i;
    }
}
t.default = d;
