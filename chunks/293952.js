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
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.strict =
        t.casual =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.Chrono =
        t.hans =
        t.hant =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = S),
    (t.createConfiguration = P));
let l = r(550550),
    u = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return u.Chrono;
    },
});
let c = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return c.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return c.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return c.ReferenceWithTimezone;
        },
    }));
let d = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return d.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return d.Weekday;
        },
    }));
let f = s(r(888234)),
    p = s(r(952421)),
    h = s(r(546778)),
    m = s(r(954885)),
    g = s(r(88174)),
    y = s(r(102865)),
    v = s(r(195858)),
    b = s(r(232415)),
    w = s(r(521556)),
    _ = s(r(354887)),
    E = s(r(786100)),
    C = s(r(377127)),
    x = s(r(192672)),
    T = s(r(451698));
function S() {
    let e = P();
    return (e.parsers.unshift(new v.default()), e);
}
function P() {
    let e = (0, l.includeCommonConfiguration)({
        parsers: [
            new b.default(),
            new p.default(),
            new _.default(),
            new m.default(),
            new C.default(),
            new y.default(),
            new E.default(),
            new g.default(),
            new w.default(),
            new h.default(),
        ],
        refiners: [new x.default(), new T.default()],
    });
    return ((e.refiners = e.refiners.filter((e) => !(e instanceof f.default))), e);
}
((t.hant = o(r(543544))), (t.hans = o(r(735277))), (t.casual = new u.Chrono(S())), (t.strict = new u.Chrono(P())));
