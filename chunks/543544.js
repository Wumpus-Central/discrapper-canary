var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.strict =
        t.casual =
        t.hant =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.Chrono =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = y),
    (t.createConfiguration = v));
let i = n(r(888234)),
    a = r(550550),
    o = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return o.Chrono;
    },
});
let s = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return s.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return s.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return s.ReferenceWithTimezone;
        },
    }));
let l = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return l.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return l.Weekday;
        },
    }));
let u = n(r(195858)),
    c = n(r(232415)),
    d = n(r(521556)),
    f = n(r(354887)),
    p = n(r(786100)),
    h = n(r(377127)),
    m = n(r(192672)),
    g = n(r(451698));
function y() {
    let e = v();
    return (e.parsers.unshift(new u.default()), e);
}
function v() {
    let e = (0, a.includeCommonConfiguration)({
        parsers: [new c.default(), new f.default(), new h.default(), new p.default(), new d.default()],
        refiners: [new m.default(), new g.default()],
    });
    return ((e.refiners = e.refiners.filter((e) => !(e instanceof i.default))), e);
}
((t.hant = new o.Chrono(y())), (t.casual = new o.Chrono(y())), (t.strict = new o.Chrono(v())));
