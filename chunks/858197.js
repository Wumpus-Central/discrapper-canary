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
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.casual =
        t.strict =
        t.sv =
        t.it =
        t.uk =
        t.es =
        t.ru =
        t.zh =
        t.nl =
        t.pt =
        t.ja =
        t.fr =
        t.de =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.ParsingContext =
        t.Chrono =
        t.en =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }));
let s = o(r(336321));
t.en = s;
let l = r(329454);
(Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return l.Chrono;
    },
}),
    Object.defineProperty(t, "ParsingContext", {
        enumerable: !0,
        get: function () {
            return l.ParsingContext;
        },
    }));
let u = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return u.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return u.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return u.ReferenceWithTimezone;
        },
    }));
let c = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return c.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return c.Weekday;
        },
    }),
    (t.de = o(r(820685))),
    (t.fr = o(r(632182))),
    (t.ja = o(r(796671))),
    (t.pt = o(r(454474))),
    (t.nl = o(r(702728))),
    (t.zh = o(r(293952))),
    (t.ru = o(r(322883))),
    (t.es = o(r(820446))),
    (t.uk = o(r(162310))),
    (t.it = o(r(717091))),
    (t.sv = o(r(963059))),
    (t.strict = s.strict),
    (t.casual = s.casual));
