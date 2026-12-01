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
    c = RegExp(
        "(nu|idag|imorgon|\xf6vermorgon|ig\xe5r|f\xf6rrg\xe5r|i\\s*f\xf6rrg\xe5r)(?:\\s*(?:p\xe5\\s*)?(morgonen?|f\xf6rmiddagen?|middagen?|eftermiddagen?|kv\xe4llen?|natten?|midnatt))?(?=\\W|$)",
        "i",
    );
class d extends s.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return c;
    }
    innerExtract(e, t) {
        let r = e.refDate,
            n = (t[1] || "").toLowerCase(),
            i = (t[2] || "").toLowerCase(),
            a = e.createParsingComponents();
        switch (n) {
            case "nu":
                a = u.now(e.reference);
                break;
            case "idag":
                a = u.today(e.reference);
                break;
            case "imorgon":
            case "imorn":
                let o = new Date(r.getTime());
                (o.setDate(o.getDate() + 1), (0, l.assignSimilarDate)(a, o), (0, l.implySimilarTime)(a, o));
                break;
            case "ig\xe5r":
                let s = new Date(r.getTime());
                (s.setDate(s.getDate() - 1), (0, l.assignSimilarDate)(a, s), (0, l.implySimilarTime)(a, s));
                break;
            case "f\xf6rrg\xe5r":
            case "i f\xf6rrg\xe5r":
                let c = new Date(r.getTime());
                (c.setDate(c.getDate() - 2), (0, l.assignSimilarDate)(a, c), (0, l.implySimilarTime)(a, c));
        }
        switch (i) {
            case "morgon":
            case "morgonen":
                (a.imply("hour", 6), a.imply("minute", 0), a.imply("second", 0), a.imply("millisecond", 0));
                break;
            case "f\xf6rmiddag":
            case "f\xf6rmiddagen":
                (a.imply("hour", 9), a.imply("minute", 0), a.imply("second", 0), a.imply("millisecond", 0));
                break;
            case "middag":
            case "middagen":
                (a.imply("hour", 12), a.imply("minute", 0), a.imply("second", 0), a.imply("millisecond", 0));
                break;
            case "eftermiddag":
            case "eftermiddagen":
                (a.imply("hour", 15), a.imply("minute", 0), a.imply("second", 0), a.imply("millisecond", 0));
                break;
            case "kv\xe4ll":
            case "kv\xe4llen":
                (a.imply("hour", 20), a.imply("minute", 0), a.imply("second", 0), a.imply("millisecond", 0));
                break;
            case "natt":
            case "natten":
            case "midnatt":
                ("midnatt" === i ? a.imply("hour", 0) : a.imply("hour", 2),
                    a.imply("minute", 0),
                    a.imply("second", 0),
                    a.imply("millisecond", 0));
        }
        return a;
    }
}
t.default = d;
