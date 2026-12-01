var n =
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
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = w),
    (t.createConfiguration = _));
let i = r(550550),
    a = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return a.Chrono;
    },
});
let o = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return o.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return o.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return o.ReferenceWithTimezone;
        },
    }));
let s = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return s.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return s.Weekday;
        },
    }));
let l = n(r(64023)),
    u = n(r(946974)),
    c = n(r(629929)),
    d = n(r(497565)),
    f = n(r(40959)),
    p = n(r(279555)),
    h = n(r(373984)),
    m = n(r(745237)),
    g = n(r(808748)),
    y = n(r(973389)),
    v = n(r(132605)),
    b = n(r(451514));
function w(e = !0) {
    let t = _(!1, e);
    return (
        t.parsers.unshift(new l.default()), t.parsers.unshift(new u.default()), t.parsers.unshift(new b.default()), t
    );
}
function _(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [
                new c.default(t),
                new g.default(),
                new d.default(),
                new m.default(),
                new y.default(),
                new v.default(),
                new h.default(),
            ],
            refiners: [new f.default(), new p.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(w())), (t.strict = new a.Chrono(_(!0))));
